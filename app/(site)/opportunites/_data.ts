import type { Property } from "@/lib/types";

const TERRAIN_CARACTERISTIQUES = {
  "Titre foncier": "Terrain titré",
  "Lotissement": "Déjà effectué",
  "Viabilisation": "Zone viabilisée",
  "Accès": "Facile",
};

export const PROPERTIES_DATA: Property[] = [
  {
    id: "prop-7",
    slug: "terrain-missole-2",
    title: "Terrain à vendre — Missolè 2",
    type: "terrain",
    statut: "disponible",
    tagline: "Une opportunité foncière accessible, idéale pour investir ou bâtir dans une zone en développement.",
    description:
      "Madiba Group met en vente des terrains titrés à Missolè 2, sur un lotissement déjà effectué. La zone est viabilisée et facile d'accès. Les parcelles vont de 500 m² à 5 hectares, à partir de 6 000 FCFA le m² : une opportunité foncière accessible, idéale pour investir ou bâtir dans une zone en développement.",
    location: "Missolè 2",
    city: "",
    quartier: "Missolè 2",
    superficie: 500,
    superficie_max: 50000,
    prix: 6000,
    prix_unite: "/ m²",
    prix_a_partir: true,
    cover_image: "/images/properties/missole-2.jpg",
    images: ["/images/properties/missole-2.jpg"],
    lat: 0,
    lng: 0,
    caracteristiques: TERRAIN_CARACTERISTIQUES,
    featured: true,
    order_index: 0,
  },
  {
    id: "prop-8",
    slug: "terrain-kendeck",
    title: "Terrain à vendre — Kendeck",
    type: "terrain",
    statut: "disponible",
    tagline: "Un emplacement stratégique pour concrétiser un projet immobilier dans un environnement en pleine valorisation.",
    description:
      "Lotissement Kendeck : des terrains titrés sur un lotissement déjà effectué, en zone viabilisée et facile d'accès. Les parcelles vont de 500 m² à 5 hectares, à partir de 7 000 FCFA le m². Un emplacement stratégique pour concrétiser un projet immobilier dans un environnement en pleine valorisation.",
    location: "Kendeck",
    city: "",
    quartier: "Kendeck",
    superficie: 500,
    superficie_max: 50000,
    prix: 7000,
    prix_unite: "/ m²",
    prix_a_partir: true,
    cover_image: "/images/properties/kendeck.jpg",
    images: ["/images/properties/kendeck.jpg"],
    lat: 0,
    lng: 0,
    caracteristiques: TERRAIN_CARACTERISTIQUES,
    featured: true,
    order_index: 0,
  },
  {
    id: "prop-9",
    slug: "terrain-kribi",
    title: "Terrain à vendre — Kribi",
    type: "terrain",
    statut: "disponible",
    tagline: "Un foncier à fort potentiel dans une destination prisée, idéal pour investir avec vision.",
    description:
      "Madiba Group propose des terrains titrés à Kribi, sur un lotissement déjà effectué, en zone viabilisée et facile d'accès. Les parcelles vont de 500 m² à 5 hectares, à partir de 15 000 FCFA le m². Un foncier à fort potentiel dans une destination prisée, idéal pour investir avec vision.",
    location: "Kribi",
    city: "Kribi",
    quartier: "Kribi",
    superficie: 500,
    superficie_max: 50000,
    prix: 15000,
    prix_unite: "/ m²",
    prix_a_partir: true,
    cover_image: "/images/properties/kribi.jpg",
    images: ["/images/properties/kribi.jpg"],
    lat: 0,
    lng: 0,
    caracteristiques: TERRAIN_CARACTERISTIQUES,
    featured: true,
    order_index: 0,
  },
  {
    id: "prop-10",
    slug: "cites-des-perles-villas",
    title: "Cités des Perles — Villas à vendre",
    type: "villa",
    statut: "disponible",
    tagline: "Des villas contemporaines dans un cadre résidentiel.",
    description:
      "Aux Cités des Perles, dans le quartier Chirac, Madiba Group propose des villas contemporaines semi-finies et finies, de 370 m² à 453 m², sur terrain titré. La cité est située en zone viabilisée et sécurisée, facile d'accès, au sein d'un quartier résidentiel et habité. Prix de 90 000 000 à 150 000 000 FCFA.",
    location: "Quartier Chirac",
    city: "",
    quartier: "Quartier Chirac",
    superficie: 370,
    superficie_max: 453,
    prix: 90000000,
    prix_max: 150000000,
    prix_a_partir: true,
    cover_image: "/images/properties/cites-des-perles.jpg",
    images: ["/images/properties/cites-des-perles.jpg"],
    lat: 0,
    lng: 0,
    caracteristiques: {
      "Titre foncier": "Terrain titré",
      "Finition": "Villas semi-finies et finies",
      "Viabilisation": "Zone viabilisée et sécurisée",
      "Accès": "Facile",
      "Environnement": "Quartier résidentiel et habité",
    },
    featured: true,
    order_index: 0,
  },
  {
    id: "prop-1",
    slug: "terrain-makepe-400m2",
    title: "Terrain à bâtir — Makepe Missoke",
    type: "terrain",
    statut: "disponible",
    description:
      "Beau terrain plat de 400 m² situé dans le quartier résidentiel de Makepe Missoke. Titre foncier sécurisé, accès bitumé, alimentation en eau et électricité disponibles en bordure. Idéal pour construction d'une villa familiale ou d'un petit immeuble locatif. Quartier calme et bien desservi, à 10 minutes du centre de Douala.",
    location: "Makepe Missoke",
    city: "Douala",
    quartier: "Makepe",
    superficie: 400,
    prix: 8000000,
    cover_image: "/images/properties/terrain-makepe-cover.jpg",
    images: ["/images/properties/terrain-makepe-cover.jpg"],
    lat: 4.0601,
    lng: 9.7415,
    caracteristiques: {
      "Titre foncier": "Disponible",
      "Accès": "Rue bitumée",
      "Eau": "CAMWATER",
      "Électricité": "AES SONEL",
      "Topographie": "Plat",
    },
    featured: true,
    order_index: 1,
  },
  {
    id: "prop-2",
    slug: "appartement-t3-bonamoussadi",
    title: "Appartement T3 — Résidence Émeraude",
    type: "appartement",
    statut: "disponible",
    description:
      "Lumineux appartement T3 de 85 m² au 2ème étage d'une résidence sécurisée à Bonamoussadi. Comprend un salon-séjour ouvert sur cuisine équipée, 2 chambres avec placards intégrés, 2 salles de bain, une grande terrasse de 15 m² et un parking privé. Résidence gardée 24h/24, groupe électrogène, ascenseur.",
    location: "Bonamoussadi",
    city: "Douala",
    quartier: "Bonamoussadi",
    superficie: 85,
    prix: 35000000,
    cover_image: "/images/properties/appart-bonamoussadi-cover.jpg",
    images: [
      "/images/properties/appart-bonamoussadi-cover.jpg",
      "/images/properties/appart-bonamoussadi-2.jpg",
    ],
    lat: 4.0851,
    lng: 9.7347,
    caracteristiques: {
      "Chambres": 2,
      "Salles de bain": 2,
      "Étage": 2,
      "Terrasse": "15 m²",
      "Parking": 1,
      "Ascenseur": "Oui",
      "Gardiennage": "24h/24",
    },
    featured: true,
    order_index: 2,
  },
  {
    id: "prop-3",
    slug: "villa-bastos-300m2",
    title: "Villa de Prestige — Quartier Bastos",
    type: "villa",
    statut: "reserve",
    description:
      "Villa d'exception de 300 m² habitables sur 650 m² de terrain, dans le quartier résidentiel sécurisé de Bastos. Cette propriété haut de gamme dispose de 4 chambres en suite, d'une piscine privée, d'une cuisine professionnelle, d'un salon double avec terrasse panoramique et d'un parking 3 voitures. Finitions de luxe : marbre importé, boiseries, domotique.",
    location: "Bastos",
    city: "Douala",
    quartier: "Bastos",
    superficie: 300,
    prix: 120000000,
    cover_image: "/images/properties/villa-bastos-cover.jpg",
    images: ["/images/properties/villa-bastos-cover.jpg"],
    lat: 4.0601,
    lng: 9.7115,
    caracteristiques: {
      "Chambres": 4,
      "Salles de bain": 4,
      "Piscine": "Oui",
      "Terrain": "650 m²",
      "Parking": 3,
      "Domotique": "Oui",
      "Gardiennage": "24h/24",
    },
    featured: false,
    order_index: 3,
  },
  {
    id: "prop-4",
    slug: "bureau-bonanjo-120m2",
    title: "Plateau bureau — Immeuble Savanna",
    type: "bureau",
    statut: "disponible",
    description:
      "Plateau de bureau de 120 m² prêt à aménager au 4ème étage de l'Immeuble Savanna, en plein cœur du quartier d'affaires de Bonanjo. Grandes baies vitrées avec vue sur la ville, climatisation centralisée, câblage réseau et électrique, 2 places de parking souterrain incluses. Idéal pour siège social, cabinet ou open-space.",
    location: "Bonanjo",
    city: "Douala",
    quartier: "Bonanjo",
    superficie: 120,
    prix: 4500000,
    cover_image: "/images/properties/bureau-bonanjo-cover.jpg",
    images: ["/images/properties/bureau-bonanjo-cover.jpg"],
    lat: 4.0543,
    lng: 9.7018,
    caracteristiques: {
      "Étage": 4,
      "Climatisation": "Centralisée",
      "Parking": 2,
      "Câblage réseau": "Oui",
      "Ascenseur": "Oui",
      "Vue": "Panoramique",
    },
    featured: false,
    order_index: 4,
  },
  {
    id: "prop-5",
    slug: "terrain-logpom-600m2",
    title: "Grand terrain — Logpom Extension",
    type: "terrain",
    statut: "vendu",
    description:
      "Grand terrain de 600 m² à Logpom Extension, dans un secteur en plein développement. Topographie légèrement inclinée, accès piste latéritique, titre foncier disponible. Idéal pour promoteurs et investisseurs cherchant à développer un programme locatif dans une zone à forte croissance démographique.",
    location: "Logpom",
    city: "Douala",
    quartier: "Logpom",
    superficie: 600,
    prix: 12000000,
    cover_image: "/images/properties/terrain-logpom-cover.jpg",
    images: ["/images/properties/terrain-logpom-cover.jpg"],
    lat: 4.089,
    lng: 9.7234,
    caracteristiques: {
      "Titre foncier": "Disponible",
      "Accès": "Piste latéritique",
      "Topographie": "Légèrement incliné",
    },
    featured: false,
    order_index: 5,
  },
  {
    id: "prop-6",
    slug: "appartement-t4-akwa",
    title: "Grand Appartement T4 — Akwa",
    type: "appartement",
    statut: "disponible",
    description:
      "Spacieux appartement T4 de 110 m² en plein cœur d'Akwa, le quartier commercial et résidentiel le plus animé de Douala. Idéalement situé à proximité des commerces, banques et ambassades. 3 chambres, 2 salles de bain, salon-séjour lumineux, cuisine équipée, terrasse 10 m². Résidence avec gardien, groupe électrogène et citerne d'eau.",
    location: "Akwa",
    city: "Douala",
    quartier: "Akwa",
    superficie: 110,
    prix: 55000000,
    cover_image: "/images/properties/appart-akwa-cover.jpg",
    images: ["/images/properties/appart-akwa-cover.jpg"],
    lat: 4.0525,
    lng: 9.7036,
    caracteristiques: {
      "Chambres": 3,
      "Salles de bain": 2,
      "Terrasse": "10 m²",
      "Parking": 1,
      "Groupe électrogène": "Oui",
      "Citerne": "Oui",
    },
    featured: true,
    order_index: 6,
  },
];

