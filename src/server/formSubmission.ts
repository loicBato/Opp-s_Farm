import nodemailer from 'nodemailer';
import path from 'path';

interface FormPayload {
  formType?: unknown;
  fullName?: unknown;
  contact?: unknown;
  subject?: unknown;
  educationLevel?: unknown;
  trainingDomain?: unknown;
  internshipType?: unknown;
  duration?: unknown;
  message?: unknown;
  honeypot?: unknown;
  captchaLeft?: unknown;
  captchaRight?: unknown;
  captchaAnswer?: unknown;
  consent?: unknown;
  cvFileName?: unknown;
  cvFileSize?: unknown;
  cvFileDataBase64?: unknown;
}

export interface FormSubmissionResult {
  status: number;
  body: Record<string, unknown>;
}

const submissionWindowMs = 15 * 60 * 1000;
const maxSubmissionsPerWindow = 15;
const rateLimitMap = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateLimitMap.get(ip) || []).filter((timestamp) => now - timestamp < submissionWindowMs);
  if (timestamps.length >= maxSubmissionsPerWindow) {
    rateLimitMap.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateLimitMap.set(ip, timestamps);
  return false;
}

function cleanString(value: unknown, maxLength = 1000): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

function isValidEmailOrPhone(value: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const phoneRegex = /^[+\d\s().-]{7,22}$/;
  return emailRegex.test(value) || phoneRegex.test(value);
}

function failure(status: number, error: string, field?: string): FormSubmissionResult {
  return {
    status,
    body: { ok: false, error, ...(field ? { field } : {}) },
  };
}

