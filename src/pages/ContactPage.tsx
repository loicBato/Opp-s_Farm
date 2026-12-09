import React, { useState } from 'react';
import { Clock, ExternalLink, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { FARM_INFO, buildWhatsAppUrl } from '../data/farmData';
import { PageRoute } from '../types/farm';
import {
  AntiSpamAndConsentFields,
  FormErrorBanner,
  FormSuccessPanel,
  SubmissionConfirmation,
  generateCaptchaPair,
} from '../components/FormHelpers';

interface ContactPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function ContactPage({ onNavigate }: ContactPageProps) {
  const [fullName, setFullName] = useState('');
  const [contact, setContact] = useState('');
  const [subject, setSubject] = useState('Commande ou tarif de produits');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [captchaPair, setCaptchaPair] = useState(() => generateCaptchaPair());
  const [captchaAnswer, setCaptchaAnswer] = useState('');
  const [consent, setConsent] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<SubmissionConfirmation | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (fullName.trim().length < 2) {
      setErrorMsg('Veuillez renseigner votre nom complet.');
      return;
    }
    if (!contact.trim() || contact.trim().length < 6) {
      setErrorMsg('Veuillez saisir votre numéro de téléphone ou votre adresse e-mail.');
      return;
    }
    if (subject.trim().length < 2) {
      setErrorMsg('Veuillez indiquer l’objet de votre message.');
      return;
    }
    if (message.trim().length < 10) {
      setErrorMsg('Votre message doit contenir au moins 10 caractères.');
      return;
    }
    if (Number(captchaAnswer) !== captchaPair.left + captchaPair.right) {
      setErrorMsg('La réponse à la vérification anti-spam est incorrecte.');
      return;
    }
    if (!consent) {
      setErrorMsg('Veuillez accepter l’utilisation de vos coordonnées pour traiter votre demande.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/forms/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          formType: 'contact',
          fullName,
          contact,
          subject,
          message,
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
      setErrorMsg('Impossible de joindre le serveur pour le moment. Essayez WhatsApp ou le téléphone.');
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setFullName('');
    setContact('');
    setMessage('');
    setCaptchaAnswer('');
    setCaptchaPair(generateCaptchaPair());
    setConsent(false);
    setConfirmation(null);
    setErrorMsg(null);
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 md:py-16 space-y-14">
      <div className="space-y-3 max-w-2xl">
        <p className="text-sm font-medium text-[#286E4B]">Contact &amp; Accès</p>
        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#14231B] text-balance">
          Parlons de vos commandes, stages ou visites à la ferme.
        </h1>
        <p className="text-base text-[#3B5245] leading-relaxed">
          Contactez l’équipe Opp’s Farm directement sur WhatsApp, par téléphone ou via le formulaire
          ci-dessous.
        </p>
      </div>

      {/* Contact Channels + Form Grid (EF-22, EF-23, EF-26 to EF-29) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Coordinates & Direct Buttons */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 rounded-2xl bg-white border border-[#DCE5DD] space-y-5">
            <h2 className="font-display text-xl font-semibold text-[#14231B]">
              Coordonnées directes
            </h2>

            <ul className="space-y-4 text-sm text-[#2A4234]">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#16422C] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-medium text-[#14231B]">Adresse de l’exploitation</p>
                  <p className="text-[#486253]">{FARM_INFO.address}</p>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#16422C] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-medium text-[#14231B]">Téléphone</p>
                  <a
                    href={FARM_INFO.phoneHref}
                    className="text-[#16422C] font-semibold hover:underline tabular-nums"
                  >
                    {FARM_INFO.phoneDisplay}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#16422C] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-medium text-[#14231B]">Adresse e-mail</p>
                  <a
                    href={`mailto:${FARM_INFO.email}`}
                    className="text-[#16422C] font-semibold hover:underline"
                  >
                    {FARM_INFO.email}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <ExternalLink className="w-5 h-5 text-[#16422C] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-medium text-[#14231B]">TikTok officiel</p>
                  <a
                    href={FARM_INFO.socials.tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#16422C] font-semibold hover:underline"
                  >
                    {FARM_INFO.socials.tiktokHandle} · Opp’s-Farm
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#16422C] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="w-full">
                  <p className="font-medium text-[#14231B] mb-1.5">Horaires d’accueil</p>
                  <ul className="space-y-1 text-xs text-[#486253]">
                    {FARM_INFO.hours.map((row) => (
                      <li key={row.days} className="flex justify-between gap-2">
                        <span>{row.days}</span>
                        <span className="tabular-nums font-medium text-[#14231B]">{row.time}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            </ul>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href={buildWhatsAppUrl("Bonjour Opp's Farm, je vous écris depuis la page Contact.")}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#B85D19] text-white text-sm font-medium hover:bg-[#9A4B11] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp direct</span>
              </a>
              <a
                href={FARM_INFO.phoneHref}
                className="min-h-[44px] flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-[#DCE5DD] text-[#16422C] text-sm font-medium hover:bg-[#EEF3EE] transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Appeler maintenant</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right: Contact Form */}
        <div className="lg:col-span-7">
          {confirmation ? (
            <FormSuccessPanel
              confirmation={confirmation}
              onReset={resetForm}
              whatsappSummary={`Bonjour Opp's Farm, je viens d'envoyer un message (${confirmation.referenceId}) concernant : ${subject}. Nom : ${fullName}.`}
            />
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="p-6 sm:p-8 rounded-2xl bg-white border border-[#DCE5DD] space-y-5"
            >
              <h2 className="font-display text-xl font-semibold text-[#14231B]">
                Envoyer un message
              </h2>

              <FormErrorBanner message={errorMsg} />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="contact-name" className="block text-sm font-medium text-[#14231B]">
                    Nom complet <span className="text-red-700">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Votre nom et prénom"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#C6D4C8] bg-[#FAFBF9] text-sm text-[#14231B] focus:outline-none focus:ring-2 focus:ring-[#16422C]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-channel"
                    className="block text-sm font-medium text-[#14231B]"
                  >
                    Téléphone ou e-mail <span className="text-red-700">*</span>
                  </label>
                  <input
                    id="contact-channel"
                    type="text"
                    required
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="Ex. +228 ... ou nom@mail.com"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#C6D4C8] bg-[#FAFBF9] text-sm text-[#14231B] focus:outline-none focus:ring-2 focus:ring-[#16422C]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-subject"
                  className="block text-sm font-medium text-[#14231B]"
                >
                  Objet de votre demande <span className="text-red-700">*</span>
                </label>
                <select
                  id="contact-subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#C6D4C8] bg-[#FAFBF9] text-sm text-[#14231B] focus:outline-none focus:ring-2 focus:ring-[#16422C]"
                >
                  <option value="Commande ou tarif de produits">
                    Commande ou tarif de produits (cultures / élevage)
                  </option>
                  <option value="Partenariat restauration ou revendeur">
                    Partenariat restaurant, hôtel ou revendeur
                  </option>
                  <option value="Visite de la ferme">Visite de la ferme</option>
                  <option value="Autre demande">Autre demande</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-[#14231B]"
                >
                  Message <span className="text-red-700">*</span>
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Indiquez les produits, quantités ou informations souhaitées."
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
                {submitting ? 'Envoi en cours...' : 'Envoyer le message'}
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Farm Location Map Section (EF-24) */}
      <section className="rounded-2xl bg-white border border-[#DCE5DD] overflow-hidden">
        <div className="p-6 border-b border-[#DCE5DD] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-display text-xl font-semibold text-[#14231B]">
              Localisation de la ferme Opp’s Farm
            </h2>
            <p className="text-sm text-[#486253] tabular-nums">
              {FARM_INFO.cityRegion} · Coordonnées GPS : {FARM_INFO.gpsCoordinates}
            </p>
          </div>

          <a
            href="https://www.openstreetmap.org/?mlat=6.4272&mlon=1.2200#map=13/6.4272/1.2200"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#DCE5DD] text-sm font-medium text-[#16422C] hover:bg-[#EEF3EE] transition-colors whitespace-nowrap self-start sm:self-auto"
          >
            <span>Ouvrir l’itinéraire</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        {/* Clean Interactive Farm Access & Terrain Map */}
        <div className="relative bg-[#E7F0E8] p-4 sm:p-8">
          <svg
            viewBox="0 0 900 320"
            className="w-full h-56 sm:h-72 rounded-xl border border-[#C6D4C8] bg-[#F2F7F2]"
            role="img"
            aria-label="Plan d’accès et localisation de la ferme Opp’s Farm"
          >
            {/* Grid / Agricultural parcels */}
            <rect x="0" y="0" width="900" height="320" fill="#EDF4EE" />
            <rect x="60" y="40" width="170" height="90" rx="8" fill="#DCE9DD" />
            <rect x="260" y="40" width="160" height="90" rx="8" fill="#D4E4D6" />
            <rect x="620" y="170" width="220" height="105" rx="8" fill="#DCE9DD" />
            <rect x="60" y="185" width="180" height="85" rx="8" fill="#E3EDE4" />

            {/* Main Road & Access Track */}
            <path
              d="M0 160 H900"
              stroke="#9FB4A2"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <path
              d="M0 160 H900"
              stroke="#FFFFFF"
              strokeWidth="2"
              strokeDasharray="10 10"
            />
            <path
              d="M480 160 V88 H560"
              stroke="#B85D19"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />

            {/* Road Label */}
            <rect x="75" y="143" width="265" height="32" rx="6" fill="#FFFFFF" stroke="#C6D4C8" />
            <text x="90" y="164" fill="#2A4234" fontSize="13" fontWeight="600">
              Route de Tsévié · Région Maritime (Togo)
            </text>

            {/*Opp's Farm Pin*/}
            <g transform="translate(560, 88)">
              <circle cx="0" cy="0" r="22" fill="#16422C" opacity="0.16" />
              <circle cx="0" cy="0" r="11" fill="#16422C" stroke="#FFFFFF" strokeWidth="3" />
              <rect x="20" y="-22" width="215" height="54" rx="10" fill="#16422C" />
              <text x="34" y="-1" fill="#FFFFFF" fontSize="14" fontWeight="700">
                Domaine Opp’s Farm
              </text>
              <text x="34" y="19" fill="#B7E4C7" fontSize="11">
                Accueil, Vente directe &amp; Stages
              </text>
            </g>
          </svg>
        </div>
      </section>
    </div>
  );
}
