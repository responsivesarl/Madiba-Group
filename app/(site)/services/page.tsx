import type { Metadata } from "next";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FadeInUp } from "@/components/ui/FadeInUp";
import { CTASection } from "@/components/sections/CTASection";
import { createServerClient } from "@/lib/supabase";
import { SERVICES_DATA, resolveIcon, type StaticService } from "./_data";

export const metadata: Metadata = {
  title: "Nos Services",
  description:
    "Madiba Group vous accompagne dans tous vos projets immobiliers au Cameroun : promotion immobilière, génie civil, aménagement foncier, conseil et investissement.",
};

const BREADCRUMBS = [
  { label: "Accueil", href: "/" },
  { label: "Nos Services" },
];

async function getServices(): Promise<StaticService[]> {
  try {
    const supabase = await createServerClient();
    const { data } = await supabase
      .from("services")
      .select("*")
      .eq("active", true)
      .order("order_index", { ascending: true });
    if (data && data.length > 0) {
      return data.map((d) => {
        const staticRef = SERVICES_DATA.find((s) => s.slug === d.slug);
        return {
          slug: d.slug,
          title: d.title,
          short_description: d.short_description ?? staticRef?.short_description ?? "",
          description: d.description ?? staticRef?.description ?? "",
          features: d.features ?? staticRef?.features ?? [],
          icon: staticRef?.icon ?? resolveIcon(d.icon),
          image: d.image ?? staticRef?.image,
        };
      });
    }
  } catch {
    // Supabase table not yet created — use static data
  }
  return SERVICES_DATA;
}

// ─── Card ─────────────────────────────────────────────────────────────────────

function ServiceCard({ service, index }: { service: StaticService; index: number }) {
  const Icon = service.icon;
  return (
    <FadeInUp delay={index * 0.08}>
      <div className="group border border-gray-100 hover:border-gold/40 hover:shadow-lg bg-white p-8 lg:p-10 flex flex-col h-full transition-all duration-300">
        {/* Icon */}
        <div className="w-16 h-16 bg-gold/10 flex items-center justify-center text-gold mb-7 group-hover:bg-gold group-hover:text-white transition-all duration-300 shrink-0">
          <Icon size={26} />
        </div>

        {/* Title */}
        <h2 className="font-cormorant text-2xl lg:text-3xl font-bold text-navy mb-3 leading-tight">
          {service.title}
        </h2>

        {/* Short description */}
        <p className="text-gray-500 text-sm leading-relaxed mb-6">
          {service.short_description}
        </p>

        {/* Features */}
        <ul className="space-y-2.5 mb-8 flex-1">
          {service.features.slice(0, 4).map((feat) => (
            <li key={feat} className="flex items-start gap-2.5 text-sm text-gray-600">
              <Check
                size={13}
                className="text-gold shrink-0 mt-0.5"
                aria-hidden="true"
              />
              {feat}
            </li>
          ))}
        </ul>

        {/* CTAs */}
        <div className="flex flex-wrap gap-3 pt-4 border-t border-gray-100">
          <Link
            href={`/services/${service.slug}`}
            className="inline-flex items-center gap-2 bg-gold hover:bg-gold-dark text-white text-xs tracking-[0.1em] uppercase font-medium px-5 py-3 transition-colors duration-200"
          >
            En savoir plus
            <ArrowRight size={13} />
          </Link>
          <Link
            href={`/services/${service.slug}#devis`}
            className="inline-flex items-center gap-2 border border-navy/20 hover:border-gold hover:text-gold text-navy text-xs tracking-[0.1em] uppercase font-medium px-5 py-3 transition-all duration-200"
          >
            Obtenir un devis
          </Link>
        </div>
      </div>
    </FadeInUp>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default async function ServicesPage() {
  const services = await getServices();

  return (
    <>
      <PageHero
        title="Nos Services"
        subtitle="Une offre complète pour tous vos projets immobiliers, de la conception à la livraison."
        breadcrumbs={BREADCRUMBS}
        image="/images/hero-3.jpg"
      />

      {/* Intro */}
      <section className="bg-cream py-14 lg:py-20">
        <div className="container mx-auto px-4 lg:px-8 text-center max-w-3xl">
          <FadeInUp>
            <p className="text-gold text-xs tracking-[0.3em] uppercase font-medium mb-4">
              Notre expertise
            </p>
            <h2 className="font-cormorant text-3xl md:text-4xl font-bold text-navy mb-5 leading-tight">
              Madiba Group vous accompagne dans tous vos projets immobiliers
              et d&apos;investissement au Cameroun.
            </h2>
            <p className="text-gray-500 leading-relaxed">
              De la sécurisation foncière à la livraison de résidences clé en main, en passant par
              le conseil, l&apos;accompagnement juridique et les opportunités d&apos;investissement,
              notre équipe pluridisciplinaire est à vos côtés à chaque étape.
            </p>
          </FadeInUp>
        </div>
      </section>

      {/* Services grid */}
      <section className="bg-white py-16 lg:py-24" aria-label="Liste des services">
        <div className="container mx-auto px-4 lg:px-8">
          <FadeInUp>
            <SectionHeader
              title="Ce que nous faisons"
              subtitle="Cinq domaines d'excellence pour transformer vos ambitions en réalisations concrètes."
            />
          </FadeInUp>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {services.map((service, i) => (
              <ServiceCard key={service.slug} service={service} index={i} />
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
