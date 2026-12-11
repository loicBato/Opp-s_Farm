import React from 'react';
import { FARM_PRODUCTS } from '../data/farmData';
import { PageRoute } from '../types/farm';
import { ProductCatalogSection } from '../components/ProductCatalogSection';

interface CulturesPageProps {
  onNavigate: (route: PageRoute, options?: { photoIndex?: number }) => void;
}

export function CulturesPage({ onNavigate }: CulturesPageProps) {
  const cultureProducts = FARM_PRODUCTS.filter((p) => p.department === 'cultures');
  const spotlightProduct = cultureProducts.find((p) => p.id === 'cult-papayes');

  return (
    <div>
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 pt-6 md:pt-8">
        <div className="flex flex-wrap items-center justify-center gap-2 rounded-xl border border-[#BFD3C4] bg-[#EEF3EE] px-4 py-3 text-sm font-semibold text-[#16422C]">
          <span>Nos produits sont</span>
          {['Bio', 'Frais', 'Local'].map((quality) => (
            <span
              key={quality}
              className="rounded-md bg-[#286E4B] px-3 py-1.5 text-white shadow-sm"
            >
              {quality}
            </span>
          ))}
        </div>
      </div>
      <ProductCatalogSection
      title="Nos Cultures"
      subtitle="Fruits et cultures bio, frais et locaux : papayes Maradona, Solo, Vega et Red Royal, bananes, oignons, betteraves, poivrons et ciboulettes cultivés sur nos parcelles avec compost maison et récolte à maturité."
      bannerImage="/assets/aistudio/WhatsApp_Image_2026-12-09_at_09.13.27__1__75b30ded.jpeg"
      bannerAlt="Parcelle de bananiers irriguée par goutte-à-goutte chez Opp’s Farm"
      products={cultureProducts}
      spotlightProduct={spotlightProduct}
      onSelectProduct={(productId, photoIndex) =>
        onNavigate(`/produit/${productId}`, { photoIndex })
      }
      />
    </div>
  );
}
