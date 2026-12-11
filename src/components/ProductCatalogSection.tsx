import React, { useMemo, useState } from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { FarmProduct } from '../types/farm';
import { buildProductInquiryMessage, buildWhatsAppUrl } from '../data/farmData';
import { FarmImage, ProductIllustration } from './BotanicalVisuals';

interface ProductCatalogSectionProps {
  title: string;
  subtitle: string;
  bannerImage: string;
  bannerAlt: string;
  products: FarmProduct[];
  spotlightProduct?: FarmProduct;
  onSelectProduct: (productId: string, photoIndex?: number) => void;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function ProductCatalogSection({
  title,
  subtitle,
  bannerImage,
  bannerAlt,
  products,
  spotlightProduct,
  onSelectProduct,
}: ProductCatalogSectionProps) {
  const categories = useMemo(() => {
    const unique = Array.from(new Set(products.map((p) => p.category)));
    return ['Toutes', ...unique];
  }, [products]);

  const [selectedCategory, setSelectedCategory] = useState<string>('Toutes');

  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'Toutes') return products;
    return products.filter((p) => p.category === selectedCategory);
  }, [products, selectedCategory]);

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 md:py-16 space-y-12">
      {/* Header Split with Real Farm Photo */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
          className="lg:col-span-7 flex flex-col justify-center space-y-4"
        >
          <p className="text-sm font-medium text-[#286E4B]">Catalogue Opp’s Farm</p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#14231B] text-balance">
            {title}
          </h1>
          <p className="text-base text-[#3B5245] leading-relaxed max-w-2xl">{subtitle}</p>
          <div className="pt-2 flex flex-wrap items-center gap-3">
            <motion.a
              href={buildWhatsAppUrl(
                `Bonjour Opp's Farm, je souhaite recevoir votre liste de disponibilités pour : ${title}.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2, scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#B85D19] text-white text-sm font-medium text-center hover:bg-[#9A4B11] transition-colors sm:whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Catalogue du jour sur WhatsApp</span>
            </motion.a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1, ease: EASE_OUT_EXPO }}
          className="lg:col-span-5 aspect-[4/3] lg:aspect-auto rounded-2xl overflow-hidden border border-[#DCE5DD] bg-[#EEF3EE] min-h-[220px]"
        >
          <FarmImage
            src={bannerImage}
            alt={bannerAlt}
            priority
            className="w-full h-full object-cover"
          />
        </motion.div>
      </section>

      {/* Flagship Product Spotlight (e.g., Papayes) */}
      {spotlightProduct && (
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
          aria-label={`Produit mis en avant : ${spotlightProduct.name}`}
          className="grid grid-cols-1 lg:grid-cols-12 rounded-2xl bg-[#EEF3EE] border border-[#BFD3C4] overflow-hidden"
        >
          <div className="lg:col-span-5 relative w-full aspect-[4/3] lg:aspect-auto bg-white border-b lg:border-b-0 lg:border-r border-[#DCE5DD] overflow-hidden">
            <button
              type="button"
              onClick={() => onSelectProduct(spotlightProduct.id, 0)}
              aria-label={`Voir la fiche de ${spotlightProduct.name}`}
              className="group block w-full h-full text-left"
            >
              {spotlightProduct.photoUrl ? (
                <FarmImage
                  src={spotlightProduct.photoUrl}
                  alt={spotlightProduct.name}
                  priority
                  className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                />
              ) : (
                <ProductIllustration kind={spotlightProduct.illustration} className="w-full h-full" />
              )}
            </button>
          </div>

          <div className="lg:col-span-7 p-5 sm:p-8 flex flex-col justify-center space-y-4">
            <p className="text-xs font-semibold text-[#B85D19]">
              Culture mise en avant · {spotlightProduct.category}
            </p>
            <div className="flex flex-wrap gap-2" aria-label="Qualités du produit">
              {['Bio', 'Frais', 'Local'].map((quality) => (
                <span
                  key={quality}
                  className="rounded-full border border-[#BFD3C4] bg-white px-3 py-1 text-xs font-semibold text-[#286E4B]"
                >
                  {quality}
                </span>
              ))}
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#14231B]">
              {spotlightProduct.name}
            </h2>
            <p className="text-sm sm:text-base text-[#2A4234] leading-relaxed">
              {spotlightProduct.fullDescription}
            </p>

            {/* Real mini thumbnail gallery for spotlight product */}
            {spotlightProduct.galleryImages && spotlightProduct.galleryImages.length > 1 && (
              <div className="grid grid-cols-4 gap-2 pt-1 max-w-md">
                {spotlightProduct.galleryImages.slice(1, 5).map((imgUrl, idx) => (
                  <div
                    key={imgUrl}
                    className="aspect-square rounded-lg overflow-hidden border border-[#C6D4C8] hover:border-[#16422C] transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => onSelectProduct(spotlightProduct.id, idx + 1)}
                      className="block w-full h-full"
                    >
                      <FarmImage
                        src={imgUrl}
                        alt={`${spotlightProduct.name} photo ${idx + 2}`}
                        className="w-full h-full object-cover object-center"
                      />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#486253]">
              <span>{spotlightProduct.packaging}</span>
              <span aria-hidden="true">·</span>
              <span>{spotlightProduct.availability}</span>
            </div>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
              <motion.a
                href={buildWhatsAppUrl(
                  buildProductInquiryMessage(spotlightProduct)
                )}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -1, scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                className="min-h-[42px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#B85D19] text-white text-sm font-medium text-center hover:bg-[#9A4B11] transition-colors sm:whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Commander sur WhatsApp</span>
              </motion.a>
              <motion.button
                type="button"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onSelectProduct(spotlightProduct.id, 0)}
                className="group min-h-[42px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg border border-[#BFD3C4] bg-white text-sm font-medium text-[#16422C] hover:bg-[#FAFBF9] transition-colors sm:whitespace-nowrap"
              >
                <span>Voir la présentation complète</span>
                <ArrowRight
                  className="w-4 h-4 shrink-0 transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </motion.button>
            </div>
          </div>
        </motion.section>
      )}

      {/* Interactive Category Filter */}
      <section aria-label="Filtrer les produits par catégorie" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#DCE5DD] pb-4">
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#EEF3EE] rounded-lg max-w-full">
            {categories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`relative px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16422C] ${
                    active ? 'text-[#16422C]' : 'text-[#3B5245] hover:text-[#14231B]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId={`catalog-tab-${title}`}
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 bg-white rounded-md shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
          <p className="text-sm text-[#486253] tabular-nums">
            {filteredProducts.length} produit{filteredProducts.length > 1 ? 's' : ''} affiché
            {filteredProducts.length > 1 ? 's' : ''}
          </p>
        </div>

        {/* Product Grid with clean category transition */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
          >
            {filteredProducts.map((product, idx) => {
              const whatsappHref = buildWhatsAppUrl(
                buildProductInquiryMessage(product)
              );
              return (
                <motion.article
                  key={product.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.4,
                    delay: Math.min(idx * 0.05, 0.25),
                    ease: EASE_OUT_EXPO,
                  }}
                  whileHover={{ y: -5, transition: { duration: 0.18, ease: EASE_OUT_EXPO } }}
                  className="group flex flex-col rounded-xl bg-white border border-[#DCE5DD] overflow-hidden will-change-transform"
                >
                  <div className="relative w-full aspect-[4/3] bg-[#EEF3EE] border-b border-[#DCE5DD] overflow-hidden">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product.id, 0)}
                      aria-label={`Voir la présentation de ${product.name}`}
                      className="block w-full h-full text-left"
                    >
                      {product.photoUrl ? (
                        <FarmImage
                          src={product.photoUrl}
                          alt={product.name}
                          className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                        />
                      ) : (
                        <div className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-105">
                          <ProductIllustration kind={product.illustration} className="w-full h-full" />
                        </div>
                      )}
                    </button>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between space-y-5">
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2 text-xs text-[#486253]">
                        <span className="shrink-0">{product.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="truncate">{product.packaging}</span>
                      </div>
                      {product.department === 'cultures' && (
                        <div className="flex flex-wrap gap-1.5" aria-label="Qualités du produit">
                          {['Bio', 'Frais', 'Local'].map((quality) => (
                            <span
                              key={quality}
                              className="rounded-md border border-[#286E4B] bg-[#EEF3EE] px-3 py-1.5 text-xs font-bold text-[#16422C]"
                            >
                              {quality}
                            </span>
                          ))}
                        </div>
                      )}
                      <h2 className="font-display text-lg font-semibold text-[#14231B] leading-snug">
                        <button
                          type="button"
                          onClick={() => onSelectProduct(product.id, 0)}
                          className="text-left hover:text-[#16422C] transition-colors"
                        >
                          {product.name}
                        </button>
                      </h2>
                      <p className="text-sm text-[#3B5245] leading-relaxed">
                        {product.shortDescription}
                      </p>
                    </div>

                    <div className="space-y-3 pt-3 border-t border-[#EDF2EE]">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-xs text-[#486253]">Tarif indicatif</span>
                        <span className="text-sm font-semibold text-[#16422C] tabular-nums">
                          {product.priceLabel}
                        </span>
                      </div>

                      <div className="flex flex-col gap-2">
                        <motion.a
                          href={whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.015 }}
                          whileTap={{ scale: 0.98 }}
                          className="min-h-[42px] w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#B85D19] text-white text-sm font-medium text-center hover:bg-[#9A4B11] transition-colors"
                        >
                          <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>Commander / Demander un prix</span>
                        </motion.a>

                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.98 }}
                          onClick={() => onSelectProduct(product.id, 0)}
                          className="min-h-[40px] w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg border border-[#DCE5DD] text-sm font-medium text-[#16422C] hover:bg-[#EEF3EE] transition-colors"
                        >
                          <span>Voir la fiche complète</span>
                          <ArrowRight
                            className="w-4 h-4 shrink-0 transition-transform duration-150 group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </motion.button>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </section>
    </div>
  );
}