export const QUARTIERS = Array.from(
  new Set(PROPERTIES_DATA.map((p) => p.quartier).filter(Boolean))
).sort((a, b) => a.localeCompare(b, "fr"));

// ─── Formatage ────────────────────────────────────────────────────────────────

const nf = (n: number) => n.toLocaleString("fr-FR").replace(/\s/g, " ");

/** 500 → "500 m²", 50000 → "5 ha" */
export function formatSurface(m2: number): string {
  if (m2 >= 10000) return `${nf(Math.round((m2 / 10000) * 100) / 100)} ha`;
  return `${nf(m2)} m²`;
}

/** "500 m² à 5 ha", ou "400 m²" */
export function formatSuperficie(p: Pick<Property, "superficie" | "superficie_max">): string {
  return p.superficie_max && p.superficie_max > p.superficie
    ? `${formatSurface(p.superficie)} à ${formatSurface(p.superficie_max)}`
    : formatSurface(p.superficie);
}

/** Montant (minimum) : "6 000 FCFA / m²", "90 000 000 FCFA" */
export function formatPropertyPrix(p: Pick<Property, "prix" | "prix_unite">): string {
  return `${nf(p.prix)} FCFA${p.prix_unite ? ` ${p.prix_unite}` : ""}`;
}

/** "Jusqu'à 150 000 000 FCFA" si une fourchette est définie, sinon null */
export function formatPrixMax(p: Pick<Property, "prix" | "prix_max" | "prix_unite">): string | null {
  if (!p.prix_max || p.prix_max <= p.prix) return null;
  return `Jusqu'à ${nf(p.prix_max)} FCFA${p.prix_unite ? ` ${p.prix_unite}` : ""}`;
}

/** Libellé au-dessus du prix */
export function prixLabel(p: Pick<Property, "prix_a_partir" | "prix_max">): string {
  return p.prix_a_partir || p.prix_max ? "À partir de" : "Prix";
}

/** Phrase complète, pour les messages WhatsApp */
export function formatPrixPhrase(p: Property): string {
  const max = formatPrixMax(p);
  const base = `${prixLabel(p) === "Prix" ? "" : "à partir de "}${formatPropertyPrix(p)}`;
  return max ? `${base} (${max.toLowerCase()})` : base;
}

/** "Quartier, Ville" sans doublon ni valeur vide */
export function formatPropertyLocation(p: Pick<Property, "quartier" | "city">): string {
  return Array.from(new Set([p.quartier, p.city].filter((s) => s && s.trim()))).join(", ");
}

export const TYPE_LABELS: Record<Property["type"], string> = {
  terrain: "Terrain",
  appartement: "Appartement",
  villa: "Villa",
  bureau: "Bureau",
  commerce: "Commerce",
  autre: "Autre",
};

export const STATUT_LABELS: Record<Property["statut"], string> = {
  disponible: "Disponible",
  reserve: "Réservé",
  vendu: "Vendu",
};
