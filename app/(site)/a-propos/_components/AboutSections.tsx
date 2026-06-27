"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Building2,
  Hammer,
  TrendingUp,
  Globe,
  Eye,
  Crosshair,
  Star,
  ShieldCheck,
  Lightbulb,
  Heart,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FadeInUp } from "@/components/ui/FadeInUp";

// ─── Timeline ─────────────────────────────────────────────────────────────────

const TIMELINE = [
  {
    period: "Janvier 2023",
    title: "Fondation de Madiba Group",
    description:
      "Création de Madiba Group SARL à Douala avec une vision claire : révolutionner le marché immobilier camerounais par la qualité, l'intégrité et l'innovation.",
    icon: Building2,
  },
  {
    period: "Mars 2023",
    title: "Premiers projets lancés",
    description:
      "Démarrage de nos premières opérations foncières à Bonamoussadi avec le Lotissement Sable Gold, offrant des parcelles viabilisées sécurisées aux ménages camerounais.",
    icon: Hammer,
  },
  {
    period: "2024",
    title: "Expansion et nouvelles réalisations",
    description:
      "Lancement de la Résidence Les Bougainvilliers à Bonanjo et renforcement de notre expertise en génie civil. Plus de 100 familles accompagnées dans leurs projets immobiliers.",
    icon: TrendingUp,
  },
  {
    period: "2025 & au-delà",
    title: "Vers la référence en Afrique Centrale",
    description:
      "Madiba Group poursuit son développement avec de nouveaux projets ambitieux et une vision stratégique : devenir la première référence de l'immobilier de qualité en Afrique Centrale.",
    icon: Globe,
  },
] as const;

function TimelineItem({
  period,
  title,
  description,
  icon: Icon,
  index,
  isLast,
}: (typeof TIMELINE)[number] & { index: number; isLast: boolean }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -32 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.12, ease: [0.25, 0.1, 0.25, 1] }}
      className="flex gap-6"
    >
      {/* Left: dot + connector */}
      <div className="flex flex-col items-center shrink-0">
        <div className="w-11 h-11 rounded-full border-2 border-gold bg-white flex items-center justify-center text-gold shadow-sm">
          <Icon size={17} />
        </div>
        {!isLast && <div className="w-px flex-1 bg-gold/25 my-3 min-h-[48px]" />}
      </div>

      {/* Right: content */}
      <div className={`pb-12 ${isLast ? "" : ""}`}>
        <p className="text-gold text-xs tracking-[0.3em] uppercase font-medium mb-2">
          {period}
        </p>
        <h3 className="font-cormorant text-2xl font-bold text-navy mb-3">
          {title}
        </h3>
        <p className="text-gray-500 text-sm leading-relaxed max-w-lg">
          {description}
        </p>
      </div>
    </motion.div>
  );
}

