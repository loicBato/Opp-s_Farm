import React from 'react';
import { AlertCircle, CheckCircle2, Mail, MessageCircle, ShieldCheck } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/farmData';

export interface CaptchaPair {
  left: number;
  right: number;
}

export function generateCaptchaPair(): CaptchaPair {
  return {
    left: Math.floor(Math.random() * 8) + 2,
    right: Math.floor(Math.random() * 7) + 1,
  };
}

export interface SubmissionConfirmation {
  referenceId: string;
  message: string;
  mailtoUrl?: string;
  destinationEmail?: string;
}

export function FormErrorBanner({ message }: { message: string | null }) {
  if (!message) return null;
  return (
    <div
      role="alert"
      className="flex items-start gap-3 p-4 rounded-lg bg-red-50 border border-red-200 text-red-900 text-sm"
    >
      <AlertCircle className="w-5 h-5 shrink-0 text-red-700 mt-0.5" aria-hidden="true" />
      <span>{message}</span>
    </div>
  );
}

export function FormSuccessPanel({
  confirmation,
  onReset,
  whatsappSummary,
}: {
  confirmation: SubmissionConfirmation;
  onReset: () => void;
  whatsappSummary: string;
}) {
  return (
    <div
      role="status"
      className="p-6 rounded-xl bg-[#EEF3EE] border border-[#BFD3C4] text-[#14231B] space-y-4"
    >
      <div className="flex items-start gap-3">
        <CheckCircle2 className="w-6 h-6 text-[#16422C] shrink-0 mt-0.5" aria-hidden="true" />
        <div className="space-y-1">
          <h3 className="font-display text-lg font-semibold text-[#16422C]">
            Demande envoyée avec succès
          </h3>
          <p className="text-sm text-[#2A4234] leading-relaxed">{confirmation.message}</p>
          <p className="text-xs text-[#486253] tabular-nums pt-1">
            Référence de suivi : <strong>{confirmation.referenceId}</strong>
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-2">
        <a
          href={buildWhatsAppUrl(whatsappSummary)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#B85D19] text-white text-sm font-medium hover:bg-[#9A4B11] transition-colors whitespace-nowrap"
        >
          <MessageCircle className="w-4 h-4" aria-hidden="true" />
          <span>Doubler sur WhatsApp</span>
        </a>
        {confirmation.mailtoUrl && (
          <a
            href={confirmation.mailtoUrl}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#BFD3C4] bg-white text-[#14231B] text-sm font-medium hover:bg-[#FAFBF9] transition-colors whitespace-nowrap"
          >
            <Mail className="w-4 h-4" aria-hidden="true" />
            <span>Ouvrir dans votre messagerie</span>
          </a>
        )}
        <button
          type="button"
          onClick={onReset}
          className="px-3 py-2 text-sm font-medium text-[#16422C] hover:underline"
        >
          Envoyer une autre demande
        </button>
      </div>
    </div>
  );
}

export function AntiSpamAndConsentFields({
  honeypot,
  onHoneypotChange,
  captchaPair,
  captchaAnswer,
  onCaptchaAnswerChange,
  consent,
  onConsentChange,
  onNavigateLegal,
}: {
  honeypot: string;
  onHoneypotChange: (val: string) => void;
  captchaPair: CaptchaPair;
  captchaAnswer: string;
  onCaptchaAnswerChange: (val: string) => void;
  consent: boolean;
  onConsentChange: (checked: boolean) => void;
  onNavigateLegal: () => void;
}) {
  return (
    <div className="space-y-4">
      {/* Honeypot invisible aux utilisateurs humains (EF-29) */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="farm-website-trap">Ne pas remplir ce champ</label>
        <input
          id="farm-website-trap"
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => onHoneypotChange(e.target.value)}
        />
      </div>

      {/* Vérification arithmétique anti-spam (EF-29) */}
      <div className="p-4 rounded-lg bg-[#FAFBF9] border border-[#DCE5DD] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 text-sm text-[#2A4234]">
          <ShieldCheck className="w-4 h-4 text-[#16422C] shrink-0" aria-hidden="true" />
          <label htmlFor="captcha-input" className="font-medium">
            Vérification anti-spam : combien font{' '}
            <span className="tabular-nums font-semibold text-[#16422C]">
              {captchaPair.left} + {captchaPair.right}
            </span>{' '}
            ? <span className="text-red-700">*</span>
          </label>
        </div>
        <input
          id="captcha-input"
          type="number"
          inputMode="numeric"
          required
          value={captchaAnswer}
          onChange={(e) => onCaptchaAnswerChange(e.target.value)}
          placeholder="Résultat"
          className="w-full sm:w-28 px-3 py-2 rounded-lg border border-[#C6D4C8] bg-white text-sm text-[#14231B] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#16422C]"
        />
      </div>

      {/* Consentement données personnelles (ENF-09) */}
      <label className="flex items-start gap-3 text-xs text-[#3B5245] leading-relaxed cursor-pointer">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => onConsentChange(e.target.checked)}
          className="mt-0.5 w-4 h-4 rounded border-[#B0C4B4] text-[#16422C] focus:ring-[#16422C]"
        />
        <span>
          J’accepte que les informations saisies soient utilisées par Opp’s Farm uniquement pour
          répondre à ma demande.{' '}
          <button
            type="button"
            onClick={onNavigateLegal}
            className="text-[#16422C] font-medium underline underline-offset-2 hover:text-[#1E563A]"
          >
            En savoir plus sur la gestion des données
          </button>
          .
        </span>
      </label>
    </div>
  );
}
