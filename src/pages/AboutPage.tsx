import React from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { FARM_GALLERY, FARM_INFO, buildWhatsAppUrl } from '../data/farmData';
import { PageRoute } from '../types/farm';
import { FarmImage, OppsFarmLogo } from '../components/BotanicalVisuals';

interface AboutPageProps {
  onNavigate: (route: PageRoute) => void;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

const FARM_VALUES = [
  {
    number: '01',
    title: 'Agriculture responsable & sols vivants',
    description:
      'Nous associons compostage de ferme, paillage organique, irrigation localisée et rotation culturale pour préserver durablement la fertilité de nos terres.',
  },
  {
    number: '02',
    title: 'Fraîcheur directe & transparence',
    description:
      'Sans intermédiaire inutile, nos récoltes et produits d’élevage passent directement du champ ou du poulailler aux tables des particuliers et restaurateurs.',
  },
  {
    number: '03',
    title: 'Accueil & transmission sur le terrain',
    description:
      'Ouvrir nos parcelles et nos ateliers aux stagiaires en agronomie et en zootechnie fait partie intégrante de notre engagement quotidien.',
  },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 md:py-16 space-y-16">
      {/* Intro Story */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
          className="lg:col-span-6 flex flex-col justify-center space-y-5"
        >
          <div className="flex flex-wrap items-center gap-3">
            <OppsFarmLogo className="w-9 h-9" />
            <span className="text-sm font-medium text-[#286E4B]">
              À propos d’Opp’s Farm · {FARM_INFO.slogan}
            </span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#14231B] text-balance">
            Une exploitation agricole dédiée à la qualité et au terrain.
          </h1>
          <p className="text-base text-[#3B5245] leading-relaxed">
            Implantée au Togo et née de la volonté de produire localement des denrées saines et
            accessibles, Opp’s Farm s’est développée autour d’un modèle intégré reliant cultures
            maraîchères, élevage en plein air et recyclage organique des ressources.
          </p>
          <p className="text-base text-[#3B5245] leading-relaxed">
            L’exploitation collabore chaque jour avec des particuliers, des restaurants, des
            revendeurs ainsi qu’avec les établissements agricoles pour l’accueil de stagiaires.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1, ease: EASE_OUT_EXPO }}
          className="lg:col-span-6 rounded-2xl overflow-hidden border border-[#DCE5DD] bg-[#EEF3EE] min-h-[260px]"
        >
          <div className="flex w-full h-full min-h-[260px] items-center justify-center bg-[#16422C] p-8 sm:p-10">
            <img
              src="/assets/aistudio/opps-farm-logo-cropped.jpg"
              alt="Logo Opp’s Farm"
              className="w-52 h-52 sm:w-64 sm:h-64 rounded-full object-cover shadow-xl border-4 border-white/15"
            />
          </div>
        </motion.div>
      </section>

      {/* Values */}
      <section className="space-y-8 border-t border-[#DCE5DD] pt-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
          className="space-y-2 max-w-2xl"
        >
          <p className="text-sm font-medium text-[#286E4B]">Nos engagements</p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#14231B]">
            Les valeurs qui guident notre travail quotidien
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {FARM_VALUES.map((val, idx) => (
            <motion.div
              key={val.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.08, ease: EASE_OUT_EXPO }}
              whileHover={{ y: -4, transition: { duration: 0.18 } }}
              className="p-6 rounded-xl bg-white border border-[#DCE5DD] space-y-3 will-change-transform"
            >
              <span className="text-xs font-semibold text-[#286E4B] tabular-nums">
                {val.number}. Engagement
              </span>
              <h3 className="font-display text-xl font-semibold text-[#14231B]">{val.title}</h3>
              <p className="text-sm text-[#3B5245] leading-relaxed">{val.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Photo Strip (EF-30) */}
      <section className="space-y-6 border-t border-[#DCE5DD] pt-12">
        <h2 className="font-display text-2xl font-semibold text-[#14231B]">
          Instants de vie sur l’exploitation
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FARM_GALLERY.slice(0, 3).map((item) => (
            <figure
              key={item.id}
              className="rounded-xl overflow-hidden border border-[#DCE5DD] bg-white"
            >
              <div className="aspect-[4/3] bg-[#EEF3EE]">
                <FarmImage
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="p-4 space-y-1">
                <p className="text-sm font-semibold text-[#14231B]">{item.title}</p>
                <p className="text-xs text-[#486253] leading-relaxed">{item.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="pt-4 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('/contact')}
            className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#16422C] text-white text-sm font-medium hover:bg-[#1E563A] transition-colors"
          >
            <span>Planifier une visite à la ferme</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
          <a
            href={buildWhatsAppUrl("Bonjour Opp's Farm, je souhaite planifier une visite de la ferme.")}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#B85D19] text-white text-sm font-medium hover:bg-[#9A4B11] transition-colors"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Écrire sur WhatsApp</span>
          </a>
        </div>
      </section>
    </div>
  );
}
