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
    <ProductCatalogSection
      title="Nos Cultures"
      subtitle="Papayes en production phare, bananes douces, bananes plantains, oignons, betteraves, poivrons et ciboulettes cultivés sur nos parcelles avec compost maison et récolte à maturité."
      bannerImage="/assets/aistudio/WhatsApp_Image_2026-12-09_at_09.13.27__1__75b30ded.jpeg"
      bannerAlt="Parcelle de bananiers irriguée par goutte-à-goutte chez Opp’s Farm"
      products={cultureProducts}
      spotlightProduct={spotlightProduct}
      onSelectProduct={(productId, photoIndex) =>
        onNavigate(`/produit/${productId}`, { photoIndex })
      }
    />
  );
}
