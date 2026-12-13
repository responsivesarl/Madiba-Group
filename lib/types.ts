export interface Project {
  id: string;
  title: string;
  slug: string;
  description: string;
  short_description?: string;
  location: string;
  city: string;
  status: "en_cours" | "livre" | "a_venir";
  progress_percent: number;
  surface_totale: number;
  nombre_logements: number;
  prix_a_partir: number;
  cover_image: string;
  images: string[];
  brochure_url: string;
  google_maps_url: string;
  lat: number;
  lng: number;
  featured: boolean;
  order_index: number;
  created_at: string;
  updated_at: string;
  /** Phrase d'accroche affichée en gras avant la description. */
  tagline?: string;
  /** Complément du prix, ex. "/ mois" pour une cotisation mensuelle. */
  prix_suffix?: string;
  /** Points clés personnalisés (remplacent ceux calculés automatiquement). */
  highlights?: string[];
}

export interface Property {
  id: string;
  title: string;
  slug: string;
  type: "terrain" | "appartement" | "villa" | "bureau" | "commerce" | "autre";
  description: string;
  location: string;
  city: string;
  quartier: string;
  superficie: number;
  prix: number;
  statut: "disponible" | "reserve" | "vendu";
  cover_image: string;
  images: string[];
  lat: number;
  lng: number;
  caracteristiques: Record<string, unknown>;
  featured: boolean;
  order_index: number;
  /** Phrase d'accroche (affichée sous le titre). */
  tagline?: string;
  /** Unité du prix, ex. "/ m²" pour un prix au mètre carré. */
  prix_unite?: string;
  /** Prix maximum : le prix s'affiche alors en fourchette. */
  prix_max?: number;
  /** "À partir de" devant le prix. */
  prix_a_partir?: boolean;
  /** Superficie maximum en m² : la superficie s'affiche alors en fourchette. */
  superficie_max?: number;
}

export interface Service {
  id: string;
  title: string;
  slug: string;
  description: string;
  short_description: string;
  icon: string;
  image: string;
  features: string[];
  order_index: number;
  active: boolean;
}

export interface Article {
  id: string;
  title: string;
  slug: string;
  category: "actualite" | "evenement" | "communique" | "conseil";
  content: string;
  excerpt: string;
  cover_image: string;
  published: boolean;
  published_at: string;
  author: string;
  tags: string[];
}

export interface Lead {
  id: string;
  type: "contact" | "devis" | "visite" | "rappel";
  nom: string;
  prenom: string;
  email: string;
  telephone: string;
  message: string;
  objet: string;
  service_interesse: string;
  property_id: string | null;
  project_id: string | null;
  statut: "nouveau" | "en_cours" | "traite" | "archive";
  source: string;
  notes: string;
  created_at: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  photo: string;
  email: string;
  linkedin: string;
  order_index: number;
}

export interface Testimonial {
  id: string;
  client_name: string;
  client_role: string;
  client_photo: string;
  content: string;
  rating: number;
  project_id: string | null;
  active: boolean;
}

export interface CompanyInfo {
  name: string;
  tagline: string;
  description: string;
  address: string;
  phone1: string;
  phone2: string;
  phone3: string;
  email: string;
  whatsapp: string;
  rccm: string;
  niu: string;
  capital: string;
}

export interface CompanyStats {
  projets_realises: number;
  clients_satisfaits: number;
  superficie_totale: number;
  annees_experience: number;
}

export interface SiteSettings {
  company_info: CompanyInfo;
  stats: CompanyStats;
  social_media: Record<string, string>;
}
