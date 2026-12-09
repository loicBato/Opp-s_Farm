/* import React from 'react';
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
      subtitle="Poulets fermiers, œufs frais du jour, pintades, caprins et lapins élevés avec soin, alimentation à base de céréales de l’exploitation et suivi vétérinaire strict."
      bannerImage="/assets/aistudio/opps-farm-elevage.jpg"
      bannerAlt="Poules fermières, pintades et chèvres en plein air chez Opp’s Farm au Togo"
      products={livestockProducts}
      onSelectProduct={(productId, photoIndex) =>
        onNavigate(`/produit/${productId}`, { photoIndex })
      }
    />
  );
}
*/
