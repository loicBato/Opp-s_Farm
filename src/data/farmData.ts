import {
  FarmProduct,
  GalleryPhoto,
  InternshipTrack,
  PageRoute,
  StaticPageRoute,
  TestimonialItem,
} from '../types/farm';

export const FARM_INFO = {
  name: "Opp's Farm",
  slogan: 'Ferme d’opportunités / Opportunities Farm',
  tagline:
    'Ferme d’opportunités au Togo : produits agricoles naturels et frais, sur commande en gros et en détail, élevage responsable et accueil de stagiaires.',
  phoneDisplay: '+22896701572',
  phoneHref: 'tel:+22896701572',
  whatsappNumber: '22896701572',
  email: 'infoppsfarm@gmail.com',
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

export const PAGE_METADATA: Record<StaticPageRoute, { title: string; description: string }> = {
  '/': {
    title: "Opp's Farm Togo",
    description:
      "Ferme agricole au Togo : papayes, bananes, légumes frais, élevage responsable et accueil de stagiaires en agronomie chez Opp's Farm.",
  },
  '/cultures': {
    title: "Opp's Farm Togo",
    description:
      "Papayes en production phare, bananes douces, bananes plantains, oignons, betteraves, poivrons et ciboulettes cultivés au Togo chez Opp's Farm.",
  },
  '/elevage': {
    title: "Opp's Farm Togo",
    description:
      "Volailles fermières, œufs frais, pintades, caprins et lapins élevés en plein air au Togo chez Opp's Farm.",
  },
  '/stages': {
    title: "Opp's Farm Togo",
    description:
      "Postulez pour un stage d'observation, technique ou de fin d'études au sein de la ferme agricole Opp's Farm au Togo.",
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
  // CULTURES (Papayes mises en avant + bananes douces, bananes plantains, oignons, betteraves, poivrons, ciboulettes)
  {
    id: 'cult-papayes',
    department: 'cultures',
    category: 'Fruits',
    name: 'Papayes fermières (Production phare)',
    shortDescription:
      'Notre culture vedette : papayes sucrées, charnues et récoltées à maturité optimale pour la consommation directe, les hôtels et la transformation.',
    fullDescription:
      'Production phare d’Opp’s Farm, nos vergers de papayers sont conduits avec apport régulier de compost organique et irrigation maîtrisée. Les fruits offrent une chair ferme, parfumée et régulière tout au long de l’année pour les particuliers, restaurants et revendeurs.',
    priceLabel: 'Prix sur demande',
    packaging: 'Cagettes protégées de 10 kg, 20 kg ou vente à l’unité',
    availability: 'Récolte continue toute l’année — lots pros et particuliers',
    practice: 'Culture phare conduite au compost de ferme & irrigation goutte-à-goutte',
    illustration: 'papaya',
    featuredImage: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_09.13.27__3__e54ed2d6.jpeg',
    photoUrl: '/assets/aistudio/WhatsApp_Image_2026-12-09_at_09.13.27__3__e54ed2d6.jpeg',
    galleryImages: [
      '/assets/aistudio/WhatsApp_Image_2026-12-09_at_09.13.27__3__e54ed2d6.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-09_at_09.13.28_f9ec0eed.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-09_at_09.13.27__2__a7e11530.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-09_at_09.13.34_ee4e50f7.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-09_at_09.13.29__1__329098e8.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-09_at_09.13.29_ddd0d157.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-12-09_at_09.13.36_c7c7235b.jpeg',
    ],
    featured: true,
  },
  {
    id: 'cult-bananes-douces',
    department: 'cultures',
    category: 'Fruits',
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
    category: 'Fruits',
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

  /* ÉLEVAGE
  {
    id: 'elev-poulet',
    department: 'elevage',
    category: 'Volaille',
    name: 'Poulets fermiers élevés au sol & parcours',
    shortDescription:
      'Volailles élevées avec alimentation équilibrée à base de céréales de la ferme et accès au parcours herbeux.',
    fullDescription:
      'Nos poulets bénéficient d’un élevage respectueux du bien-être animal : densité maîtrisée, litière sèche renouvelée, suivi vétérinaire régulier et alimentation sans activateurs de croissance.',
    priceLabel: '4 500 FCFA / sujet',
    packaging: 'Vif sur pied ou prêt à cuire sous vide (1,6 – 2,2 kg)',
    availability: 'Disponible chaque semaine sur réservation',
    practice: 'Parcours extérieur & rations à base de maïs ferme',
    illustration: 'chicken',
    featuredImage: '/assets/aistudio/opps-farm-elevage.jpg',
    photoUrl: '/assets/aistudio/opps-farm-elevage.jpg',
    galleryImages: [
      '/assets/aistudio/opps-farm-elevage.jpg',
    ],
    featured: true,
  },
  {
    id: 'elev-oeufs',
    department: 'elevage',
    category: 'Œufs & Produits',
    name: 'Œufs frais de poules pondeuses',
    shortDescription:
      'Œufs extra-frais à jaune coloré ramassés deux fois par jour, calibrés et conditionnés en plateaux.',
    fullDescription:
      'Issus de poules pondeuses nourries avec nos propres céréales et compléments minéraux naturels. Traçabilité claire de la date de ponte pour les boulangeries, hôtels et familles.',
    priceLabel: '2 400 FCFA / plateau (30)',
    packaging: 'Plateaux de 30 œufs ou cartons de 12 plateaux',
    availability: 'Ramassage quotidien — stock continu',
    practice: 'Poulailler ventilé & suivi sanitaire strict',
    illustration: 'eggs',
    featuredImage: '/src/assets/images/togo_elevage_livestock_1796809665801.jpg',
    featured: true,
  },
  {
    id: 'elev-pintades',
    department: 'elevage',
    category: 'Volaille',
    name: 'Pintades fermières traditionnelles',
    shortDescription:
      'Chair fine et savoureuse élevée en semi-liberté pour les tables gastronomiques et événements.',
    fullDescription:
      'Élevées pendant 14 semaines minimum sur parcours ombragé, nos pintades offrent une viande ferme appréciée des chefs et des particuliers.',
    priceLabel: '5 500 FCFA / sujet',
    packaging: 'Vif ou préparé sur commande',
    availability: 'Lots disponibles sur réservation',
    practice: 'Élevage extensif en semi-liberté',
    illustration: 'guinea-fowl',
    featuredImage: '/src/assets/images/togo_elevage_livestock_1796809665801.jpg',
  },
  {
    id: 'elev-caprins',
    department: 'elevage',
    category: 'Ovins & Caprins',
    name: 'Cabris & Moutons élevés au pâturage',
    shortDescription:
      'Troupeau conduit en pâturage tournant avec fourrages cultivés sur l’exploitation et suivi zootechnique.',
    fullDescription:
      'Nos petits ruminants pâturent sur des parcelles fourragères dédiées et reçoivent un complément de son et résidus de récolte sains. Suivi vaccinal et prophylaxie à jour.',
    priceLabel: 'Prix sur demande',
    packaging: 'Vente sur pied à l’exploitation (visite possible)',
    availability: 'Toute l’année sur rendez-vous',
    practice: 'Pâturage tournant & fourrages locaux',
    illustration: 'goat',
    featuredImage: '/src/assets/images/togo_elevage_livestock_1796809665801.jpg',
  },
  {
    id: 'elev-lapins',
    department: 'elevage',
    category: 'Cuniculture',
    name: 'Lapins de chair & Reproducteurs',
    shortDescription:
      'Cuniculture propre et rationalisée fournissant une viande maigre de qualité et des reproducteurs sélectionnés.',
    fullDescription:
      'Nos clapiers ventilés accueillent des lignées sélectionnées nourries de granulés équilibrés et de fourrages verts séchés (moringa, herbe de Guinée).',
    priceLabel: '4 000 FCFA / sujet',
    packaging: 'Vif ou préparé — lots reproducteurs sur devis',
    availability: 'Disponible chaque quinzaine',
    practice: 'Clapiers hygiéniques & fourrages séchés',
    illustration: 'rabbit',
    featuredImage: '/src/assets/images/togo_elevage_livestock_1796809665801.jpg',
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
    featuredImage: '/src/assets/images/togo_farm_landscape_1796809665707.jpg',
  },
  */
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
    caption: 'Volailles locales, pintades et cabris élevés en plein air au Togo avec abris ventilés.',
    category: 'Élevage',
    src: '/src/assets/images/togo_elevage_livestock_1796809665801.jpg',
    alt: 'Poules locales, pintades et chèvres pâturant chez Opp’s Farm au Togo',
  },
  */
];
