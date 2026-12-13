import type { Article } from "@/lib/types";

export const ARTICLES_DATA: Article[] = [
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
    content: [
      "## Définir clairement son objectif",
      "Habiter, louer ou revendre : votre objectif détermine le type de bien à viser, l'emplacement et le budget. Un terrain à bâtir, une villa ou un appartement destiné à la location ne répondent pas aux mêmes critères de rentabilité ni aux mêmes contraintes.",
      "## Bien choisir l'emplacement",
      "L'emplacement fait l'essentiel de la valeur d'un bien et de sa capacité à se valoriser dans le temps. Avant de vous engager, vérifiez :",
      "- l'accès routier et la desserte du site\n- la viabilisation : eau, électricité, voirie\n- la proximité des écoles, commerces et services\n- la dynamique du secteur : nouveaux lotissements, projets d'aménagement",
      "## Sécuriser l'achat sur le plan juridique",
      "Au Cameroun, les litiges fonciers sont fréquents. Privilégiez toujours un bien doté d'un titre foncier, faites vérifier ce titre auprès de la conservation foncière et confiez la rédaction de l'acte de vente à un notaire.",
      "## Budgéter l'ensemble des coûts",
      "Le prix d'achat n'est qu'une partie de l'investissement. Prévoyez aussi les frais de notaire, les droits liés à la mutation du titre foncier, le bornage, la viabilisation éventuelle et, le cas échéant, le coût de construction.",
      "## Choisir le bon mode de financement",
      "Selon votre situation, plusieurs options sont possibles : épargne personnelle, crédit bancaire ou constitution progressive d'un capital. C'est l'objet de notre programme COTITER, qui permet de cotiser chaque mois dès 50 000 FCFA en vue de l'acquisition d'un terrain.",
      "## Se faire accompagner",
      "Un investissement immobilier réussi repose sur une bonne information et un accompagnement de confiance. Les équipes de Madiba Group vous conseillent à chaque étape, du choix du bien jusqu'à la sécurisation de votre titre de propriété.",
    ].join("\n\n"),
    cover_image: "/images/articles/guide-investissement.jpg",
    published: true,
    published_at: "2024-05-02T08:00:00Z",
    author: "Direction des Investissements, Madiba Group",
    tags: ["conseil", "investissement", "Cameroun", "guide"],
  },
  {
    id: "art-6",
    slug: "conseils-securiser-achat-foncier-douala",
    category: "conseil",
    title: "5 étapes essentielles pour sécuriser votre achat foncier à Douala",
    excerpt:
      "Les litiges fonciers sont parmi les contentieux les plus fréquents au Cameroun. Avant tout achat, voici les 5 vérifications indispensables recommandées par nos juristes spécialisés en droit immobilier.",
    content: [
      "Acheter un terrain est souvent l'investissement d'une vie. Pour éviter les mauvaises surprises, voici les cinq vérifications à faire systématiquement avant de signer.",
      "## 1. Exiger un titre foncier",
      "Le titre foncier est le document qui établit officiellement la propriété d'un terrain au Cameroun. Méfiez-vous des ventes appuyées sur une simple attestation coutumière ou un « papier de vente » : sans titre foncier, votre droit de propriété reste fragile.",
      "## 2. Vérifier le titre à la conservation foncière",
      "Demandez un certificat de propriété auprès de la conservation foncière compétente. Il permet de confirmer l'identité du propriétaire réel et de s'assurer qu'aucune hypothèque, opposition ou procédure n'est inscrite sur le terrain.",
      "## 3. Contrôler le terrain sur place",
      "Rendez-vous sur le site et faites-vous accompagner d'un géomètre :",
      "- les bornes sont-elles présentes et conformes au plan ?\n- la superficie réelle correspond-elle à celle du titre ?\n- le terrain est-il libre de toute occupation ?\n- la zone est-elle constructible ?",
      "## 4. Vérifier l'identité et la qualité du vendeur",
      "Le vendeur doit être la personne inscrite sur le titre foncier, ou disposer d'une procuration en bonne et due forme. En cas de succession, assurez-vous de l'accord de tous les ayants droit.",
      "## 5. Signer chez le notaire et faire muter le titre",
      "La vente doit être constatée par un acte notarié, puis suivie de la mutation du titre foncier à votre nom. Tant que cette mutation n'est pas réalisée, le terrain reste juridiquement au nom du vendeur.",
      "## Un accompagnement à chaque étape",
      "Les terrains proposés par Madiba Group sont titrés et nos équipes vous accompagnent jusqu'à la mutation du titre. Contactez-nous pour toute question avant votre achat.",
    ].join("\n\n"),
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
