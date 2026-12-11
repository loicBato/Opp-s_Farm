import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { PageRoute } from '../types/farm';

interface StageApplicationSuccessPageProps {
  onNavigate: (route: PageRoute) => void;
}

interface StageApplicationConfirmation {
  referenceId: string;
  message: string;
}

function readConfirmation(): StageApplicationConfirmation | null {
  try {
    const stored = sessionStorage.getItem('stageApplicationConfirmation');
    if (!stored) return null;

    const parsed: unknown = JSON.parse(stored);
    if (
      typeof parsed !== 'object' ||
      parsed === null ||
      !('referenceId' in parsed) ||
      !('message' in parsed) ||
      typeof parsed.referenceId !== 'string' ||
      typeof parsed.message !== 'string'
    ) {
      return null;
    }

    return { referenceId: parsed.referenceId, message: parsed.message };
  } catch {
    return null;
  }
}

export function StageApplicationSuccessPage({
  onNavigate,
}: StageApplicationSuccessPageProps) {
  const [confirmation] = useState(readConfirmation);

  useEffect(() => {
    sessionStorage.removeItem('stageApplicationConfirmation');
  }, []);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 md:py-16">
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="rounded-xl border border-[#BFD3C4] bg-[#EEF3EE] p-6 sm:p-8 space-y-6"
      >
        {confirmation ? (
          <div className="flex items-start gap-4">
            <CheckCircle2 className="w-7 h-7 shrink-0 text-[#286E4B]" aria-hidden="true" />
            <div className="space-y-2">
              <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#16422C]">
                Candidature envoyée avec succès
              </h1>
              <p className="text-sm sm:text-base leading-relaxed text-[#2A4234]">
                {confirmation.message}
              </p>
              <p className="text-sm text-[#486253]">
                Référence de suivi : <strong>{confirmation.referenceId}</strong>
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-2">
            <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#14231B]">
              Aucune candidature récente à confirmer
            </h1>
            <p className="text-sm sm:text-base leading-relaxed text-[#486253]">
              Pour envoyer une candidature, remplissez d’abord le formulaire de stage.
            </p>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-3 border-t border-[#C6D4C8] pt-5">
          <button
            type="button"
            onClick={() => onNavigate(confirmation ? '/stages' : '/candidature-stage')}
            className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-lg bg-[#16422C] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1E563A]"
          >
            {confirmation ? (
              <>
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Retour aux stages</span>
              </>
            ) : (
              <>
                <span>Remplir le formulaire</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </>
            )}
          </button>
          {confirmation && (
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="min-h-[44px] rounded-lg border border-[#BFD3C4] bg-white px-5 py-3 text-sm font-medium text-[#16422C] transition-colors hover:bg-[#FAFBF9]"
            >
              Retour à l’accueil
            </button>
          )}
        </div>
      </motion.section>
    </div>
  );
}
