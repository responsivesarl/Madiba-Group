import { Building2, HardHat, Layers, Users, TrendingUp } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type StaticService = {
  slug: string;
  title: string;
  short_description: string;
  description: string;
  features: string[];
  icon: LucideIcon;
  image?: string;
};

export const SERVICES_DATA: StaticService[] = [
  {
    slug: "promotion-immobiliere",
    icon: Building2,
    title: "Promotion Immobilière",
    short_description:
      "Développement de résidences modernes et d'immeubles de standing adaptés au marché camerounais.",
    description:
      "Madiba Group conçoit et réalise des projets résidentiels de haute qualité à Douala et dans ses environs. De l'étude de faisabilité à la livraison des clés, nous gérons l'intégralité du processus de promotion immobilière avec rigueur et professionnalisme. Nos programmes répondent aux attentes des ménages camerounais et des investisseurs, en alliant confort moderne, durabilité et rapport qualité-prix.",
    features: [
      "Étude de faisabilité et analyse du marché local",
      "Conception architecturale avec des bureaux certifiés",
      "Construction selon les normes MINTP et DTU",
      "Suivi et contrôle qualité des travaux",
      "Commercialisation et assistance à la vente",
      "Garantie décennale sur les ouvrages livrés",
    ],
  },
  {
    slug: "genie-civil",
    icon: HardHat,
    title: "Génie Civil",
    short_description:
      "Construction et travaux d'infrastructure selon les normes les plus exigeantes de qualité.",
    description:
      "Notre division Génie Civil prend en charge vos projets de construction de A à Z : bâtiments résidentiels, commerciaux, industriels, voirie et réseaux divers. Avec une équipe de techniciens expérimentés et un parc de matériel moderne, nous garantissons des délais respectés et des ouvrages durables. Chaque chantier est supervisé par un ingénieur qualifié qui veille au respect des plans, des normes de sécurité et de la qualité d'exécution.",
    features: [
      "Terrassement et travaux de fondation profonde",
      "Construction de bâtiments résidentiels et commerciaux",
      "Travaux de voirie et réseaux divers (VRD)",
      "Réhabilitation et rénovation d'ouvrages existants",
      "Bureau d'études intégré pour l'ingénierie de structure",
      "Suivi de chantier et rapports de contrôle technique",
    ],
  },
  {
    slug: "amenagement-foncier",
    icon: Layers,
    title: "Aménagement Foncier",
    short_description:
      "Viabilisation, bornage et morcellement de terrains dans les meilleures zones de Douala.",
    description:
      "Madiba Group accompagne particuliers et institutions dans la sécurisation et la valorisation de leur patrimoine foncier. Nous intervenons sur toutes les étapes du processus foncier : acquisition, levé topographique, bornage, viabilisation, morcellement et obtention des titres fonciers. Notre connaissance approfondie des procédures administratives camerounaises vous permet d'éviter les pièges et de sécuriser votre investissement.",
    features: [
      "Acquisition et sécurisation foncière anti-fraude",
      "Levé topographique et bornage certifié",
      "Viabilisation (eau, électricité, voirie d'accès)",
      "Morcellement et lotissement conformes aux plans d'urbanisme",
      "Obtention des titres fonciers et certificats de propriété",
      "Commercialisation des parcelles aménagées",
    ],
  },
  {
    slug: "conseil-accompagnement",
    icon: Users,
    title: "Conseil & Accompagnement",
    short_description:
      "Expertise juridique, financière et technique pour concrétiser vos projets immobiliers.",
    description:
      "Notre équipe de conseillers spécialisés vous accompagne à chaque étape de votre projet immobilier, qu'il s'agisse d'un premier achat, d'un investissement locatif ou d'un projet de construction. Nous réalisons des audits immobiliers, constituons vos dossiers de financement, vous assistons dans les négociations et sécurisons juridiquement toutes vos transactions. Un service sur-mesure pour des décisions éclairées.",
    features: [
      "Audit et évaluation immobilière contradictoire",
      "Conseil en investissement et analyse de rentabilité",
      "Assistance juridique (contrats, transferts de propriété)",
      "Montage de dossiers de financement bancaire",
      "Accompagnement dans les démarches administratives",
      "Formation et sensibilisation à l'investissement immobilier",
    ],
  },
  {
    slug: "investissement",
    icon: TrendingUp,
    title: "Investissement Immobilier",
    short_description:
      "Opportunités d'investissement immobilier à rendement attractif au Cameroun.",
    description:
      "Le marché immobilier camerounais offre des opportunités de rendement parmi les plus attractifs d'Afrique Centrale. Madiba Group vous identifie les meilleures opportunités, structure vos investissements et assure leur gestion sur le long terme. Que vous soyez un investisseur individuel, une entreprise ou un fonds, nous concevons des solutions adaptées à vos objectifs de rendement et à votre tolérance au risque.",
    features: [
      "Identification d'opportunités à fort rendement locatif",
      "Analyse de rentabilité et modélisation financière (ROI)",
      "Montage de projets d'investissement collectif",
      "Gestion d'actifs immobiliers et reporting mensuel",
      "Conseil en acquisition et en cession d'actifs",
      "Optimisation fiscale de vos revenus immobiliers",
    ],
  },
];

/** Map a Supabase icon string to the corresponding Lucide component */
export function resolveIcon(iconKey: string | undefined): LucideIcon {
  const map: Record<string, LucideIcon> = {
    building2: Building2,
    hardhat: HardHat,
    layers: Layers,
    users: Users,
    "trending-up": TrendingUp,
    trendingup: TrendingUp,
  };
  return map[iconKey?.toLowerCase() ?? ""] ?? Building2;
}
