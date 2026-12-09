import React from 'react';
import { FARM_INFO } from '../data/farmData';
import { PageRoute } from '../types/farm';

interface LegalPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function LegalPage({ onNavigate }: LegalPageProps) {
  return (
    <div className="max-w-[900px] mx-auto px-4 sm:px-6 py-12 md:py-16 space-y-10">
      <div className="space-y-3 border-b border-[#DCE5DD] pb-6">
        <p className="text-sm font-medium text-[#286E4B]">Informations réglementaires</p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#14231B]">
          Mentions légales &amp; Données personnelles
        </h1>
      </div>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-[#14231B]">
          1. Éditeur du site
        </h2>
        <p className="text-sm sm:text-base text-[#3B5245] leading-relaxed">
          Le présent site vitrine est édité par <strong>{FARM_INFO.name}</strong>, exploitation
          agricole spécialisée dans les cultures vivrières et maraîchères, l’élevage fermier et
          l’accueil de stagiaires.
        </p>
        <ul className="text-sm text-[#3B5245] space-y-1">
          <li>Adresse : {FARM_INFO.address}</li>
          <li>Téléphone : {FARM_INFO.phoneDisplay}</li>
          <li>E-mail : {FARM_INFO.email}</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-[#14231B]">
          2. Usage des données collectées via les formulaires
        </h2>
        <p className="text-sm sm:text-base text-[#3B5245] leading-relaxed">
          Les informations recueillies via les formulaires de contact et de candidature de stage
          (nom, téléphone ou adresse e-mail, message et CV facultatif) sont utilisées exclusivement
          par l’équipe d’Opp’s Farm pour traiter votre demande et vous répondre.
        </p>
        <p className="text-sm sm:text-base text-[#3B5245] leading-relaxed">
          Ces données ne sont ni vendues, ni cédées à des tiers à des fins commerciales. Elles sont
          conservées uniquement pendant la durée nécessaire au suivi de votre échange ou de votre
          candidature.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-[#14231B]">
          3. Vos droits &amp; contact
        </h2>
        <p className="text-sm sm:text-base text-[#3B5245] leading-relaxed">
          Conformément à la réglementation applicable sur la protection des données personnelles,
          vous pouvez demander l’accès, la rectification ou la suppression de vos informations en
          écrivant à{' '}
          <a
            href={`mailto:${FARM_INFO.email}`}
            className="text-[#16422C] font-semibold underline"
          >
            {FARM_INFO.email}
          </a>
          .
        </p>
      </section>

      <div className="pt-4">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="px-4 py-2.5 rounded-lg bg-[#16422C] text-white text-sm font-medium hover:bg-[#1E563A] transition-colors"
        >
          Retour à l’accueil
        </button>
      </div>
    </div>
  );
}
