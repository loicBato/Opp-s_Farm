import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from 'motion/react';
import {
  FARM_GALLERY,
  FARM_INFO,
  FARM_PRODUCTS,
  // TESTIMONIALS,
  buildWhatsAppUrl,
} from '../data/farmData';
import { PageRoute } from '../types/farm';
import { FarmImage, OppsFarmLogo, ProductIllustration } from '../components/BotanicalVisuals';
import tiktokLogo from '../assets/R.png';
import newYearBanner1 from '../assets/images/bandeau.jpeg';
import newYearBanner2 from '../assets/images/bandeau3.jpeg';
import newYearBanner3 from '../assets/images/bandeau4.jpeg';

interface HomePageProps {
  onNavigate: (route: PageRoute, options?: { photoIndex?: number }) => void;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

const TRUST_PILLARS = [
  'Cultivés avec soin',
  'Qualité & confiance',
  'Stages & transmission',
  'Au rythme de la nature',
];

const NEW_YEAR_BANNERS = [
  {
    src: newYearBanner1,
    alt: 'Bandeau de vœux de Bonne et Heureuse Année 2027 d’Opp’s Farm',
  },
  {
    src: newYearBanner2,
    alt: 'Bandeau de vœux de Bonne et Heureuse Année 2027 d’Opp’s Farm',
  },
  {
    src: newYearBanner3,
    alt: 'Bandeau de vœux de Bonne et Heureuse Année 2027 d’Opp’s Farm',
  },
];

const ACTIVITIES: {
  number: string;
  title: string;
  summary: string;
  route: PageRoute;
  ctaLabel: string;
  image: string;
  imageAlt: string;
}[] = [
  {
    number: '01',
    title: 'Cultures fruitières & maraîchères',
    summary:
      'Fruits et cultures cultivés naturellement, frais et locaux : papayes, bananes, oignons, betteraves, poivrons et ciboulettes récoltés à maturité chez Opp’s Farm.',
    route: '/cultures',
    ctaLabel: 'Voir les cultures',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_09.13.28_f9ec0eed.jpeg',
    imageAlt: 'Verger de papayers en pleine production chez Opp’s Farm',
  },
  {
    number: '02',
    title: 'Élevage responsable en plein air',
    summary:
      'Poules, poulets fermiers, pintades, porcs de différentes variétés et chèvres élevés dans le respect du bien-être animal avec des rations locales.',
    route: '/elevage',
    ctaLabel: 'Découvrir l’élevage',
    image: '/src/assets/poultry.jpg',
    imageAlt: 'Poules, pintades, porcs et chèvres élevés à Opp’s Farm au Togo',
  },
  {
    number: '03',
    title: 'Accueil de stagiaires & étudiants',
    summary:
      'Stages d’observation, stages techniques BTSA/Licence et mémoires de fin d’études encadrés directement sur nos parcelles et ateliers d’élevage.',
    route: '/stages',
    ctaLabel: 'Postuler en stage',
    image: '/assets/aistudio/opps-farm-logo-cropped.jpg',
    imageAlt: 'Logo Opp’s Farm',
  },
];

export function HomePage({ onNavigate }: HomePageProps) {
  const featuredProducts = FARM_PRODUCTS.filter(
    (p) => p.featured && p.department === 'cultures'
  ).slice(0, 4);
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);
  const [newYearBannerIndex, setNewYearBannerIndex] = useState(0);
  const heroRef = useRef<HTMLElement>(null);
  const activitiesRef = useRef<HTMLElement>(null);
  const galleryPreviewRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroBgY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);

  const selectedPhoto =
    selectedPhotoIndex !== null ? FARM_GALLERY[selectedPhotoIndex] ?? null : null;

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const interval = window.setInterval(() => {
      setNewYearBannerIndex((current) => (current + 1) % NEW_YEAR_BANNERS.length);
    }, 7000);
    return () => window.clearInterval(interval);
  }, []);

  const showPreviousNewYearBanner = () => {
    setNewYearBannerIndex((current) =>
      current === 0 ? NEW_YEAR_BANNERS.length - 1 : current - 1
    );
  };

  const showNextNewYearBanner = () => {
    setNewYearBannerIndex((current) => (current + 1) % NEW_YEAR_BANNERS.length);
  };

  const handleSelectGalleryPhoto = (index: number) => {
    setSelectedPhotoIndex(index);
    requestAnimationFrame(() => {
      galleryPreviewRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  };

  return (
    <div>
      {/* Temporary 2027 New Year banner replacing the first homepage hero */}
      <section
        aria-labelledby="new-year-heading"
        className="relative bg-[#0D281A] border-b border-[#1E4731]"
      >
        <h1 id="new-year-heading" className="sr-only">
          Vœux de Bonne et Heureuse Année 2027 d’Opp’s Farm
        </h1>
        <div
          className="relative h-[clamp(220px,52vw,620px)] overflow-hidden"
          aria-live="polite"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={newYearBannerIndex}
              initial={{ opacity: 0, scale: 1.015 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <img
                src={NEW_YEAR_BANNERS[newYearBannerIndex].src}
                alt={NEW_YEAR_BANNERS[newYearBannerIndex].alt}
                className="w-full h-full object-contain"
              />
            </motion.div>
          </AnimatePresence>

          <button
            type="button"
            onClick={showPreviousNewYearBanner}
            aria-label="Afficher le bandeau précédent"
            className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 h-11 w-11 inline-flex items-center justify-center rounded-full bg-[#0D281A]/85 text-white border border-white/40 hover:bg-[#16422C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3CE49]"
          >
            <ArrowLeft className="w-5 h-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={showNextNewYearBanner}
            aria-label="Afficher le bandeau suivant"
            className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 h-11 w-11 inline-flex items-center justify-center rounded-full bg-[#0D281A]/85 text-white border border-white/40 hover:bg-[#16422C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3CE49]"
          >
            <ArrowRight className="w-5 h-5" aria-hidden="true" />
          </button>

          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2 rounded-full bg-[#0D281A]/80 px-3 py-2">
            {NEW_YEAR_BANNERS.map((banner, index) => (
              <button
                key={banner.src}
                type="button"
                onClick={() => setNewYearBannerIndex(index)}
                aria-label={`Afficher le bandeau ${index + 1}`}
                aria-current={index === newYearBannerIndex ? 'true' : undefined}
                className={`h-2.5 rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3CE49] ${
                  index === newYearBannerIndex
                    ? 'w-7 bg-[#F3CE49]'
                    : 'w-2.5 bg-white/65 hover:bg-white'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 1. Full-Bleed Editorial Poster Hero */}
      <section ref={heroRef} className="hidden relative overflow-hidden bg-[#0D281A] text-white">
        {/* Background Agricultural Photography: stacked cleanly on mobile, split left/right on sm+ */}
        <motion.div
          style={{ y: heroBgY }}
          className="absolute inset-0 grid grid-cols-1 grid-rows-2 sm:grid-cols-2 sm:grid-rows-1 will-change-transform"
        >
          <div className="relative w-full h-full overflow-hidden">
            <motion.div
              initial={{ scale: 1.14, opacity: 0.75 }}
              animate={{
                scale: [1.04, 1.1, 1.04],
                x: [0, -8, 0],
                opacity: 1,
              }}
              transition={{
                opacity: { duration: 0.9, ease: EASE_OUT_EXPO },
                scale: { duration: 18, repeat: Infinity, ease: 'easeInOut' },
                x: { duration: 18, repeat: Infinity, ease: 'easeInOut' },
              }}
              className="w-full h-full will-change-transform"
            >
              <FarmImage
                src="/assets/aistudio/WhatsApp_Image_2026-12-09_at_09.13.27_7386b873.jpeg"
                alt="Bananeraie d’Opp’s Farm"
                priority
                className="w-full h-full object-cover object-center"
              />
            </motion.div>
          </div>

          <div className="relative w-full h-full overflow-hidden">
            <motion.div
              initial={{ scale: 1.14, opacity: 0.75 }}
              animate={{
                scale: [1.1, 1.03, 1.1],
                x: [0, 8, 0],
                opacity: 1,
              }}
              transition={{
                opacity: { duration: 0.9, ease: EASE_OUT_EXPO },
                scale: { duration: 20, repeat: Infinity, ease: 'easeInOut' },
                x: { duration: 20, repeat: Infinity, ease: 'easeInOut' },
              }}
              className="w-full h-full will-change-transform"
            >
              <FarmImage
                src="/assets/aistudio/WhatsApp_Image_2026-12-09_at_09.13.28_f9ec0eed.jpeg"
                alt="Papayers chargés de fruits chez Opp’s Farm"
                priority
                className="w-full h-full object-cover object-center"
              />
            </motion.div>
          </div>

          {/* Warm sunlit breathing overlay across tropical foliage */}
          <motion.div
            aria-hidden="true"
            animate={{ opacity: [0.18, 0.4, 0.18] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-0 bg-gradient-to-tr from-transparent via-[#F3CE49]/15 to-transparent pointer-events-none"
          />

          {/* Mobile uniform readability scrim + Desktop directional poster scrim */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[#0A2014]/65 sm:hidden"
          />
          <div
            aria-hidden="true"
            className="hidden sm:block absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(10,32,20,0.92) 0%, rgba(10,32,20,0.82) 38%, rgba(10,32,20,0.62) 52%, rgba(10,32,20,0.22) 78%, rgba(10,32,20,0.18) 100%)',
            }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0A2014]/80 via-transparent to-[#0A2014]/30"
          />
        </motion.div>

        {/* Hero Foreground Content */}
        <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 py-12 sm:py-20 md:py-24 lg:py-28">
          <div className="max-w-2xl space-y-5 sm:space-y-6">
            {/* Brand Emblem + Location Kicker */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
              className="flex flex-wrap items-center gap-3"
            >
              {/* <motion.div
                initial={{ scale: 0.8, rotate: -10, opacity: 0 }}
                animate={{ scale: 1, rotate: 0, opacity: 1 }}
                transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
              > */}
                <OppsFarmLogo className="w-18 h-18 rounded-full shrink-0 shadow-md" />
              {/* </motion.div> */}
              {/* <motion.span
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.65, delay: 0.15, ease: EASE_OUT_EXPO }}
                className="hidden sm:block w-7 h-[1.5px] bg-[#F3CE49] origin-left"
              /> */}
              {/* <p className="text-xs sm:text-sm font-medium tracking-wide text-[#D8F3DC]">
                Ferme agricole au Togo 
              </p> */}
            </motion.div>

            <h1
              className="font-display font-semibold tracking-tight text-balance"
              style={{ fontSize: 'clamp(1.75rem, 4.6vw, 4rem)', lineHeight: 1.08 }}
            >
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.08, ease: EASE_OUT_EXPO }}
                className="block text-white"
              >
                Opp’s Farm
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.16, ease: EASE_OUT_EXPO }}
                className="block text-white"
              >
                Ferme d’opportunités <span className="text-[#F3CE49]/80 font-normal">/</span>
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.24, ease: EASE_OUT_EXPO }}
                className="block text-[#F3CE49]"
              >
                Opportunities Farm
              </motion.span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.32, ease: EASE_OUT_EXPO }}
              className="text-sm sm:text-lg text-[#E6EFE8] leading-relaxed max-w-xl"
            >
              De la production végétale à la production animale, jusqu’à l’accueil de stagiaires : une ferme engagée au
              Togo, proche de vous et de la nature.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.38, ease: EASE_OUT_EXPO }}
              className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1"
            >
              <motion.button
                type="button"
                onClick={() => onNavigate('/cultures')}
                whileHover={{ y: -2, scale: 1.015 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.16, ease: EASE_OUT_EXPO }}
                className="group min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#F3CE49] text-[#14231B] text-sm font-semibold hover:bg-[#E7C035] transition-colors sm:whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D281A] focus-visible:ring-[#F3CE49]"
              >
                <span>Découvrir nos produits</span>
                <ArrowRight
                  className="w-4 h-4 shrink-0 transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </motion.button>

              <motion.button
                type="button"
                onClick={() => onNavigate('/candidature-stage')}
                whileHover={{ y: -2, scale: 1.015 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.16, ease: EASE_OUT_EXPO }}
                className="group min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-white/45 bg-black/30 text-white text-sm font-medium hover:bg-white/10 transition-colors sm:whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D281A] focus-visible:ring-white"
              >
                <span>Demande de stage</span>
                <ArrowRight
                  className="w-4 h-4 shrink-0 transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </motion.button>

              <motion.a
                href={FARM_INFO.socials.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Suivre Opp’s Farm sur TikTok (${FARM_INFO.socials.tiktokHandle})`}
                title="Ouvrir le profil TikTok d’Opp’s Farm"
                whileHover={{ y: -2, scale: 1.015 }}
                whileTap={{ scale: 0.98 }}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-white/45 bg-black/30 text-white text-sm font-medium hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <img src={tiktokLogo} alt="" className="w-5 h-5 object-contain" />
                <span>TikTok · {FARM_INFO.socials.tiktokHandle}</span>
              </motion.a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.44, ease: EASE_OUT_EXPO }}
              className="pt-1 flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm text-[#D8E7DC]"
            >
              <span>Le goût de la terre. La force du savoir-faire.</span>
            </motion.div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <motion.button
              type="button"
              onClick={() => activitiesRef.current?.scrollIntoView({ behavior: 'smooth' })}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.52 }}
              className="inline-flex items-center gap-2 text-xs font-medium text-[#D8F3DC] hover:text-white transition-colors"
            >
              <span>Explorer nos activités</span>
              <motion.span
                animate={{ y: [0, 4, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              >
                <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
              </motion.span>
            </motion.button>

            <motion.a
              href={FARM_INFO.phoneHref}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.48, ease: EASE_OUT_EXPO }}
              className="hidden md:inline-flex items-center gap-2 text-xs text-white/90 hover:text-white tabular-nums transition-colors"
            >
              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Au plus près de la terre · {FARM_INFO.phoneDisplay}</span>
            </motion.a>
          </div>
        </div>
      </section>

      {/* 4-Column Trust Strip Below Hero */}
      <section className="bg-[#EEF3EE] border-b border-[#DCE5DD]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-5">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-0 lg:divide-x lg:divide-[#CFDCD1] text-xs sm:text-sm font-medium text-[#1E3B2B]">
            {TRUST_PILLARS.map((label, idx) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: EASE_OUT_EXPO }}
                className="lg:px-6 lg:first:pl-0 lg:last:pr-0 flex items-center justify-start lg:justify-center"
              >
                <span>{label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Trois activités de la ferme */}
      <section
        ref={activitiesRef}
        id="nos-activites"
        className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 md:py-20 space-y-8 md:space-y-10"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4"
        >
          <div className="space-y-2 max-w-2xl">
            <p className="text-sm font-medium text-[#286E4B]">Nos activités</p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#14231B] text-balance">
              Cultiver, former et accompagner sur le terrain.
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/a-propos')}
            className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#16422C] hover:underline whitespace-nowrap self-start md:self-auto"
          >
            <span>Découvrir l’histoire de la ferme</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </button>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 md:gap-6">
          {ACTIVITIES.map((act, idx) => (
            <motion.article
              key={act.route}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.55, delay: idx * 0.1, ease: EASE_OUT_EXPO }}
              whileHover={{ y: -6, transition: { duration: 0.18, ease: EASE_OUT_EXPO } }}
              className="group grid min-h-[280px] grid-cols-1 sm:grid-cols-[44%_56%] rounded-lg bg-white border border-[#DCE5DD] overflow-hidden will-change-transform"
            >
              <div className="relative w-full min-h-[220px] sm:min-h-full bg-[#EEF3EE] overflow-hidden border-b sm:border-b-0 sm:border-r border-[#DCE5DD]">
                <button
                  type="button"
                  onClick={() => onNavigate(act.route)}
                  aria-label={act.title}
                  className="block w-full h-full text-left"
                >
                  <FarmImage
                    src={act.image}
                    alt={act.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </button>
              </div>

              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5">
                <div className="space-y-2.5">
                  <p className="text-xs font-medium text-[#286E4B] tabular-nums">
                    {act.number}. Pôle d’activité
                  </p>
                  <h3 className="font-display text-lg sm:text-xl font-semibold leading-tight text-[#14231B]">
                    {act.title}
                  </h3>
                  <p className="text-sm text-[#3B5245] leading-relaxed line-clamp-4">{act.summary}</p>
                </div>

                <div>
                  <motion.button
                    type="button"
                    onClick={() => onNavigate(act.route)}
                    whileTap={{ scale: 0.98 }}
                    className="min-h-[42px] inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#EEF3EE] text-[#16422C] text-sm font-semibold hover:bg-[#16422C] hover:text-white transition-colors"
                  >
                    <span>{act.ctaLabel}</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </motion.button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* 3. Sélection de produits phares */}
      <section className="bg-[#EEF3EE]/70 border-y border-[#DCE5DD]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 md:py-20 space-y-8 md:space-y-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-4"
          >
            <div className="space-y-2 max-w-2xl">
              <p className="text-sm font-medium text-[#286E4B]">
                Récoltes &amp; produits de saison
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#14231B] text-balance">
                Sélection directe de nos cultures
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <motion.button
                type="button"
                onClick={() => onNavigate('/cultures')}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="px-4 py-2 rounded-lg border border-[#C6D4C8] bg-white text-sm font-medium text-[#16422C] hover:bg-[#FAFBF9] transition-colors whitespace-nowrap"
              >
                Catalogue Cultures
              </motion.button>
              {/*
              <motion.button
                type="button"
                onClick={() => onNavigate('/elevage')}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="px-4 py-2 rounded-lg border border-[#C6D4C8] bg-white text-sm font-medium text-[#16422C] hover:bg-[#FAFBF9] transition-colors whitespace-nowrap"
              >
                Catalogue Élevage
              </motion.button>
              */}
            </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product, idx) => (
              <motion.article
                key={product.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: EASE_OUT_EXPO }}
                whileHover={{ y: -5, transition: { duration: 0.18, ease: EASE_OUT_EXPO } }}
                className="group flex flex-col rounded-xl bg-white border border-[#DCE5DD] overflow-hidden will-change-transform"
              >
                <div className="relative w-full aspect-[4/3] bg-[#EEF3EE] border-b border-[#DCE5DD] overflow-hidden">
                  <button
                    type="button"
                    onClick={() => onNavigate(`/produit/${product.id}`)}
                    aria-label={`Découvrir ${product.name}`}
                    className="block w-full h-full text-left"
                  >
                    {product.photoUrl ? (
                      <FarmImage
                        src={product.photoUrl}
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-105">
                        <ProductIllustration kind={product.illustration} className="w-full h-full" />
                      </div>
                    )}
                  </button>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-1.5">
                    <p className="text-xs text-[#486253]">
                      {product.department === 'cultures' ? 'Cultures' : 'Élevage'} ·{' '}
                      {product.category}
                    </p>
                    <h3 className="font-display text-base font-semibold text-[#14231B] leading-snug">
                      <button
                        type="button"
                        onClick={() => onNavigate(`/produit/${product.id}`)}
                        className="text-left hover:text-[#16422C] transition-colors"
                      >
                        {product.name}
                      </button>
                    </h3>
                    <p className="text-sm font-semibold text-[#16422C] tabular-nums">
                      {product.priceLabel}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <motion.a
                      href={buildWhatsAppUrl(
                        `Bonjour Opp's Farm, je souhaite commander ou demander le prix pour : ${product.name}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.015 }}
                      whileTap={{ scale: 0.98 }}
                      className="min-h-[40px] w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#B85D19] text-white text-xs font-medium hover:bg-[#9A4B11] transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>Commander sur WhatsApp</span>
                    </motion.a>

                    <button
                      type="button"
                      onClick={() => onNavigate(`/produit/${product.id}`)}
                      className="min-h-[38px] w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#DCE5DD] text-xs font-medium text-[#16422C] hover:bg-[#EEF3EE] transition-colors"
                    >
                      <span>Présentation complète</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Témoignages & Galerie de la vie de la ferme */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 md:py-20 space-y-14 md:space-y-16">
        {/* Gallery strip with inline animated preview (No modal) */}
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-4"
          >
            <div className="space-y-1.5">
              <p className="text-sm font-medium text-[#286E4B]">En images</p>
              <h2 className="font-display text-2xl font-semibold text-[#14231B]">
                La vie quotidienne à la ferme
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/a-propos')}
              className="group inline-flex items-center gap-1 text-sm font-semibold text-[#16422C] hover:underline self-start sm:self-auto"
            >
              <span>Découvrir la ferme</span>
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-150 group-hover:translate-x-1"
              >
                →
              </span>
            </button>
          </motion.div>

          {/* Inline Expanded Gallery Showcase (No Modal) */}
          <div ref={galleryPreviewRef}>
            <AnimatePresence mode="wait">
              {selectedPhoto && selectedPhotoIndex !== null && (
                <motion.div
                  key={selectedPhoto.id}
                  initial={{ opacity: 0, y: 14, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.98 }}
                  transition={{ duration: 0.32, ease: EASE_OUT_EXPO }}
                  className="grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden border border-[#BFD3C4] bg-white mb-6"
                >
                  <div className="lg:col-span-7 aspect-[16/10] bg-[#EEF3EE] overflow-hidden">
                    <FarmImage
                      src={selectedPhoto.src}
                      alt={selectedPhoto.alt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="lg:col-span-5 p-5 sm:p-6 flex flex-col justify-between gap-6 bg-[#FAFBF9]">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-[#286E4B]">
                          {selectedPhoto.category}
                        </span>
                        <button
                          type="button"
                          onClick={() => setSelectedPhotoIndex(null)}
                          aria-label="Fermer l’aperçu"
                          className="w-8 h-8 rounded-lg flex items-center justify-center border border-[#DCE5DD] bg-white text-[#14231B] hover:bg-[#EEF3EE] transition-colors"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                      <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#14231B]">
                        {selectedPhoto.title}
                      </h3>
                      <p className="text-sm text-[#3B5245] leading-relaxed">
                        {selectedPhoto.caption}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-4 border-t border-[#DCE5DD]">
                      <button
                        type="button"
                        onClick={() =>
                          setSelectedPhotoIndex(
                            (selectedPhotoIndex - 1 + FARM_GALLERY.length) % FARM_GALLERY.length
                          )
                        }
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#DCE5DD] bg-white text-xs font-medium text-[#16422C] hover:bg-[#EEF3EE] transition-colors"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Précédente</span>
                      </button>

                      <span className="text-xs text-[#486253] tabular-nums">
                        {selectedPhotoIndex + 1} / {FARM_GALLERY.length}
                      </span>

                      <button
                        type="button"
                        onClick={() =>
                          setSelectedPhotoIndex((selectedPhotoIndex + 1) % FARM_GALLERY.length)
                        }
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#DCE5DD] bg-white text-xs font-medium text-[#16422C] hover:bg-[#EEF3EE] transition-colors"
                      >
                        <span>Suivante</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-6 gap-4">
            {FARM_GALLERY.map((photo, index) => {
              const isSelected = selectedPhotoIndex === index;
              return (
                <motion.div
                  key={photo.id}
                  initial={{ opacity: 0, scale: 0.96, y: 16 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.5, delay: index * 0.06, ease: EASE_OUT_EXPO }}
                  whileHover={{ y: -3, transition: { duration: 0.18, ease: EASE_OUT_EXPO } }}
                  className={`group relative w-full aspect-[4/3] rounded-xl overflow-hidden border will-change-transform ${
                    isSelected
                      ? 'border-[#16422C] ring-2 ring-[#16422C]/25 bg-[#EEF3EE]'
                      : 'border-[#DCE5DD] bg-[#EEF3EE]'
                  } ${index < 2 ? 'md:col-span-3 md:aspect-[16/10]' : 'md:col-span-2'}`}
                >
                  <button
                    type="button"
                    onClick={() => handleSelectGalleryPhoto(index)}
                    aria-label={photo.title}
                    className="block w-full h-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16422C]"
                  >
                    <FarmImage
                      src={photo.src}
                      alt={photo.alt}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/80 via-black/40 to-transparent text-white">
                      <p className="text-xs text-white/80">{photo.category}</p>
                      <p className="text-sm font-medium truncate">{photo.title}</p>
                    </div>
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