export function AboutTimeline() {
  return (
    <section className="bg-white py-20 lg:py-28" aria-labelledby="timeline-title">
      <div className="container mx-auto px-4 lg:px-8">
        <FadeInUp>
          <SectionHeader
            title="Notre Histoire"
            subtitle="De notre fondation à aujourd'hui, chaque étape a été guidée par notre engagement envers l'excellence."
            align="left"
          />
        </FadeInUp>

        <div className="mt-4 max-w-2xl">
          {TIMELINE.map((item, i) => (
            <TimelineItem
              key={item.title}
              {...item}
              index={i}
              isLast={i === TIMELINE.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Vision / Mission / Valeurs ───────────────────────────────────────────────

const VALEURS = [
  { icon: Star,        label: "Excellence",  desc: "Qualité irréprochable à chaque livraison" },
  { icon: ShieldCheck, label: "Intégrité",   desc: "Transparence et honnêteté dans chaque transaction" },
  { icon: Lightbulb,   label: "Innovation",  desc: "Solutions créatives pour des projets modernes" },
  { icon: Heart,       label: "Proximité",   desc: "Un accompagnement humain et personnalisé" },
] as const;

const VMV = [
  {
    icon: Eye,
    label: "Notre Vision",
    content:
      "Être la référence de l'immobilier de qualité en Afrique Centrale, en bâtissant des espaces qui transforment durablement le cadre de vie.",
    isValeurs: false,
  },
  {
    icon: Crosshair,
    label: "Notre Mission",
    content:
      "Construire des espaces de vie et d'investissement qui améliorent concrètement le quotidien des Camerounais, grâce à des projets durables et accessibles.",
    isValeurs: false,
  },
] as const;

export function VMVSection() {
  return (
    <section
      className="bg-navy py-20 lg:py-28 relative overflow-hidden"
      aria-labelledby="vmv-title"
    >
      {/* Subtle pattern */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "radial-gradient(circle, #C9A84C 1.5px, transparent 1.5px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative container mx-auto px-4 lg:px-8">
        <FadeInUp>
          <SectionHeader
            title="Vision, Mission & Valeurs"
            subtitle="Les principes fondateurs qui guident chacune de nos décisions."
            titleClassName="text-white"
            subtitleClassName="text-white/55"
          />
        </FadeInUp>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Vision + Mission cards */}
          {VMV.map(({ icon: Icon, label, content }, i) => (
            <FadeInUp key={label} delay={i * 0.1}>
              <div className="border border-gold/20 p-8 hover:border-gold/50 hover:bg-gold/[0.03] transition-all duration-300 h-full">
                <div className="w-12 h-12 border border-gold/30 flex items-center justify-center text-gold mb-6">
                  <Icon size={20} />
                </div>
                <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">
                  {label}
                </p>
                <p className="text-white/70 text-sm leading-relaxed">{content}</p>
              </div>
            </FadeInUp>
          ))}

          {/* Valeurs card */}
          <FadeInUp delay={0.2}>
            <div className="border border-gold/20 p-8 hover:border-gold/50 hover:bg-gold/[0.03] transition-all duration-300 h-full">
              <div className="w-12 h-12 border border-gold/30 flex items-center justify-center text-gold mb-6">
                <Star size={20} />
              </div>
              <p className="text-gold text-xs tracking-[0.3em] uppercase mb-5">
                Nos Valeurs
              </p>
              <ul className="space-y-4">
                {VALEURS.map(({ icon: Icon, label, desc }) => (
                  <li key={label} className="flex items-start gap-3">
                    <Icon size={15} className="text-gold shrink-0 mt-0.5" />
                    <div>
                      <p className="text-white text-sm font-medium">{label}</p>
                      <p className="text-white/45 text-xs leading-snug">{desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </FadeInUp>
        </div>
      </div>
    </section>
  );
}

// ─── Partners ─────────────────────────────────────────────────────────────────

const PARTNERS = [
  { name: "Banque Atlantique", sector: "Finance", logo: "" },
  { name: "Crédit Foncier du Cameroun", sector: "Finance", logo: "" },
  { name: "MINDHU", sector: "Gouvernement", logo: "" },
  { name: "Chambre des Métiers", sector: "Certification", logo: "" },
  { name: "Notaires Associés", sector: "Juridique", logo: "" },
  { name: "Géomètres-Experts", sector: "Technique", logo: "" },
] as const;

export function PartnersSection() {
  return (
    <section className="bg-white py-20 lg:py-24" aria-labelledby="partners-title">
      <div className="container mx-auto px-4 lg:px-8">
        <FadeInUp>
          <SectionHeader
            title="Nos Partenaires"
            subtitle="Des partenariats stratégiques pour vous offrir un service complet et sécurisé."
          />
        </FadeInUp>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {PARTNERS.map(({ name, sector, logo }, i) => (
            <FadeInUp key={name} delay={i * 0.05}>
              <div className="group flex flex-col items-center justify-center border border-gray-100 p-5 h-24 grayscale hover:grayscale-0 opacity-60 hover:opacity-100 hover:border-gold/40 transition-all duration-300">
                {logo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={logo}
                    alt={name}
                    className="max-h-10 max-w-full object-contain"
                  />
                ) : (
                  <div className="text-center">
                    <p className="font-cormorant text-sm font-bold text-navy leading-tight">
                      {name}
                    </p>
                    <p className="text-[10px] tracking-wider uppercase text-gray-400 mt-1">
                      {sector}
                    </p>
                  </div>
                )}
              </div>
            </FadeInUp>
          ))}
        </div>
      </div>
    </section>
  );
}
