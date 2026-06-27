"use client";

import Link from "next/link";
import { Building2, HardHat, Layers, Users, TrendingUp } from "lucide-react";
import { FadeInUp } from "@/components/ui/FadeInUp";
import { SectionHeader } from "@/components/ui/SectionHeader";

const SERVICES = [
  {
    icon: Building2,
    title: "Promotion Immobilière",
    description:
      "Développement de résidences modernes et immeubles de standing adaptés au marché camerounais.",
    href: "/services/promotion-immobiliere",
  },
  {
    icon: HardHat,
    title: "Génie Civil",
    description:
      "Construction et travaux d'infrastructure selon les normes les plus exigeantes de qualité.",
    href: "/services/genie-civil",
  },
  {
    icon: Layers,
    title: "Aménagement Foncier",
    description:
      "Viabilisation, bornage et morcellement de terrains dans les meilleures zones de Douala.",
    href: "/services/amenagement-foncier",
  },
  {
    icon: Users,
    title: "Conseil & Accompagnement",
    description:
      "Expertise juridique, financière et technique pour concrétiser vos projets immobiliers.",
    href: "/services/conseil-accompagnement",
  },
  {
    icon: TrendingUp,
    title: "Investissement",
    description:
      "Opportunités d'investissement immobilier à rendement attractif au Cameroun.",
    href: "/services/investissement",
  },
] as const;

export function ServicesSection() {
  return (
    <section className="bg-white py-20 lg:py-28" aria-labelledby="services-title">
      <div className="container mx-auto px-4 lg:px-8">
        <FadeInUp>
          <SectionHeader
            title="Nos Domaines d'Expertise"
            subtitle="De la conception à la livraison, Madiba Group vous accompagne à chaque étape de votre projet immobilier."
          />
        </FadeInUp>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map(({ icon: Icon, title, description, href }, i) => (
            <FadeInUp key={title} delay={i * 0.08}>
              <Link
                href={href}
                className="group block border border-gray-100 p-8 hover:border-gold/50 hover:bg-gold/[0.025] transition-all duration-300 h-full"
              >
                {/* Icon box */}
                <div className="w-12 h-12 flex items-center justify-center border border-gold/30 text-gold mb-6 group-hover:bg-gold group-hover:border-gold group-hover:text-white transition-all duration-300">
                  <Icon size={20} />
                </div>

                <h3 className="font-cormorant text-xl font-bold text-navy mb-3">
                  {title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-6">
                  {description}
                </p>

                {/* Animated underline CTA */}
                <span className="inline-flex items-center gap-2 text-gold text-xs font-medium tracking-widest uppercase">
                  En savoir plus
                  <span className="w-4 h-px bg-gold group-hover:w-8 transition-all duration-300" />
                </span>
              </Link>
            </FadeInUp>
          ))}
        </div>
      </div>
    </section>
  );
}
