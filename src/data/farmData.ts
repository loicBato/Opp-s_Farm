import poulePoulet1 from '../assets/poultry.jpg';
import pintade1 from '../assets/elevage/pintades/1.jpg';
import porcLargeWhite1 from '../assets/elevage/porcs/large-white/1.jpg';
import porcLandrace1 from '../assets/elevage/porcs/landrace/1.jpg';
import porcDuroc1 from '../assets/elevage/porcs/duroc/1.jpg';
import chevre1 from '../assets/elevage/chevres/1.jpg';
import compostFumier1 from '../assets/elevage/compost/1.jpg';

import {
  FarmProduct,
  GalleryPhoto,
  InternshipTrack,
  PageRoute,
  StaticPageRoute,
  TestimonialItem,
} from '../types/farm';

const maradonaPhotos = [
  '/assets/fruits/papayes/maradona/WhatsApp%20Image%202026-12-10%20at%2012.53.37.jpeg',
  '/assets/fruits/papayes/maradona/WhatsApp%20Image%202026-12-10%20at%2012.53.37%20(1).jpeg',
  '/assets/fruits/papayes/maradona/WhatsApp%20Image%202026-12-10%20at%2012.53.37%20(2).jpeg',
];
const soloPhotos = [
  '/assets/fruits/papayes/solo/WhatsApp%20Image%202026-12-10%20at%2012.56.37.jpeg',
  '/assets/fruits/papayes/solo/WhatsApp%20Image%202026-12-10%20at%2012.56.38.jpeg',
];
const vegaPhotos = [
  '/assets/fruits/papayes/vega/WhatsApp%20Image%202026-12-10%20at%2012.54.42.jpeg',
  '/assets/fruits/papayes/vega/WhatsApp%20Image%202026-12-10%20at%2012.54.42%20(1).jpeg',
];
const redRoyalPhotos = [
  '/assets/fruits/papayes/red-royal/WhatsApp%20Image%202026-12-10%20at%2012.55.48.jpeg',
];