export async function handleFormSubmission(
  rawBody: unknown,
  clientIp: string
): Promise<FormSubmissionResult> {
  if (isRateLimited(clientIp)) {
    return failure(429, 'Trop de demandes envoyées en peu de temps. Merci de patienter quelques minutes.');
  }

  const body = (rawBody || {}) as FormPayload;
  const honeypot = cleanString(body.honeypot, 100);
  if (honeypot.length > 0) {
    return {
      status: 200,
      body: {
        ok: true,
        referenceId: `OPP-${Date.now().toString().slice(-6)}`,
        message: 'Votre demande a bien été transmise à Opp’s Farm.',
      },
    };
  }

  const left = Number(body.captchaLeft);
  const right = Number(body.captchaRight);
  const answer = Number(body.captchaAnswer);
  if (
    !Number.isInteger(left) ||
    !Number.isInteger(right) ||
    left < 1 ||
    left > 20 ||
    right < 1 ||
    right > 20 ||
    answer !== left + right
  ) {
    return failure(400, 'La réponse à la vérification anti-spam est incorrecte.', 'captchaAnswer');
  }

  const formType = cleanString(body.formType, 32);
  if (!['contact', 'stage'].includes(formType)) {
    return failure(400, 'Type de formulaire invalide.');
  }

  const fullName = cleanString(body.fullName, 120);
  const contact = cleanString(body.contact, 120);
  const message = cleanString(body.message, 2500);
  if (fullName.length < 2) {
    return failure(400, 'Veuillez renseigner votre nom complet (au moins 2 caractères).', 'fullName');
  }
  if (!isValidEmailOrPhone(contact)) {
    return failure(400, 'Veuillez saisir une adresse e-mail ou un numéro de téléphone valide.', 'contact');
  }
  if (body.consent !== true) {
    return failure(400, 'Veuillez accepter l’utilisation de vos coordonnées pour traiter votre demande.', 'consent');
  }

  let summaryTitle = 'Demande de contact';
  const extraLines: string[] = [];
  let cvAttachment:
    | { filename: string; content: string; content_type: string }
    | undefined;

  if (formType === 'contact') {
    const subject = cleanString(body.subject, 160);
    if (subject.length < 2) {
      return failure(400, 'Veuillez préciser l’objet de votre message.', 'subject');
    }
    if (message.length < 10) {
      return failure(400, 'Votre message doit contenir au moins 10 caractères.', 'message');
    }
    summaryTitle = `Contact : ${subject}`;
    extraLines.push(`Objet : ${subject}`);
  }

  if (formType === 'stage') {
    const educationLevel = cleanString(body.educationLevel, 120);
    const trainingDomain = cleanString(body.trainingDomain, 160);
    const internshipType = cleanString(body.internshipType, 160);
    const duration = cleanString(body.duration, 80);
    const cvFileName = cleanString(body.cvFileName, 180);
    const cvFileSize = Number(body.cvFileSize || 0);
    const cvFileDataBase64 = typeof body.cvFileDataBase64 === 'string' ? body.cvFileDataBase64 : '';

    if (educationLevel.length < 2) {
      return failure(400, 'Veuillez indiquer votre niveau d’études actuel.', 'educationLevel');
    }
    if (trainingDomain.length < 2) {
      return failure(400, 'Veuillez indiquer votre domaine de formation.', 'trainingDomain');
    }
    if (internshipType.length < 2) {
      return failure(400, 'Veuillez indiquer le poste de stage visé.', 'internshipType');
    }
    if (duration.length < 2) {
      return failure(400, 'Veuillez préciser la durée souhaitée.', 'duration');
    }
    if (message.length < 10) {
      return failure(400, 'Veuillez présenter brièvement votre motivation (au moins 10 caractères).', 'message');
    }

    if (cvFileName) {
      const extension = path.extname(cvFileName.toLowerCase());
      const contentTypeByExtension: Record<string, string> = {
        '.pdf': 'application/pdf',
        '.doc': 'application/msword',
        '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      };
      const contentType = contentTypeByExtension[extension];
      const cvBuffer = Buffer.from(cvFileDataBase64, 'base64');
      if (
        !contentType ||
        cvFileSize < 1 ||
        cvFileSize > 5 * 1024 * 1024 ||
        !/^[A-Za-z0-9+/]+={0,2}$/.test(cvFileDataBase64) ||
        cvBuffer.byteLength !== cvFileSize
      ) {
        return failure(400, 'Le CV doit être un fichier PDF, DOC ou DOCX valide de moins de 5 Mo.', 'cvFile');
      }
      cvAttachment = {
        filename: path.basename(cvFileName).replace(/[^a-zA-Z0-9._-]/g, '_'),
        content: cvFileDataBase64,
        content_type: contentType,
      };
      extraLines.push(`CV joint : ${cvAttachment.filename}`);
    } else if (cvFileDataBase64) {
      return failure(400, 'Le nom du fichier CV est manquant.', 'cvFile');
    }

    summaryTitle = `Candidature de stage : ${internshipType}`;
    extraLines.push(`Niveau d'études : ${educationLevel}`);
    extraLines.push(`Domaine de formation : ${trainingDomain}`);
    extraLines.push(`Poste de stage visé : ${internshipType}`);
    extraLines.push(`Durée souhaitée : ${duration}`);
  }

  const gmailUser = cleanString(process.env.GMAIL_USER, 254);
  const gmailAppPassword = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, '') || '';
  if (!gmailUser || !gmailAppPassword) {
    return failure(503, 'L’envoi par Gmail n’est pas encore configuré. Merci de nous contacter par WhatsApp.');
  }

  const referenceId = `OPP-${Date.now().toString().slice(-6)}`;
  const emailBodyText = [
    `Référence : ${referenceId}`,
    `Nom complet : ${fullName}`,
    `Contact : ${contact}`,
    ...extraLines,
    `Message :\n${message}`,
  ].join('\n');
  const destinationEmail = process.env.FARM_CONTACT_EMAIL || 'infooppsfarm@gmail.com';
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: { user: gmailUser, pass: gmailAppPassword },
  });

  try {
    await transporter.sendMail({
      from: { name: "Opp's Farm", address: gmailUser },
      to: destinationEmail,
      replyTo: contact.includes('@') ? contact : undefined,
      subject: `[Opp's Farm] ${summaryTitle} (${referenceId})`,
      text: emailBodyText,
      attachments: cvAttachment
        ? [{
            filename: cvAttachment.filename,
            content: Buffer.from(cvAttachment.content, 'base64'),
            contentType: cvAttachment.content_type,
          }]
        : [],
    });
  } catch (error) {
    console.error('Gmail delivery failed:', error instanceof Error ? error.name : 'UnknownError');
    return failure(502, 'Gmail n’a pas pu envoyer la demande. Vérifiez la configuration ou contactez-nous par WhatsApp.');
  }

  const mailtoUrl = `mailto:${encodeURIComponent(destinationEmail)}?subject=${encodeURIComponent(
    `[Opp's Farm] ${summaryTitle}`
  )}&body=${encodeURIComponent(emailBodyText)}`;

  return {
    status: 200,
    body: {
      ok: true,
      referenceId,
      destinationEmail,
      mailtoUrl,
      message:
        formType === 'stage'
          ? 'Votre candidature de stage a bien été enregistrée et transmise à l’équipe Opp’s Farm.'
          : 'Votre message a bien été envoyé à l’équipe Opp’s Farm. Nous vous répondrons sous 24 à 48h ouvrées.',
    },
  };
}
