import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  MapPin,
  MessageCircle,
  Package,
  Sprout,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { FARM_INFO, FARM_PRODUCTS, buildWhatsAppUrl } from '../data/farmData';
import { FarmProduct, PageRoute } from '../types/farm';
import { FarmImage, ProductIllustration } from '../components/BotanicalVisuals';

interface ProductDetailPageProps {
  product: FarmProduct;
  initialPhotoIndex?: number;
  onNavigate: (route: PageRoute, options?: { photoIndex?: number }) => void;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function ProductDetailPage({
  product,
  initialPhotoIndex = 0,
  onNavigate,
}: ProductDetailPageProps) {
  const isCultures = product.department === 'cultures';
  const backRoute: PageRoute = isCultures ? '/cultures' : '/elevage';
  const backLabel = isCultures ? 'Retour aux cultures' : 'Retour à l’élevage';
  const departmentLabel = isCultures ? 'Cultures' : 'Élevage';

  const mediaSlides = useMemo(() => {
    if (product.galleryImages && product.galleryImages.length > 0) {
      return product.galleryImages.map((src, idx) => ({
        type: 'photo' as const,
        src,
        label: `${product.name} — Vue ${idx + 1}`,
      }));
    }
    if (product.photoUrl) {
      return [
        {
          type: 'photo' as const,
          src: product.photoUrl,
          label: product.name,
        },
      ];
    }
    return [
      {
        type: 'illustration' as const,
        src: '',
        label: `${product.name} — Illustration`,
      },
      {
        type: 'photo' as const,
        src: product.featuredImage,
        label: `${product.name} — Sur l’exploitation`,
      },
    ];
  }, [product]);

  const [activeIndex, setActiveIndex] = useState(() =>
    initialPhotoIndex >= 0 && initialPhotoIndex < mediaSlides.length ? initialPhotoIndex : 0
  );

  useEffect(() => {
    setActiveIndex(
      initialPhotoIndex >= 0 && initialPhotoIndex < mediaSlides.length ? initialPhotoIndex : 0
    );
  }, [product.id, initialPhotoIndex, mediaSlides.length]);

  const relatedProducts = useMemo(
    () =>
      FARM_PRODUCTS.filter(
        (item) => item.department === product.department && item.id !== product.id
      ).slice(0, 3),
    [product]
  );

  const currentSlide = mediaSlides[activeIndex] || mediaSlides[0];
  const whatsappHref = buildWhatsAppUrl(
    `Bonjour Opp's Farm, je souhaite commander ou demander un devis pour : ${product.name} (${product.packaging}).`
  );

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 md:py-14 space-y-16">
      {/* Top Breadcrumb & Back Navigation */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
        className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DCE5DD] pb-5"
      >
        <motion.button
          type="button"
          onClick={() => onNavigate(backRoute)}
          whileHover={{ x: -3 }}
          whileTap={{ scale: 0.98 }}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#16422C] hover:text-[#1E563A] transition-colors"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{backLabel}</span>
        </motion.button>

        <nav aria-label="Fil d’Ariane" className="flex flex-wrap items-center gap-2 text-xs text-[#486253]">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="hover:text-[#16422C] transition-colors"
          >
            Accueil
          </button>
          <span aria-hidden="true">/</span>
          <button
            type="button"
            onClick={() => onNavigate(backRoute)}
            className="hover:text-[#16422C] transition-colors"
          >
            {departmentLabel}
          </button>
          <span aria-hidden="true">/</span>
          <span className="font-medium text-[#14231B] truncate max-w-[220px] sm:max-w-none">
            {product.name}
          </span>
        </nav>
      </motion.div>

      {/* Main Dedicated Product Presentation Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left: Interactive Visual Stage */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
          className="lg:col-span-6 space-y-4"
        >
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#DCE5DD] bg-[#EEF3EE]">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${product.id}-${activeIndex}`}
                initial={{ opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.99 }}
                transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
                className="w-full h-full"
              >
                {currentSlide.type === 'illustration' ? (
                  <ProductIllustration kind={product.illustration} className="w-full h-full" />
                ) : (
                  <FarmImage
                    src={currentSlide.src}
                    alt={currentSlide.label}
                    priority
                    className="w-full h-full object-cover"
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {mediaSlides.length > 1 && (
            <div className="grid grid-cols-4 sm:grid-cols-5 gap-2.5">
              {mediaSlides.map((slide, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <motion.button
                    key={`${slide.type}-${slide.src}-${idx}`}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    aria-label={slide.label}
                    className={`relative aspect-square rounded-xl overflow-hidden border-2 transition-colors ${
                      isSelected
                        ? 'border-[#16422C] ring-2 ring-[#16422C]/20'
                        : 'border-[#DCE5DD] opacity-80 hover:opacity-100'
                    }`}
                  >
                    {slide.type === 'illustration' ? (
                      <ProductIllustration kind={product.illustration} className="w-full h-full" />
                    ) : (
                      <FarmImage
                        src={slide.src}
                        alt={slide.label}
                        className="w-full h-full object-cover"
                      />
                    )}
                  </motion.button>
                );
              })}
            </div>
          )}
        </motion.div>

        {/* Right: Editorial Details & Conversion */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: EASE_OUT_EXPO }}
          className="lg:col-span-6 space-y-6"
        >
          <div className="space-y-3">
            <p className="text-sm font-medium text-[#286E4B]">
              {departmentLabel} · {product.category}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#14231B] text-balance">
              {product.name}
            </h1>
            <p className="text-xl font-semibold text-[#16422C] tabular-nums">
              {product.priceLabel}
            </p>
          </div>

          <div className="space-y-4 text-base text-[#3B5245] leading-relaxed">
            <p>{product.fullDescription}</p>
          </div>

          {/* Structured Product Specs */}
          <div className="rounded-2xl bg-[#EEF3EE]/70 border border-[#DCE5DD] p-5 sm:p-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-xs font-medium text-[#486253]">
                  <Package className="w-3.5 h-3.5 text-[#16422C]" aria-hidden="true" />
                  <span>Conditionnement</span>
                </div>
                <p className="text-sm font-medium text-[#14231B]">{product.packaging}</p>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-xs font-medium text-[#486253]">
                  <CheckCircle className="w-3.5 h-3.5 text-[#16422C]" aria-hidden="true" />
                  <span>Disponibilité</span>
                </div>
                <p className="text-sm font-medium text-[#14231B]">{product.availability}</p>
              </div>
            </div>

            <div className="pt-3 border-t border-[#DCE5DD] space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-medium text-[#486253]">
                <Sprout className="w-3.5 h-3.5 text-[#16422C]" aria-hidden="true" />
                <span>Pratique agricole sur l’exploitation</span>
              </div>
              <p className="text-sm font-medium text-[#14231B]">{product.practice}</p>
            </div>

            <div className="pt-3 border-t border-[#DCE5DD] flex items-center gap-2 text-xs text-[#486253]">
              <MapPin className="w-3.5 h-3.5 text-[#286E4B] shrink-0" aria-hidden="true" />
              <span>Production directe : {FARM_INFO.address}</span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <motion.a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2, scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              className="min-h-[48px] flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#B85D19] text-white text-sm font-semibold text-center hover:bg-[#9A4B11] transition-colors sm:whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Commander sur WhatsApp</span>
            </motion.a>

            <motion.button
              type="button"
              onClick={() => onNavigate('/contact')}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-[#C6D4C8] bg-white text-sm font-medium text-[#16422C] hover:bg-[#EEF3EE] transition-colors sm:whitespace-nowrap"
            >
              <span>Contacter la ferme</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </motion.button>
          </div>
        </motion.div>
      </section>

      {/* Related Products from the Same Department */}
      {relatedProducts.length > 0 && (
        <section className="border-t border-[#DCE5DD] pt-12 space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-4"
          >
            <div className="space-y-1.5">
              <p className="text-sm font-medium text-[#286E4B]">Découvrir aussi</p>
              <h2 className="font-display text-2xl font-semibold text-[#14231B]">
                Autres productions en {departmentLabel}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate(backRoute)}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#16422C] hover:underline self-start sm:self-auto"
            >
              <span>Tout le catalogue {departmentLabel}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedProducts.map((rel, idx) => (
              <motion.article
                key={rel.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: EASE_OUT_EXPO }}
                whileHover={{ y: -5, transition: { duration: 0.18 } }}
                className="group flex flex-col rounded-xl bg-white border border-[#DCE5DD] overflow-hidden cursor-pointer"
                onClick={() => onNavigate(`/produit/${rel.id}`)}
              >
                <div className="aspect-[4/3] bg-[#EEF3EE] border-b border-[#DCE5DD] overflow-hidden">
                  {rel.photoUrl ? (
                    <FarmImage
                      src={rel.photoUrl}
                      alt={rel.name}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-105">
                      <ProductIllustration kind={rel.illustration} className="w-full h-full" />
                    </div>
                  )}
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-1">
                    <p className="text-xs text-[#486253]">{rel.category}</p>
                    <h3 className="font-display text-base font-semibold text-[#14231B] group-hover:text-[#16422C] transition-colors">
                      {rel.name}
                    </h3>
                    <p className="text-sm font-semibold text-[#16422C] tabular-nums">
                      {rel.priceLabel}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#16422C]">
                    <span>Voir la fiche complète</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </motion.article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
