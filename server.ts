import express, { Request, Response } from 'express';
import fs from 'fs';
import nodemailer from 'nodemailer';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3001);
const FARM_DESTINATION_EMAIL = process.env.FARM_CONTACT_EMAIL || 'infooppsfarm@gmail.com';

// Simple in-memory rate limiter for anti-spam protection (EF-29)
const submissionWindowMs = 15 * 60 * 1000;
const maxSubmissionsPerWindow = 15;
const rateLimitMap = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateLimitMap.get(ip) || []).filter((t) => now - t < submissionWindowMs);
  if (timestamps.length >= maxSubmissionsPerWindow) {
    rateLimitMap.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateLimitMap.set(ip, timestamps);
  return false;
}

function cleanString(value: unknown, maxLen = 1000): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function isValidEmailOrPhone(value: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const phoneRegex = /^[+\d\s().-]{7,22}$/;
  return emailRegex.test(value) || phoneRegex.test(value);
}

interface FormPayload {
  formType?: unknown;
  fullName?: unknown;
  contact?: unknown;
  subject?: unknown;
  trainingTitle?: unknown;
  educationLevel?: unknown;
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
  cvFileType?: unknown;
  cvFileDataBase64?: unknown;
}

async function createServer() {
  const app = express();
  app.use(express.json({ limit: '8mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.post('/api/forms/submit', async (req: Request, res: Response) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        ok: false,
        error: 'Trop de demandes envoyées en peu de temps. Merci de patienter quelques minutes.',
      });
      return;
    }

    const body = (req.body || {}) as FormPayload;

    // 1. Anti-spam honeypot check (EF-29)
    const honeypot = cleanString(body.honeypot, 100);
    if (honeypot.length > 0) {
      // Silently accept bot submission without processing
      res.json({
        ok: true,
        referenceId: `OPP-${Date.now().toString().slice(-6)}`,
        message: 'Votre message a bien été transmis à Opp’s Farm.',
      });
      return;
    }

    // 2. Arithmetic anti-spam check (EF-29)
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
      res.status(400).json({
        ok: false,
        field: 'captchaAnswer',
        error: 'La réponse à la vérification anti-spam est incorrecte.',
      });
      return;
    }

    // 3. Validate form type & fields (EF-27)
    const formType = cleanString(body.formType, 32);
    if (!['contact', 'stage'].includes(formType)) {
      res.status(400).json({ ok: false, error: 'Type de formulaire invalide.' });
      return;
    }

    const fullName = cleanString(body.fullName, 120);
    const contact = cleanString(body.contact, 120);
    const message = cleanString(body.message, 2500);
    const consent = body.consent === true;

    if (fullName.length < 2) {
      res.status(400).json({
        ok: false,
        field: 'fullName',
        error: 'Veuillez renseigner votre nom complet (au moins 2 caractères).',
      });
      return;
    }

    if (!isValidEmailOrPhone(contact)) {
      res.status(400).json({
        ok: false,
        field: 'contact',
        error: 'Veuillez saisir une adresse e-mail ou un numéro de téléphone valide.',
      });
      return;
    }

    if (!consent) {
      res.status(400).json({
        ok: false,
        field: 'consent',
        error: 'Veuillez accepter l’utilisation de vos coordonnées pour traiter votre demande.',
      });
      return;
    }

    let summaryTitle = 'Demande de contact';
    const extraLines: string[] = [];
    let cvAttachment:
      | { filename: string; content: string; content_type: string }
      | undefined;

    if (formType === 'contact') {
      const subject = cleanString(body.subject, 160);
      if (subject.length < 2) {
        res.status(400).json({
          ok: false,
          field: 'subject',
          error: 'Veuillez préciser l’objet de votre message.',
        });
        return;
      }
      if (message.length < 10) {
        res.status(400).json({
          ok: false,
          field: 'message',
          error: 'Votre message doit contenir au moins 10 caractères.',
        });
        return;
      }
      summaryTitle = `Contact : ${subject}`;
      extraLines.push(`Objet : ${subject}`);
    }

    if (formType === 'stage') {
      const educationLevel = cleanString(body.educationLevel, 120);
      const internshipType = cleanString(body.internshipType, 160);
      const duration = cleanString(body.duration, 80);
      const cvFileName = cleanString(body.cvFileName, 180);
      const cvFileSize = Number(body.cvFileSize || 0);
      const cvFileDataBase64 =
        typeof body.cvFileDataBase64 === 'string' ? body.cvFileDataBase64 : '';

      if (educationLevel.length < 2) {
        res.status(400).json({
          ok: false,
          field: 'educationLevel',
          error: 'Veuillez indiquer votre niveau d’études actuel.',
        });
        return;
      }
      if (internshipType.length < 2) {
        res.status(400).json({
          ok: false,
          field: 'internshipType',
          error: 'Veuillez sélectionner le type de stage souhaité.',
        });
        return;
      }
      if (duration.length < 2) {
        res.status(400).json({
          ok: false,
          field: 'duration',
          error: 'Veuillez préciser la durée souhaitée.',
        });
        return;
      }
      if (message.length < 10) {
        res.status(400).json({
          ok: false,
          field: 'message',
          error: 'Veuillez présenter brièvement votre motivation (au moins 10 caractères).',
        });
        return;
      }
      if (cvFileName) {
        const lowerName = cvFileName.toLowerCase();
        const extension = path.extname(lowerName);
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
          res.status(400).json({
            ok: false,
            field: 'cvFile',
            error: 'Le CV doit être un fichier PDF, DOC ou DOCX valide de moins de 5 Mo.',
          });
          return;
        }
        cvAttachment = {
          filename: path.basename(cvFileName).replace(/[^a-zA-Z0-9._-]/g, '_'),
          content: cvFileDataBase64,
          content_type: contentType,
        };
        extraLines.push(`CV joint : ${cvAttachment.filename}`);
      } else if (cvFileDataBase64) {
        res.status(400).json({
          ok: false,
          field: 'cvFile',
          error: 'Le nom du fichier CV est manquant.',
        });
        return;
      }

      summaryTitle = `Candidature de stage : ${internshipType}`;
      extraLines.push(`Niveau d'études : ${educationLevel}`);
      extraLines.push(`Stage visé : ${internshipType}`);
      extraLines.push(`Durée souhaitée : ${duration}`);
    }

    const referenceId = `OPP-${Date.now().toString().slice(-6)}`;
    const emailBodyText = [
      `Référence : ${referenceId}`,
      `Nom complet : ${fullName}`,
      `Contact : ${contact}`,
      ...extraLines,
      `Message :\n${message}`,
    ].join('\n');

    const gmailUser = cleanString(process.env.GMAIL_USER, 254);
    const gmailAppPassword = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, '') || '';
    if (!gmailUser || !gmailAppPassword) {
      res.status(503).json({
        ok: false,
        error: 'L’envoi par Gmail n’est pas encore configuré. Merci de nous contacter par WhatsApp.',
      });
      return;
    }

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: gmailUser,
        pass: gmailAppPassword,
      },
    });

    try {
      await transporter.sendMail({
        from: { name: "Opp's Farm", address: gmailUser },
        to: FARM_DESTINATION_EMAIL,
        replyTo: contact.includes('@') ? contact : undefined,
        subject: `[Opp's Farm] ${summaryTitle} (${referenceId})`,
        text: emailBodyText,
        attachments: cvAttachment
          ? [
              {
                filename: cvAttachment.filename,
                content: Buffer.from(cvAttachment.content, 'base64'),
                contentType: cvAttachment.content_type,
              },
            ]
          : [],
      });
    } catch (err) {
      console.error('Gmail delivery failed:', err);
      res.status(502).json({
        ok: false,
        error: 'Gmail n’a pas pu envoyer la demande. Vérifiez la configuration ou contactez-nous par WhatsApp.',
      });
      return;
    }

    const mailtoUrl = `mailto:${encodeURIComponent(FARM_DESTINATION_EMAIL)}?subject=${encodeURIComponent(
      `[Opp's Farm] ${summaryTitle}`
    )}&body=${encodeURIComponent(emailBodyText)}`;

    res.json({
      ok: true,
      referenceId,
      destinationEmail: FARM_DESTINATION_EMAIL,
      mailtoUrl,
      message:
        formType === 'stage'
          ? 'Votre candidature de stage a bien été enregistrée et transmise à l’équipe Opp’s Farm.'
          : 'Votre message a bien été envoyé à l’équipe Opp’s Farm. Nous vous répondrons sous 24 à 48h ouvrées.',
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Opp's Farm server running on http://localhost:${PORT}`);
  });
}

createServer();
