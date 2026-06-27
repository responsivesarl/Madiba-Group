import type { Project } from "@/lib/types";

export const PROJECTS_DATA: Project[] = [
  {
    id: "proj-1",
    slug: "residence-les-bougainvilliers",
    title: "Résidence Les Bougainvilliers",
    status: "en_cours",
    short_description:
      "Programme résidentiel haut de gamme de 24 appartements au cœur du quartier diplomatique de Bonanjo.",
    description:
      "La Résidence Les Bougainvilliers est notre programme phare à Douala. Implantée dans le quartier prisé de Bonanjo, cette résidence de standing R+4 propose 24 appartements du T2 au T4, conçus pour allier confort moderne et esthétique contemporaine. Chaque logement bénéficie de grandes ouvertures, de matériaux premium et d'une finition soignée. La résidence dispose d'un parking souterrain, d'un espace vert intérieur, d'une sécurité 24h/24 et d'un groupe électrogène. Idéale pour les ménages actifs et les investisseurs cherchant un rendement locatif attractif dans un quartier à forte valorisation.",
    location: "Bonanjo",
    city: "Douala",
    surface_totale: 2500,
    nombre_logements: 24,
    prix_a_partir: 25000000,
    cover_image: "/images/projects/bougainvilliers-cover.jpg",
    images: [
      "/images/projects/bougainvilliers-cover.jpg",
      "/images/projects/bougainvilliers-2.jpg",
      "/images/projects/bougainvilliers-3.jpg",
    ],
    brochure_url: "",
    google_maps_url:
      "https://maps.google.com/maps?q=4.0543,9.7018&output=embed&z=15",
    lat: 4.0543,
    lng: 9.7018,
    progress_percent: 75,
    featured: true,
    order_index: 1,
    created_at: "2024-01-15T00:00:00Z",
    updated_at: "2024-06-01T00:00:00Z",
  },
  {
    id: "proj-2",
    slug: "lotissement-sable-gold",
    title: "Lotissement Sable Gold",
    status: "livre",
    short_description:
      "45 parcelles sécurisées avec titre foncier dans le quartier résidentiel prisé de Bonamoussadi.",
    description:
      "Le Lotissement Sable Gold représente notre première grande réalisation foncière à Douala. Développé sur 15 000 m² à Bonamoussadi, ce lotissement offre 45 parcelles viabilisées de 200 à 500 m², chacune livrée avec titre foncier individuel sécurisé. La voirie interne est bitumée, l'eau et l'électricité sont disponibles en bordure de lot. La sécurité périphérique (clôture + gardiennage) protège l'ensemble. Plus de 38 parcelles ont déjà trouvé acquéreur, témoignant de la confiance que les Camerounais accordent à Madiba Group.",
    location: "Bonamoussadi",
    city: "Douala",
    surface_totale: 15000,
    nombre_logements: 45,
    prix_a_partir: 5000000,
    cover_image: "/images/projects/sable-gold-cover.jpg",
    images: [
      "/images/projects/sable-gold-cover.jpg",
      "/images/projects/sable-gold-2.jpg",
    ],
    brochure_url: "/brochures/sable-gold.pdf",
    google_maps_url:
      "https://maps.google.com/maps?q=4.0851,9.7347&output=embed&z=15",
    lat: 4.0851,
    lng: 9.7347,
    progress_percent: 100,
    featured: false,
    order_index: 2,
    created_at: "2023-03-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z",
  },
  {
    id: "proj-3",
    slug: "cite-prestige-akwa-nord",
    title: "Cité Prestige Akwa Nord",
    status: "a_venir",
    short_description:
      "12 villas et duplex de prestige dans l'enceinte sécurisée d'Akwa Nord — notre programme le plus ambitieux.",
    description:
      "La Cité Prestige Akwa Nord est le projet le plus ambitieux de Madiba Group à ce jour. Situé dans le quartier résidentiel haut de gamme d'Akwa Nord, ce programme comprend 8 villas individuelles de 300 à 500 m² et 4 duplex de grand standing. Chaque unité sera livrée avec piscine privée, terrasse panoramique, cuisine intégrée sur mesure et domotique intégrée. La cité dispose d'un système de sécurité biométrique, d'un club-house privé, d'espaces verts paysagés et d'un parking couvert 4 places par villa. Les travaux démarreront au premier trimestre 2025.",
    location: "Akwa Nord",
    city: "Douala",
    surface_totale: 6000,
    nombre_logements: 12,
    prix_a_partir: 75000000,
    cover_image: "/images/projects/akwa-prestige-cover.jpg",
    images: ["/images/projects/akwa-prestige-cover.jpg"],
    brochure_url: "",
    google_maps_url:
      "https://maps.google.com/maps?q=4.0525,9.7036&output=embed&z=15",
    lat: 4.0525,
    lng: 9.7036,
    progress_percent: 0,
    featured: true,
    order_index: 3,
    created_at: "2024-06-01T00:00:00Z",
    updated_at: "2024-06-01T00:00:00Z",
  },
];

export const STATUS_LABELS: Record<Project["status"], string> = {
  en_cours: "En cours",
  livre: "Livré",
  a_venir: "À venir",
};