export const FARM_INFO = {
  name: "Opp's Farm",
  slogan: 'Ferme d’opportunités / Opportunities Farm',
  tagline:
    'Ferme d’opportunités au Togo : produits agricoles naturels et frais, sur commande en gros et en détail, élevage responsable et accueil de stagiaires.',
  phoneDisplay: '+22896701572',
  phoneHref: 'tel:+22896701572',
  whatsappNumber: '22896701572',
  email: 'infooppsfarm@gmail.com',
  address: 'Vers Agbélouvé, Région Maritime, Togo',
  cityRegion: 'Région Maritime · Togo',
  gpsCoordinates: '6°25\'38" N · 1°13\'12" E',
  hours: [
    { days: 'Lundi – Vendredi', time: '07h30 – 18h00' },
    { days: 'Samedi', time: '08h00 – 14h00' },
    { days: 'Dimanche', time: 'Fermé (visites sur rendez-vous)' },
  ],
  socials: {
    tiktok: 'https://www.tiktok.com/@opp_farm',
    tiktokHandle: '@opp_farm',
  },
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${FARM_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildProductInquiryMessage(
  product: Pick<FarmProduct, 'name' | 'packaging'>
): string {
  return [
    "Bonjour Opp's Farm,",
    '',
    'Demande : Informations, disponibilité et prix',
    `Article : ${product.name}`,
    `Conditionnement : ${product.packaging}`,
    'Nom : [à compléter]',
    'Téléphone : [à compléter]',
  ].join('\n');
}

export const PAGE_METADATA: Record<StaticPageRoute, { title: string; description: string }> = {
  '/': {
    title: "Opp's Farm Togo",
    description:
      "Ferme agricole au Togo : produits naturels, frais et locaux comme les papayes et bananes, élevage responsable et accueil de stagiaires en agronomie chez Opp's Farm.",
  },
  '/cultures': {
    title: "Opp's Farm Togo",
    description:
      "Fruits et cultures cultivés naturellement, frais et locaux : papayes, bananes, oignons, betteraves, poivrons et ciboulettes chez Opp's Farm au Togo.",
  },
  '/elevage': {
    title: "Opp's Farm Togo",
    description:
      "Poules, poulets fermiers, pintades, porcs Large White, Landrace, Duroc et chèvres élevés en plein air au Togo chez Opp's Farm.",
  },
  '/stages': {
    title: "Opp's Farm Togo",
    description:
      "Postulez pour un stage d'observation, technique ou de fin d'études au sein de la ferme agricole Opp's Farm au Togo.",
  },
  '/candidature-stage': {
    title: "Opp's Farm Togo",
    description:
      "Remplissez le formulaire de candidature pour effectuer un stage agricole chez Opp's Farm au Togo.",
  },
  '/candidature-confirmee': {
    title: "Opp's Farm Togo",
    description:
      "Votre candidature de stage a bien été reçue par Opp's Farm.",
  },
  '/a-propos': {
    title: "Opp's Farm Togo",
    description:
      "L'histoire, les valeurs d'agriculture durable et la vie quotidienne à la ferme Opp's Farm au Togo.",
  },
  '/contact': {
    title: "Opp's Farm Togo",
    description:
      "Contactez Opp's Farm au Togo par WhatsApp, téléphone, e-mail ou formulaire. Retrouvez nos horaires et notre localisation.",
  },
  '/mentions-legales': {
    title: "Opp's Farm",
    description:
      "Informations légales et politique de confidentialité concernant les données collectées via les formulaires d'Opp's Farm.",
  },
};

export const FARM_PRODUCTS: FarmProduct[] = [
  // CULTURES (Papayes et bananes phares, puis cultures maraîchères)
  {
    id: 'cult-papayes',
    department: 'cultures',
    category: 'Papayes',
    name: 'Papayes Maradona',
    shortDescription:
      'Variété de papaye sucrée et charnue, récoltée à maturité pour la consommation directe, les hôtels et la transformation.',
    fullDescription:
      'Nos papayers Maradona sont conduits avec un apport régulier de compost organique et une irrigation maîtrisée. Les fruits offrent une chair ferme et parfumée pour les particuliers, restaurants et revendeurs.',
    priceLabel: 'Prix sur demande',
    packaging: 'Cagettes protégées de 10 kg, 20 kg ou vente à l’unité',
    availability: 'Récolte continue toute l’année — lots pros et particuliers',
    practice: 'Culture conduite au compost de ferme & irrigation goutte-à-goutte',
    illustration: 'papaya',
    featuredImage: maradonaPhotos[0],
    photoUrl: maradonaPhotos[0],
    galleryImages: maradonaPhotos,
    featured: true,
  },
  {
    id: 'cult-papayes-solo',
    department: 'cultures',
    category: 'Papayes',
    name: 'Papayes Solo',
    shortDescription:
      'Variété Solo de petit à moyen calibre, très sucrée et appréciée pour sa chair fine et sa consommation individuelle.',
    fullDescription:
      'Nos papayes Solo sont sélectionnées pour leur taille régulière, leur chair tendre et leur goût sucré. Elles conviennent particulièrement aux ménages, hôtels, jus frais et paniers de fruits.',
    priceLabel: 'Prix sur demande',
    packaging: 'Cagettes de 10 kg ou vente à l’unité',
    availability: 'Disponible selon les récoltes',
    practice: 'Papayers conduits au compost de ferme & irrigation maîtrisée',
    illustration: 'papaya',
    featuredImage: soloPhotos[0],
    photoUrl: soloPhotos[0],
    galleryImages: soloPhotos,
  },
  {
    id: 'cult-papayes-vega',
    department: 'cultures',
    category: 'Papayes',
    name: 'Papayes Vega',
    shortDescription:
      'Variété Vega au fruit généreux, à la chair ferme et au rendement adapté aux commandes régulières.',
    fullDescription:
      'Nos papayes Vega sont récoltées au stade convenable pour une tenue fiable pendant le transport. Leur chair ferme les rend adaptées aux restaurateurs, revendeurs et achats en volume.',
    priceLabel: 'Prix sur demande',
    packaging: 'Cagettes protégées de 10 kg ou 20 kg',
    availability: 'Récolte sur réservation',
    practice: 'Culture au compost organique & irrigation goutte-à-goutte',
    illustration: 'papaya',
    featuredImage: vegaPhotos[0],
    photoUrl: vegaPhotos[0],
    galleryImages: vegaPhotos,
  },
  {
    id: 'cult-papayes-red-royal',
    department: 'cultures',
    category: 'Papayes',
    name: 'Papayes Red Royal',
    shortDescription:
      'Variété Red Royal reconnue pour sa chair rouge-orangé, son parfum fruité et sa qualité de dégustation.',
    fullDescription:
      'Les papayes Red Royal offrent une chair dense aux notes sucrées et une belle couleur à maturité. Triées avec soin, elles conviennent aux particuliers, restaurants, hôtels et marchés premium.',
    priceLabel: 'Prix sur demande',
    packaging: 'Cagettes calibrées de 10 kg ou vente à l’unité',
    availability: 'Disponible selon la maturité des fruits',
    practice: 'Production suivie au compost & irrigation maîtrisée',
    illustration: 'papaya',
    featuredImage: redRoyalPhotos[0],
    photoUrl: redRoyalPhotos[0],
    galleryImages: redRoyalPhotos,
  },
  {
    id: 'cult-bananes-douces',
    department: 'cultures',
    category: 'Bananes',
    name: 'Bananes douces',
    shortDescription:
      'Régimes et mains de bananes douces parfumées, cueillies au bon stade de maturité pour une tenue naturelle.',
    fullDescription:
      'Cultivées sur sols riches en matière organique et paillés naturellement, nos bananes douces allient goût sucré et excellente conservation pour les ménages, pâtisseries et marchés locaux.',
    priceLabel: 'Prix sur demande',
    packaging: 'Régimes entiers ou caisses de 15 kg',
    availability: 'Récolte hebdomadaire sur l’exploitation',
    practice: 'Paillage organique & sans mûrissage chimique',
    illustration: 'sweet-banana',
    featuredImage: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_09.13.27_7386b873.jpeg',
    photoUrl: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_09.13.27_7386b873.jpeg',
    galleryImages: [
      '/assets/aistudio/WhatsApp_Image_2026-12-09_at_09.13.27_7386b873.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-09_at_09.13.26_5eb546b5.jpeg',
    ],
    featured: true,
  },
  {
    id: 'cult-bananes-plantains',
    department: 'cultures',
    category: 'Bananes',
    name: 'Bananes plantains',
    shortDescription:
      'Grands régimes de bananes plantains charnues adaptées à la restauration, à la vente en gros et à la cuisine familiale.',
    fullDescription:
      'Nos parcelles de plantains fournissent des doigts bien remplis, appréciés pour leur rendement à la cuisson (alloco, frites, purées ou farine). Approvisionnement régulier possible pour restaurateurs et revendeurs.',
    priceLabel: 'Prix sur demande',
    packaging: 'Au régime ou en lots de 5 à 20 régimes',
    availability: 'Disponible chaque semaine sur réservation',
    practice: 'Culture en plein champ avec apport de compost mûr',
    illustration: 'plantain',
    featuredImage: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_09.13.27__1__75b30ded.jpeg',
    photoUrl: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_09.13.27__1__75b30ded.jpeg',
    galleryImages: [
      '/assets/aistudio/WhatsApp_Image_2026-12-09_at_09.13.27__1__75b30ded.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-09_at_09.13.26_5eb546b5.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-09_at_09.13.27_7386b873.jpeg',
    ],
    featured: true,
  },
  {
    id: 'cult-oignons',
    department: 'cultures',
    category: 'Légumes & Bulbes',
    name: 'Oignons frais & de conservation',
    shortDescription:
      'Bulbes fermes, riches en saveur et récoltés avec soin sur nos parcelles pour garantir fraîcheur et tenue.',
    fullDescription:
      'Récoltés à pleine maturité sur nos planches maraîchères, nos oignons frais offrent une tunique saine et un calibre homogène adaptés aux cuisines professionnelles comme aux achats familiaux.',
    priceLabel: 'Prix sur demande',
    packaging: 'Bottes fraîches, filets de 5 kg ou sacs de 25 kg',
    availability: 'Disponible en stock continu',
    practice: 'Culture maraîchère soignée & séchage naturel',
    illustration: 'onion',
    featuredImage: '/assets/aistudio/opps-farm-oignons-sacs.jpg',
    photoUrl: '/assets/aistudio/opps-farm-oignons-sacs.jpg',
    galleryImages: [
      '/assets/aistudio/opps-farm-oignons-sacs.jpg',
      '/assets/aistudio/opps-farm-oignons-parcelle.jpg',
    ],
    featured: true,
  },
  {
    id: 'cult-betteraves',
    department: 'cultures',
    category: 'Légumes & Bulbes',
    name: 'Betteraves rouges',
    shortDescription:
      'Betteraves tendres et sucrées cultivées sur planches meubles, idéales pour jus frais, salades et traiteurs.',
    fullDescription:
      'Nos betteraves sont récoltées jeunes ou calibrées selon la demande pour conserver toute leur tendreté et leur richesse en couleur naturelle.',
    priceLabel: 'Prix sur demande',
    packaging: 'Bottes avec fanes ou sacs lavés de 5 kg / 10 kg',
    availability: 'Récolte deux fois par semaine',
    practice: 'Planches surélevées enrichies en fumier composté',
    illustration: 'beetroot',
    featuredImage: '/assets/aistudio/opps-farm-betteraves.jpg',
    photoUrl: '/assets/aistudio/opps-farm-betteraves.jpg',
    galleryImages: [
      '/assets/aistudio/opps-farm-betteraves.jpg',
    ],
  },
  {
    id: 'cult-gboma',
    department: 'cultures',
    category: 'Feuilles & Légumes verts',
    name: 'Gboma (Légume-feuille)',
    shortDescription:
      'Feuilles fraîches, tendres et parfumées cultivées sur nos planches maraîchères pour les sauces et repas familiaux.',
    fullDescription:
      'Le gboma est récolté jeune sur nos parcelles, puis trié et lié en bottes fraîches. Ses feuilles se prêtent aux sauces togolaises, plats mijotés et repas journaliers.',
    priceLabel: 'Prix sur demande',
    packaging: 'Bottes fraîches à l’unité ou par lots de 10',
    availability: 'Récolte selon stock du jour',
    practice: 'Culture maraîchère sous irrigation maîtrisée',
    illustration: 'chives',
    featuredImage: '/assets/aistudio/opps-farm-gboma.jpg',
    photoUrl: '/assets/aistudio/opps-farm-gboma.jpg',
    galleryImages: [
      '/assets/aistudio/opps-farm-gboma.jpg',
    ],
  },
  {
    id: 'cult-poivrons',
    department: 'cultures',
    category: 'Légumes & Bulbes',
    name: 'Poivrons frais',
    shortDescription:
      'Poivrons charnus et croquants récoltés à la main, triés par calibre pour garantir une qualité constante.',
    fullDescription:
      'Sélectionnés pour leur chair épaisse et leur fraîcheur, nos poivrons sont cueillis le matin même afin de limiter les pertes chez les restaurateurs et revendeurs.',
    priceLabel: 'Prix sur demande',
    packaging: 'Paniers de 3 kg ou cagettes de 10 kg',
    availability: 'En stock — retrait ferme ou livraison',
    practice: 'Culture suivie sans résidus chimiques',
    illustration: 'peppers',
    featuredImage: '/assets/aistudio/opps-farm-poivrons.jpg',
    photoUrl: '/assets/aistudio/opps-farm-poivrons.jpg',
    galleryImages: [
      '/assets/aistudio/opps-farm-poivrons.jpg',
    ],
  },
  {
    id: 'cult-ciboulettes',
    department: 'cultures',
    category: 'Aromates',
    name: 'Ciboulettes fraîches',
    shortDescription:
      'Tiges fines et très parfumées coupées au lever du jour pour relever vos plats, sauces et préparations.',
    fullDescription:
      'Cultivées en bordure de parcelles maraîchères et arrosées à l’eau claire, nos ciboulettes sont liées en bottes fraîches juste avant l’enlèvement.',
    priceLabel: 'Prix sur demande',
    packaging: 'Bottes fraîches à l’unité ou par lots de 10',
    availability: 'Coupe quotidienne du lundi au samedi',
    practice: 'Amendement organique 100 % naturel',
    illustration: 'chives',
    featuredImage: '/assets/aistudio/opps-farm-ciboulettes.jpg',
    photoUrl: '/assets/aistudio/opps-farm-ciboulettes.jpg',
    galleryImages: [
      '/assets/aistudio/opps-farm-ciboulettes.jpg',
    ],
  },

  // ÉLEVAGE
  {
    id: 'elev-poulet',
    department: 'elevage',
    category: 'Volaille',
    name: 'Poules & poulets fermiers élevés au sol & parcours',
    shortDescription:
      'Volailles élevées avec alimentation équilibrée à base de céréales de la ferme et accès au parcours herbeux.',
    fullDescription:
      'Nos poulets bénéficient d’un élevage respectueux du bien-être animal : densité maîtrisée, litière sèche renouvelée, suivi vétérinaire régulier et alimentation sans activateurs de croissance.',
    priceLabel: 'Prix sur demande',
    packaging: 'Vif sur pied ou prêt à cuire sous vide (1,6 – 2,2 kg)',
    availability: 'Disponible chaque semaine sur réservation',
    practice: 'Parcours extérieur & rations à base de maïs ferme',
    illustration: 'chicken',
    featuredImage: poulePoulet1,
    photoUrl: poulePoulet1,
    galleryImages: [
      poulePoulet1,
    ],
    featured: true,
  },
  {
    id: 'elev-pintades',
    department: 'elevage',
    category: 'Volaille',
    name: 'Pintades fermières élevées au parcours',
    shortDescription:
      'Pintades élevées en semi-liberté avec accès au parcours, ombre naturelle et alimentation locale.',
    fullDescription:
      'Nos pintades sont conduites dans des conditions soignées, avec des abris ventilés, une alimentation adaptée à base de céréales locales et un suivi sanitaire régulier.',
    priceLabel: 'Prix sur demande',
    packaging: 'Vif sur pied ou préparation sur commande',
    availability: 'Disponible sur réservation',
    practice: 'Élevage en semi-liberté & suivi vétérinaire',
    illustration: 'guinea-fowl',
    featuredImage: pintade1,
    photoUrl: pintade1,
    galleryImages: [pintade1],
  },
  {
    id: 'elev-large-white',
    department: 'elevage',
    category: 'Porcs',
    name: 'Porcs Large White',
    shortDescription:
      'Porcs rustiques à forte croissance, adaptés à une production locale régulière de viande.',
    fullDescription:
      'Élevés dans des porcheries ventilées avec une alimentation équilibrée à base de céréales locales. Suivi sanitaire, hygiène des locaux et bien-être animal assurés tout au long de l’élevage.',
    priceLabel: 'Prix sur demande',
    packaging: 'Vif sur pied ou préparation sur commande',
    availability: 'Disponible sur réservation',
    practice: 'Alimentation locale & suivi vétérinaire',
    illustration: 'pig',
    featuredImage: porcLargeWhite1,
    photoUrl: porcLargeWhite1,
    galleryImages: [porcLargeWhite1],
  },
  {
    id: 'elev-landrace',
    department: 'elevage',
    category: 'Porcs',
    name: 'Porcs Landrace',
    shortDescription:
      'Porcs Landrace appréciés pour leur développement corporel et leur aptitude à la reproduction.',
    fullDescription:
      'Nos porcs Landrace bénéficient d’abris propres, d’une ration adaptée et d’un suivi zootechnique régulier pour fournir des sujets vigoureux aux particuliers et éleveurs.',
    priceLabel: 'Prix sur demande',
    packaging: 'Reproducteurs ou sujets de chair sur commande',
    availability: 'Sur réservation',
    practice: 'Porcherie ventilée & ration équilibrée',
    illustration: 'pig',
    featuredImage: porcLandrace1,
    photoUrl: porcLandrace1,
    galleryImages: [porcLandrace1],
  },
  {
    id: 'elev-duroc',
    department: 'elevage',
    category: 'Porcs',
    name: 'Porcs Duroc',
    shortDescription:
      'Porcs Duroc robustes recherchés pour la qualité, la tendreté et la saveur de leur viande.',
    fullDescription:
      'Élevage soigné avec parcours, abris ombragés, eau disponible en permanence et alimentation à base de céréales locales complétée selon les besoins.',
    priceLabel: 'Prix sur demande',
    packaging: 'Vif sur pied ou préparation sur commande',
    availability: 'À réserver selon les lots',
    practice: 'Élevage robuste & alimentation locale',
    illustration: 'pig',
    featuredImage: porcDuroc1,
    photoUrl: porcDuroc1,
    galleryImages: [porcDuroc1],
  },
  {
    id: 'elev-chevres',
    department: 'elevage',
    category: 'Caprins',
    name: 'Chèvres élevées au pâturage',
    shortDescription:
      'Chèvres locales élevées au pâturage avec fourrages frais et suivi vétérinaire.',
    fullDescription:
      'Nos chèvres pâturent sur des parcelles fourragères naturelles et reçoivent une alimentation complémentaire adaptée. Elles sont suivies pour la reproduction, la santé et la qualité des sujets.',
    priceLabel: 'Prix sur demande',
    packaging: 'Chèvres et chevrettes disponibles sur pied',
    availability: 'Toute l’année sur rendez-vous',
    practice: 'Pâturage tournant & fourrages locaux',
    illustration: 'goat',
    featuredImage: chevre1,
    photoUrl: chevre1,
    galleryImages: [chevre1],
  },
  {
    id: 'elev-fumier',
    department: 'elevage',
    category: 'Œufs & Produits',
    name: 'Compost & fumier composté pour cultures',
    shortDescription:
      'Amendement organique issu du recyclage des litières d’élevage et résidus végétaux de la ferme.',
    fullDescription:
      'Composté pendant 12 semaines avec retournement régulier pour éliminer les pathogènes et adventices. Idéal pour maraîchers et pépiniéristes.',
    priceLabel: 'Prix sur demande',
    packaging: 'Sacs de 50 kg ou chargement vrac',
    availability: 'Disponible en continu selon stock maturé',
    practice: 'Économie circulaire culture–élevage',
    illustration: 'goat-milk',
    featuredImage: compostFumier1,
    photoUrl: compostFumier1,
    galleryImages: [compostFumier1],
  },
];

export const INTERNSHIP_TRACKS: InternshipTrack[] = [
  {
    id: 'stage-observation',
    title: 'Stage d’observation & découverte agricole',
    duration: '2 semaines à 1 mois',
    profiles: 'Lycéens agricoles, étudiants en 1re année d’agronomie ou personnes en reconversion',
    conditions:
      'Encadrement quotidien sur l’exploitation, carnet de suivi signé, attestation de stage délivrée en fin de période.',
    missions: [
      'Découverte des pôles de production de la ferme (maraîchage, vivrier, volaille, caprins)',
      'Participation aux gestes quotidiens : semis, arrosage, alimentation animale, récolte',
      'Compréhension de l’organisation du travail et de la vente en circuit court',
    ],
  },
  {
    id: 'stage-technique',
    title: 'Stage technique de production (BTSA / Licence)',
    duration: '2 à 3 mois',
    profiles: 'Étudiants en agronomie, production végétale, zootechnie ou génie rural',
    conditions:
      'Convention de stage requise, accès aux registres techniques de l’exploitation, déjeuner de chantier pris en charge sur site.',
    missions: [
      'Suivi d’une parcelle maraîchère ou d’un lot d’élevage de la mise en place à la récolte/vente',
      'Collecte et analyse d’indicateurs techniques (taux de levée, indice de consommation, pertes)',
      'Appui au contrôle qualité et au conditionnement des récoltes',
    ],
  },
  {
    id: 'stage-fin-etudes',
    title: 'Stage de fin d’études & Mémoire (Licence / Ingénieur)',
    duration: '4 à 6 mois',
    profiles: 'Élèves-ingénieurs agronomes, masters agroéconomie ou développement rural',
    conditions:
      'Sujet défini conjointement avec la direction technique d’Opp’s Farm, mise à disposition de parcelles d’essai, indemnité de stage selon profil.',
    missions: [
      'Conduite d’expérimentations agronomiques ou zootechniques appliquées',
      'Étude de rentabilité, structuration de filière ou amélioration de la fertilité des sols',
      'Rédaction de protocoles reproductibles et restitution devant l’équipe',
    ],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-1',
    name: 'Chef Koffi Mensah',
    role: 'Chef de cuisine',
    organization: 'Table du Terroir · Lomé',
    context: 'Client produits frais depuis 18 mois',
    quote:
      'Avant de travailler avec Opp’s Farm, nos approvisionnements en papayes, poivrons et ciboulettes variaient chaque semaine. Aujourd’hui, nous recevons des cagettes triées le matin même avec une régularité impeccable sur toute l’année.',
  },
  {
    id: 'test-2',
    name: 'Afi Lawson',
    role: 'Gérante d’épicerie fine',
    organization: 'Marché Vert & Terroir · Lomé',
    context: 'Partenaire revendeuse depuis 2 ans',
    quote:
      'Nos clients recherchent surtout leurs papayes, bananes douces, betteraves et œufs fermiers. La régularité des livraisons d’Opp’s Farm et le tri soigné dès la récolte nous permettent de limiter presque totalement les pertes en rayon.',
  },
  {
    id: 'test-3',
    name: 'Kodjo Akakpo',
    role: 'Étudiant en Licence Agronomie',
    organization: 'École Supérieure d’Agronomie (UL)',
    context: 'Stagiaire technique (3 mois en cultures fruitières & maraîchage)',
    quote:
      'Chez Opp’s Farm, on ne reste pas simple spectateur : j’ai suivi l’irrigation des vergers de papayers et des parcelles d’oignons et de betteraves, analysé les rendements et soutenu mon rapport de stage avec des données concrètes du terrain.',
  },
];

export const FARM_GALLERY: GalleryPhoto[] = [
  {
    id: 'gal-1',
    title: 'Verger de papayers en pleine production',
    caption: 'Nos papayers chargés de fruits conduits avec irrigation goutte-à-goutte sur l’exploitation.',
    category: 'Production phare',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_09.13.28_f9ec0eed.jpeg',
    alt: 'Papayers en production sur les parcelles d’Opp’s Farm',
  },
  {
    id: 'gal-2',
    title: 'Bananeraie irriguée Opp’s Farm',
    caption: 'Parcelles de bananes douces et bananes plantains alimentées en eau par goutte-à-goutte.',
    category: 'Cultures',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_09.13.27__1__75b30ded.jpeg',
    alt: 'Bananeraie et système d’irrigation au sol chez Opp’s Farm',
  },
  {
    id: 'gal-3',
    title: 'Récolte de ciboulettes fraîches',
    caption: 'Ciboulettes coupées et liées en bottes après la récolte dans nos planches maraîchères.',
    category: 'Cultures',
    src: '/assets/aistudio/opps-farm-ciboulettes.jpg',
    alt: 'Ciboulettes fraîches récoltées à Opp’s Farm',
  },
  {
    id: 'gal-6',
    title: 'Parcelle d’oignons rouges',
    caption: 'Jeunes plants d’oignons rouges installés sur des planches maraîchères bien drainées.',
    category: 'Cultures',
    src: '/assets/aistudio/opps-farm-oignons-parcelle.jpg',
    alt: 'Parcelle d’oignons rouges chez Opp’s Farm',
  },
  {
    id: 'gal-7',
    title: 'Sacs d’oignons rouges récoltés',
    caption: 'Oignons rouges triés et conditionnés dans des sacs après la récolte.',
    category: 'Récolte',
    src: '/assets/aistudio/opps-farm-oignons-sacs.jpg',
    alt: 'Sacs d’oignons rouges récoltés à Opp’s Farm',
  },
  /*
  {
    id: 'gal-8',
    title: 'Poulets et chèvres en plein air',
    caption: 'Poules fermières et chèvres pâturant ensemble avec accès à un parcours extérieur.',
    category: 'Élevage',
    src: '/assets/aistudio/opps-farm-elevage.jpg',
    alt: 'Poulets fermiers et chèvres en plein air à Opp’s Farm',
  },
  */
  {
    id: 'gal-4',
    title: 'Papayes récoltées à maturité',
    caption: 'Calibres généreux sélectionnés à la main directement au verger.',
    category: 'Récolte',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_09.13.34_ee4e50f7.jpeg',
    alt: 'Papaye fraîchement cueillie sur la ferme Opp’s Farm',
  },
  /*
  {
    id: 'gal-5',
    title: 'Parcours plein air d’élevage',
    caption: 'Volailles locales, pintades et chèvres élevées en plein air au Togo avec abris ventilés.',
    category: 'Élevage',
    src: '/src/assets/images/togo_elevage_livestock_1796809665801.jpg',
    alt: 'Poules locales, pintades et chèvres pâturant chez Opp’s Farm au Togo',
  },
  */
];
