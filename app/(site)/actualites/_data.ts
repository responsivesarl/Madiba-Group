import type { Article } from "@/lib/types";

export const ARTICLES_DATA: Article[] = [
  {
    id: "art-1",
    slug: "lancement-residence-les-bougainvilliers-bonanjo",
    category: "actualite",
    title: "Lancement officiel de la Résidence Les Bougainvilliers à Bonanjo",
    excerpt:
      "Madiba Group a officiellement lancé son programme phare à Bonanjo. 24 appartements haut de gamme disponibles à partir de 25 millions FCFA. Les premiers acquéreurs bénéficient de conditions préférentielles.",
    content: "",
    cover_image: "/images/articles/bougainvilliers-lancement.jpg",
    published: true,
    published_at: "2024-03-15T10:00:00Z",
    author: "Direction Générale, Madiba Group",
    tags: ["résidence", "lancement", "Bonanjo", "appartement"],
  },
  {
    id: "art-2",
    slug: "forum-immobilier-douala-2024",
    category: "evenement",
    title: "Madiba Group au Forum de l'Immobilier de Douala 2024",
    excerpt:
      "Du 20 au 22 avril 2024, retrouvez l'équipe Madiba Group au Palais des Congrès de Douala pour le Forum Annuel de l'Immobilier. Venez découvrir nos projets en avant-première et bénéficier de consultations gratuites.",
    content: "",
    cover_image: "/images/articles/forum-immobilier.jpg",
    published: true,
    published_at: "2024-04-10T09:00:00Z",
    author: "Direction Commerciale, Madiba Group",
    tags: ["forum", "événement", "Douala", "immobilier"],
  },
  {
    id: "art-3",
    slug: "guide-investir-immobilier-cameroun-2024",
    category: "conseil",
    title: "Guide : Investir dans l'immobilier au Cameroun en 2024 — ce qu'il faut savoir",
    excerpt:
      "Le marché immobilier camerounais offre des opportunités réelles, mais naviguer entre les pièges fonciers, les procédures administratives et les projections de rendement demande une expertise solide. Nos experts vous guident.",
    content: "",
    cover_image: "/images/articles/guide-investissement.jpg",
    published: true,
    published_at: "2024-05-02T08:00:00Z",
    author: "Direction des Investissements, Madiba Group",
    tags: ["conseil", "investissement", "Cameroun", "guide"],
  },
  {
    id: "art-4",
    slug: "partenariat-credit-foncier-cameroun",
    category: "communique",
    title: "Communiqué : Partenariat stratégique avec le Crédit Foncier du Cameroun",
    excerpt:
      "Madiba Group et le Crédit Foncier du Cameroun (CFC) annoncent la signature d'une convention de partenariat facilitant l'accès au financement immobilier pour les acquéreurs de nos programmes. Taux préférentiels dès 6,5% sur 20 ans.",
    content: "",
    cover_image: "/images/articles/partenariat-cfc.jpg",
    published: true,
    published_at: "2024-06-01T11:00:00Z",
    author: "Direction Générale, Madiba Group",
    tags: ["financement", "partenariat", "CFC", "communiqué"],
  },
  {
    id: "art-5",
    slug: "livraison-lotissement-sable-gold-bonamoussadi",
    category: "actualite",
    title: "Livraison réussie du Lotissement Sable Gold à Bonamoussadi",
    excerpt:
      "C'est avec fierté que Madiba Group annonce la livraison complète du Lotissement Sable Gold à Bonamoussadi — 45 parcelles viabilisées livrées avec titres fonciers individuels. Une première réussite emblématique pour notre groupe.",
    content: "",
    cover_image: "/images/articles/sable-gold-livraison.jpg",
    published: true,
    published_at: "2024-01-20T10:00:00Z",
    author: "Direction Technique, Madiba Group",
    tags: ["livraison", "lotissement", "Bonamoussadi", "titre foncier"],
  },
  {
    id: "art-6",
    slug: "conseils-securiser-achat-foncier-douala",
    category: "conseil",
    title: "5 étapes essentielles pour sécuriser votre achat foncier à Douala",
    excerpt:
      "Les litiges fonciers sont parmi les contentieux les plus fréquents au Cameroun. Avant tout achat, voici les 5 vérifications indispensables recommandées par nos juristes spécialisés en droit immobilier.",
    content: "",
    cover_image: "/images/articles/conseils-foncier.jpg",
    published: true,
    published_at: "2023-11-15T08:00:00Z",
    author: "Direction Juridique, Madiba Group",
    tags: ["conseil", "foncier", "sécurité", "titre foncier"],
  },
];

export const CATEGORY_LABELS: Record<Article["category"], string> = {
  actualite: "Actualité",
  evenement: "Événement",
  communique: "Communiqué",
  conseil: "Conseil",
};

export const CATEGORY_COLORS: Record<Article["category"], string> = {
  actualite: "bg-blue-100 text-blue-700",
  evenement: "bg-purple-100 text-purple-700",
  communique: "bg-amber-100 text-amber-800",
  conseil: "bg-green-100 text-green-700",
};
