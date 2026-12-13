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
