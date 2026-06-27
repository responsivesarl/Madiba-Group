"use client";

import { ShieldCheck, MapPin, Eye, Headphones } from "lucide-react";
import { FadeInUp } from "@/components/ui/FadeInUp";
import { SectionHeader } from "@/components/ui/SectionHeader";

const REASONS = [
  {
    icon: ShieldCheck,
    title: "Qualité Certifiée",
    description:
      "Chaque projet respecte les normes les plus strictes de construction et d'aménagement pour une durabilité garantie.",
  },
  {
    icon: MapPin,
    title: "Expertise Locale",
    description:
      "Une connaissance approfondie du marché immobilier camerounais et des meilleures zones de Douala.",
  },
  {
    icon: Eye,
    title: "Transparence Totale",
    description:
      "Suivi en temps réel de vos projets et communication claire et honnête à chaque étape.",
  },
  {
    icon: Headphones,
    title: "Accompagnement Complet",
    description:
      "De la signature jusqu'à la remise des clés, une équipe dédiée est à vos côtés.",
  },
] as const;

export function WhyMadibaSection() {
  return (
    <section
      className="bg-cream py-20 lg:py-28"
      aria-labelledby="why-title"
    >
      <div className="container mx-auto px-4 lg:px-8">
        <FadeInUp>
          <SectionHeader
            title="Pourquoi Madiba Group ?"
            subtitle="Nous plaçons la satisfaction de nos clients au cœur de chaque décision et de chaque réalisation."
          />
        </FadeInUp>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
          {REASONS.map(({ icon: Icon, title, description }, i) => (
            <FadeInUp key={title} delay={i * 0.1}>
              <div className="group text-center p-6 hover:bg-white hover:shadow-md transition-all duration-300">
                {/* Icon */}
                <div className="inline-flex items-center justify-center w-14 h-14 bg-gold/10 text-gold mb-5 group-hover:bg-gold group-hover:text-white transition-all duration-300">
                  <Icon size={24} />
                </div>

                {/* Check + Title */}
                <div className="flex items-center justify-center gap-2 mb-3">
                  <span className="text-gold font-bold text-base leading-none">✓</span>
                  <h3
                    id="why-title"
                    className="font-cormorant text-xl font-bold text-navy"
                  >
                    {title}
                  </h3>
                </div>

                {/* Divider */}
                <div className="h-px w-8 bg-gold/40 mx-auto mb-4" />

                <p className="text-gray-500 text-sm leading-relaxed">
                  {description}
                </p>
              </div>
            </FadeInUp>
          ))}
        </div>
      </div>
    </section>
  );
}
