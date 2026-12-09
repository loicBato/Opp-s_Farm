import React, { useRef, useState } from 'react';
import { CheckCircle2, Clock, FileText, GraduationCap, Sprout, Upload, X } from 'lucide-react';
import { motion } from 'motion/react';
// import { INTERNSHIP_TRACKS } from '../data/farmData';
import { PageRoute } from '../types/farm';
import { FarmImage } from '../components/BotanicalVisuals';
import {
  AntiSpamAndConsentFields,
  FormErrorBanner,
  FormSuccessPanel,
  SubmissionConfirmation,
  generateCaptchaPair,
} from '../components/FormHelpers';

interface StagesPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function StagesPage({ onNavigate }: StagesPageProps) {
  const formRef = useRef<HTMLElement | null>(null);

  const [fullName, setFullName] = useState('');
  const [contact, setContact] = useState('');
  const [educationLevel, setEducationLevel] = useState('');
  const [internshipType, setInternshipType] = useState('Stage en agronomie');
  const [duration, setDuration] = useState('2 à 3 mois');
  const [message, setMessage] = useState('');
  const [cvFile, setCvFile] = useState<File | null>(null);

  const [honeypot, setHoneypot] = useState('');
  const [captchaPair, setCaptchaPair] = useState(() => generateCaptchaPair());
  const [captchaAnswer, setCaptchaAnswer] = useState('');
  const [consent, setConsent] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<SubmissionConfirmation | null>(null);



  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setErrorMsg(null);
    if (!file) {
      setCvFile(null);
      return;
    }
    const lower = file.name.toLowerCase();
    const validExt = lower.endsWith('.pdf') || lower.endsWith('.doc') || lower.endsWith('.docx');
    if (!validExt) {
      setErrorMsg('Format de CV non supporté. Merci de joindre un fichier PDF, DOC ou DOCX.');
      e.target.value = '';
      setCvFile(null);
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setErrorMsg('Le fichier CV dépasse la limite autorisée de 5 Mo.');
      e.target.value = '';
      setCvFile(null);
      return;
    }
    setCvFile(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (fullName.trim().length < 2) {
      setErrorMsg('Veuillez renseigner votre nom complet.');
      return;
    }
    if (!contact.trim() || contact.trim().length < 6) {
      setErrorMsg('Veuillez renseigner un téléphone ou une adresse e-mail valide.');
      return;
    }
    if (educationLevel.trim().length < 2) {
      setErrorMsg('Veuillez indiquer votre niveau d’études actuel.');
      return;
    }
    if (!internshipType.trim()) {
      setErrorMsg('Veuillez choisir le type de stage visé.');
      return;
    }
    if (duration.trim().length < 2) {
      setErrorMsg('Veuillez indiquer la durée souhaitée.');
      return;
    }
    if (message.trim().length < 10) {
      setErrorMsg('Veuillez présenter brièvement vos objectifs de stage (10 caractères min.).');
      return;
    }
    if (Number(captchaAnswer) !== captchaPair.left + captchaPair.right) {
      setErrorMsg('Le résultat de la vérification anti-spam est incorrect.');
      return;
    }
    if (!consent) {
      setErrorMsg('Veuillez accepter l’utilisation de vos données pour traiter votre candidature.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/forms/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          formType: 'stage',
          fullName,
          contact,
          educationLevel,
          internshipType,
          duration,
          message,
          cvFileName: cvFile?.name || '',
          cvFileSize: cvFile?.size || 0,
          cvFileType: cvFile?.type || '',
          honeypot,
          captchaLeft: captchaPair.left,
          captchaRight: captchaPair.right,
          captchaAnswer: Number(captchaAnswer),
          consent,
        }),
      });
      const data = await response.json();
      if (!response.ok || !data.ok) {
        setErrorMsg(data.error || 'Une erreur est survenue lors de l’envoi.');
        return;
      }
      setConfirmation({
        referenceId: data.referenceId,
        message: data.message,
        mailtoUrl: data.mailtoUrl,
        destinationEmail: data.destinationEmail,
      });
    } catch {
      setErrorMsg('Impossible de joindre le serveur pour le moment. Réessayez ou contactez-nous par WhatsApp.');
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setFullName('');
    setContact('');
    setEducationLevel('');
    setMessage('');
    setCvFile(null);
    setCaptchaAnswer('');
    setCaptchaPair(generateCaptchaPair());
    setConsent(false);
    setConfirmation(null);
    setErrorMsg(null);
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 md:py-16 space-y-16">
      {/* Header Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 flex flex-col justify-center space-y-4"
        >
          <p className="text-sm font-medium text-[#286E4B]">Accueil de stagiaires</p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#14231B] text-balance">
            Préparez votre avenir agricole au cœur d’une exploitation active.
          </h1>
          <p className="text-base text-[#3B5245] leading-relaxed max-w-2xl">
            Opp’s Farm accueille tout au long de l’année des élèves de lycées agricoles, étudiants
            en agronomie ou zootechnie et candidats à la spécialisation pratique.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 rounded-2xl overflow-hidden border border-[#DCE5DD] bg-[#EEF3EE] min-h-[240px]"
        >
          <div className="flex w-full h-full min-h-[240px] items-center justify-center bg-[#16422C] p-10">
            <img
              src="/assets/aistudio/opps-farm-logo-cropped.jpg"
              alt="Logo Opp’s Farm"
              className="w-44 h-44 sm:w-52 sm:h-52 rounded-full object-cover shadow-xl"
            />
          </div>
        </motion.div>
      </section>

      {/* Admission ouverte aux profils agricoles ou agroalimentaires */}
      <section className="space-y-8 border-t border-[#DCE5DD] pt-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-6 lg:gap-10 items-stretch"
        >
          <div className="rounded-lg bg-[#16422C] text-white p-6 sm:p-8 flex flex-col justify-between gap-8 min-h-[280px]">
            <div className="space-y-4">
              <p className="text-sm font-medium text-[#F3CE49]">Admission ouverte</p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold leading-tight">
                Toute personne motivée peut rejoindre la ferme.
              </h2>
            </div>
            <p className="text-sm text-[#D8E7DC] leading-relaxed max-w-md">
              Étudiant, élève agricole ou professionnel en reconversion : toute candidature liée à l’agronomie ou à l’agriculture est la bienvenue.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-px overflow-hidden rounded-lg border border-[#DCE5DD] bg-[#DCE5DD]">
            {[
              {
                icon: GraduationCap,
                title: 'Profil recherché',
                text: 'Intérêt pour l’agronomie, les cultures, l’élevage ou les métiers agricoles.',
              },
              {
                icon: Sprout,
                title: 'Qualités essentielles',
                text: 'Curiosité, sérieux, disponibilité et envie réelle d’apprendre sur le terrain.',
              },
              {
                icon: Clock,
                title: 'Organisation',
                text: 'Durée, horaires et missions définis ensemble selon le projet et les besoins de la ferme.',
              },
              {
                icon: CheckCircle2,
                title: 'Engagement',
                text: 'Respect des consignes, travail en équipe et participation active aux activités agricoles.',
              },
            ].map((item) => (
              <div key={item.title} className="bg-white p-5 sm:p-6 space-y-3">
                <item.icon className="w-5 h-5 text-[#286E4B]" aria-hidden="true" />
                <h3 className="font-display text-lg font-semibold text-[#14231B]">{item.title}</h3>
                <p className="text-sm leading-relaxed text-[#486253]">{item.text}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Internship Application Form (EF-19, EF-20, EF-26 to EF-29) */}
      <section
        ref={formRef}
        id="candidature-stage"
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 border-t border-[#DCE5DD] pt-12"
      >
        <div className="lg:col-span-5 space-y-4">
          <p className="text-sm font-medium text-[#286E4B]">Candidature en ligne</p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#14231B]">
            Déposer votre candidature de stage
          </h2>
          <p className="text-sm sm:text-base text-[#3B5245] leading-relaxed">
            Indiquez votre niveau d’études, la période souhaitée et joignez votre CV si vous en
            disposez. Notre coordinatrice étudie chaque candidature sous 5 jours ouvrés.
          </p>
        </div>

        <div className="lg:col-span-7">
          {confirmation ? (
            <FormSuccessPanel
              confirmation={confirmation}
              onReset={resetForm}
              whatsappSummary={`Bonjour Opp's Farm, je viens de déposer une candidature de stage (${confirmation.referenceId}) : ${internshipType} (${duration}). Nom : ${fullName}.`}
            />
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="p-6 sm:p-8 rounded-2xl bg-white border border-[#DCE5DD] space-y-5"
            >
              <FormErrorBanner message={errorMsg} />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="stage-name" className="block text-sm font-medium text-[#14231B]">
                    Nom complet <span className="text-red-700">*</span>
                  </label>
                  <input
                    id="stage-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Ex. Afi Mensah"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#C6D4C8] bg-[#FAFBF9] text-sm text-[#14231B] focus:outline-none focus:ring-2 focus:ring-[#16422C]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="stage-contact" className="block text-sm font-medium text-[#14231B]">
                    Contact (téléphone ou e-mail) <span className="text-red-700">*</span>
                  </label>
                  <input
                    id="stage-contact"
                    type="text"
                    required
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="Ex. +228 ... ou etudiant@mail.com"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#C6D4C8] bg-[#FAFBF9] text-sm text-[#14231B] focus:outline-none focus:ring-2 focus:ring-[#16422C]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="stage-level" className="block text-sm font-medium text-[#14231B]">
                    Niveau d’études <span className="text-red-700">*</span>
                  </label>
                  <input
                    id="stage-level"
                    type="text"
                    required
                    value={educationLevel}
                    onChange={(e) => setEducationLevel(e.target.value)}
                    placeholder="Ex. Licence 3 Agronomie / BTSA"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#C6D4C8] bg-[#FAFBF9] text-sm text-[#14231B] focus:outline-none focus:ring-2 focus:ring-[#16422C]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="stage-duration" className="block text-sm font-medium text-[#14231B]">
                    Durée souhaitée <span className="text-red-700">*</span>
                  </label>
                  <input
                    id="stage-duration"
                    type="text"
                    required
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    placeholder="Ex. 3 mois (mars à mai)"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#C6D4C8] bg-[#FAFBF9] text-sm text-[#14231B] focus:outline-none focus:ring-2 focus:ring-[#16422C]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="stage-type" className="block text-sm font-medium text-[#14231B]">
                  Stage visé <span className="text-red-700">*</span>
                </label>
                <input
                  id="stage-type"
                  type="text"
                  required
                  value={internshipType}
                  onChange={(e) => setInternshipType(e.target.value)}
                  placeholder="Ex. Stage en production végétale"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#C6D4C8] bg-[#FAFBF9] text-sm text-[#14231B] focus:outline-none focus:ring-2 focus:ring-[#16422C]"
                />
              </div>

              {/* Optional CV Upload (EF-20) */}
              <div className="space-y-1.5">
                <label htmlFor="stage-cv" className="block text-sm font-medium text-[#14231B]">
                  Joindre votre CV (facultatif — PDF, DOC, DOCX · max 5 Mo)
                </label>
                <div className="flex flex-wrap items-center gap-3 p-3.5 rounded-lg border border-dashed border-[#B0C4B4] bg-[#FAFBF9]">
                  <label
                    htmlFor="stage-cv"
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white border border-[#DCE5DD] text-xs font-medium text-[#16422C] hover:bg-[#EEF3EE] cursor-pointer transition-colors"
                  >
                    <Upload className="w-4 h-4" aria-hidden="true" />
                    <span>Choisir un fichier</span>
                  </label>
                  <input
                    id="stage-cv"
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={handleFileChange}
                    className="sr-only"
                  />
                  {cvFile ? (
                    <div className="flex items-center gap-2 text-xs text-[#14231B]">
                      <FileText className="w-4 h-4 text-[#286E4B]" aria-hidden="true" />
                      <span className="font-medium truncate max-w-[220px]">{cvFile.name}</span>
                      <button
                        type="button"
                        onClick={() => setCvFile(null)}
                        aria-label="Retirer le CV"
                        className="p-1 rounded hover:bg-[#DCE5DD]"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <span className="text-xs text-[#486253]">Aucun fichier sélectionné</span>
                  )}
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="stage-message" className="block text-sm font-medium text-[#14231B]">
                  Message &amp; motivations <span className="text-red-700">*</span>
                </label>
                <textarea
                  id="stage-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Précisez l’atelier souhaité (cultures ou élevage), vos dates disponibles et vos attentes."
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#C6D4C8] bg-[#FAFBF9] text-sm text-[#14231B] focus:outline-none focus:ring-2 focus:ring-[#16422C]"
                />
              </div>

              <AntiSpamAndConsentFields
                honeypot={honeypot}
                onHoneypotChange={setHoneypot}
                captchaPair={captchaPair}
                captchaAnswer={captchaAnswer}
                onCaptchaAnswerChange={setCaptchaAnswer}
                consent={consent}
                onConsentChange={setConsent}
                onNavigateLegal={() => onNavigate('/mentions-legales')}
              />

              <button
                type="submit"
                disabled={submitting}
                className="min-h-[46px] w-full sm:w-auto px-6 py-3 rounded-lg bg-[#16422C] text-white text-sm font-semibold hover:bg-[#1E563A] disabled:opacity-60 transition-colors"
              >
                {submitting ? 'Envoi en cours...' : 'Envoyer ma candidature de stage'}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
