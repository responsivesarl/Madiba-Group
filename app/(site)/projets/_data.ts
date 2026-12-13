import type { Project } from "@/lib/types";

export const PROJECTS_DATA: Project[] = [
  {
    id: "proj-madiba-city",
    slug: "madiba-city",
    title: "Madiba City",
    status: "a_venir",
    tagline: "La ville de demain est déjà en train de prendre vie.",
    short_description:
      "Projet d'aménagement intégré : une nouvelle référence du développement urbain réunissant habitat, espaces verts, activités économiques et services.",
    description: [
      "Il existe des projets qui répondent aux besoins d'aujourd'hui. Et il existe des projets qui façonnent l'avenir. Madiba City fait partie de cette seconde catégorie.",
      "Pensée comme une nouvelle référence du développement urbain, cette cité ambitionne de réunir harmonieusement habitat, espaces verts, activités économiques, services, innovation et qualité de vie au sein d'un même environnement.",
      "Chaque détail est imaginé pour créer un cadre de vie inspirant, durable et tourné vers les générations futures.",
      "Mais certaines visions méritent d'être découvertes progressivement. Aujourd'hui, nous ouvrons les portes à celles et ceux qui souhaitent participer à cette aventure dès ses premières étapes.",
      "Que vous soyez investisseur, partenaire institutionnel, entreprise ou acteur du développement, une opportunité unique est en train de se construire. Échangeons ensemble sur les opportunités de partenariat, d'investissement et de collaboration qui donneront vie à cette vision.",
      "Le meilleur reste encore à découvrir. Rejoignez les premiers à découvrir Madiba City : prenez rendez-vous avec notre équipe dès aujourd'hui.",
    ].join("\n\n"),
    highlights: [
      "Habitat moderne : villas avec et sans piscine",
      "Espaces verts aménagés : lacs, parcs et loisirs",
      "Golf 9 trous et aire de jeux",
      "Activités économiques : hypermarché",
      "Services essentiels : clinique médicale, écoles",
      "Innovation et durabilité : station photovoltaïque",
    ],
    location: "",
    city: "",
    surface_totale: 0,
    nombre_logements: 0,
    prix_a_partir: 0,
    cover_image: "/images/projects/madiba-city.jpg",
    images: ["/images/projects/madiba-city.jpg"],
    brochure_url: "",
    google_maps_url: "",
    lat: 0,
    lng: 0,
    progress_percent: 0,
    featured: true,
    order_index: 0,
    created_at: "2026-12-13T00:00:00Z",
    updated_at: "2026-12-13T00:00:00Z",
  },
  {
    id: "proj-cotiter",
    slug: "cotiter",
    title: "COTITER",
    status: "en_cours",
    tagline: "Votre terrain, pas à pas.",
    short_description:
      "Une solution de cotisation mensuelle accessible dès 50 000 FCFA pour vous constituer progressivement un capital et acquérir votre terrain.",
    description: [
      "Une initiative pensée pour démocratiser l'accès au foncier en offrant une solution de cotisation mensuelle accessible dès 50 000 FCFA.",
      "À travers ce programme innovant, MADIBA GROUP SARL met en place une véritable facilité foncière, permettant aux particuliers, travailleurs et investisseurs de se constituer progressivement un capital destiné à l'acquisition d'un terrain, sans subir la contrainte d'un paiement immédiat et élevé.",
      "Notre engagement repose sur un accompagnement structuré, une sécurisation juridique des opérations foncières et une démarche transparente, afin de garantir à chaque cotisant un parcours fiable vers la propriété.",
      "Avec COTITER, MADIBA GROUP SARL transforme l'accès au terrain en une opportunité simple, progressive et sécurisée, ouvrant la voie à la constitution d'un patrimoine durable.",
      "Contactez-nous dès aujourd'hui et faites le premier pas vers votre propriété foncière.",
    ].join("\n\n"),
    highlights: [
      "Accessible : une cotisation mensuelle maîtrisée",
      "Sécurisé : un accompagnement juridique fiable",
      "Transparent : une démarche claire et structurée",
      "Cotisation dès 50 000 FCFA / mois",
    ],
    location: "",
    city: "",
    surface_totale: 0,
    nombre_logements: 0,
    prix_a_partir: 50000,
    prix_suffix: "/ mois",
    cover_image: "/images/projects/cotiter.jpg",
    images: ["/images/projects/cotiter.jpg"],
    brochure_url: "",
    google_maps_url: "",
    lat: 0,
    lng: 0,
    progress_percent: 0,
    featured: true,
    order_index: 0,
    created_at: "2026-12-13T00:00:00Z",
    updated_at: "2026-12-13T00:00:00Z",
  },
];

/** "Quartier, Ville", ou null si aucune localisation n'est renseignée. */
export function formatLocation(p: Pick<Project, "location" | "city">): string | null {
  const parts = [p.location, p.city].filter((s) => s && s.trim());
  return parts.length > 0 ? parts.join(", ") : null;
}

export const STATUS_LABELS: Record<Project["status"], string> = {
  en_cours: "En cours",
  livre: "Livré",
  a_venir: "À venir",
};
