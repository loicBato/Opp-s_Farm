import React from 'react';
import { FARM_PRODUCTS } from '../data/farmData';
import { PageRoute } from '../types/farm';
import { FarmImage } from '../components/BotanicalVisuals';
import { ProductCatalogSection } from '../components/ProductCatalogSection';

interface CulturesPageProps {
  onNavigate: (route: PageRoute, options?: { photoIndex?: number }) => void;
}

export function CulturesPage({ onNavigate }: CulturesPageProps) {
  const cultureProducts = FARM_PRODUCTS.filter((p) => p.department === 'cultures');
  const flagshipFamilies = [
    {
      name: 'Papayes',
      category: 'Papayes',
      varieties: 'Maradona · Solo · Vega · Red Royal',
      description: 'Plusieurs variétés de papayes cultivées sur nos parcelles.',
    },
    {
      name: 'Bananes',
      category: 'Bananes',
      varieties: 'Bananes douces · Bananes plantains',
      description: 'Des bananes douces et plantains récoltées selon leur maturité.',
    },
  ].map((family) => ({
    ...family,
    representative: cultureProducts.find((product) => product.category === family.category),
  }));

  return (
    <div>
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 pt-6 md:pt-8">
        <div className="flex flex-wrap items-center justify-center gap-2 rounded-xl border border-[#BFD3C4] bg-[#EEF3EE] px-4 py-3 text-sm font-semibold text-[#16422C]">
          <span>Nos produits sont</span>
          {['Naturel', 'Frais', 'Local'].map((quality) => (
            <span
              key={quality}
              className="rounded-md bg-[#286E4B] px-3 py-1.5 text-white shadow-sm"
            >
              {quality}
            </span>
          ))}
        </div>
      </div>
      <section className="mx-auto max-w-[1200px] px-4 sm:px-6 pt-10" aria-labelledby="flagship-crops-title">
        <div className="mb-5">
          <p className="text-sm font-medium text-[#286E4B]">Nos cultures phares</p>
          <h2 id="flagship-crops-title" className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#14231B]">
            Deux familles, plusieurs variétés
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {flagshipFamilies.map((family) => family.representative && (
            <article key={family.category} className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] lg:h-[320px] overflow-hidden rounded-lg border border-[#DCE5DD] bg-white">
              <div className="aspect-[16/9] lg:aspect-auto min-h-[160px] lg:min-h-0 overflow-hidden bg-[#EEF3EE]">
                <FarmImage
                  src={family.representative.featuredImage}
                  alt={`${family.name} cultivées chez Opp’s Farm`}
                  className="h-full w-full object-cover scale-105"
                />
              </div>
              <div className="flex flex-col justify-center gap-3 p-5 sm:p-6">
                <h3 className="font-display text-xl font-semibold text-[#14231B]">{family.name}</h3>
                <p className="text-sm leading-relaxed text-[#3B5245]">{family.description}</p>
                <p className="text-sm font-medium text-[#16422C]">{family.varieties}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <ProductCatalogSection
      title="Nos Cultures"
      subtitle="Papayes et bananes cultivées naturellement, ainsi que des cultures maraîchères locales, récoltées à maturité sur nos parcelles avec du compost maison."
      bannerImage="/assets/aistudio/WhatsApp_Image_2026-12-09_at_09.13.27__1__75b30ded.jpeg"
      bannerAlt="Parcelle de bananiers irriguée par goutte-à-goutte chez Opp’s Farm"
      products={cultureProducts}
      onSelectProduct={(productId, photoIndex) =>
        onNavigate(`/produit/${productId}`, { photoIndex })
      }
      />
    </div>
  );
}
