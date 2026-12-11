import React from 'react';
import { FARM_PRODUCTS } from '../data/farmData';
import { PageRoute } from '../types/farm';
import { ProductCatalogSection } from '../components/ProductCatalogSection';

interface ElevagePageProps {
  onNavigate: (route: PageRoute, options?: { photoIndex?: number }) => void;
}

export function ElevagePage({ onNavigate }: ElevagePageProps) {
  const livestockProducts = FARM_PRODUCTS.filter((p) => p.department === 'elevage');

  return (
    <ProductCatalogSection
      title="Notre Élevage"
      subtitle="Poules, poulets fermiers, pintades, porcs Large White, Landrace et Duroc, ainsi que des chèvres élevés avec soin, alimentation adaptée et suivi vétérinaire strict."
      bannerImage="/src/assets/poultry.jpg"
      bannerAlt="Poules, pintades, porcs et chèvres élevés chez Opp’s Farm au Togo"
      products={livestockProducts}
      onSelectProduct={(productId, photoIndex) =>
        onNavigate(`/produit/${productId}`, { photoIndex })
      }
    />
  );
}
