import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Check, Phone, Star, ShieldCheck, Users, ChevronRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { FadeInUp } from "@/components/ui/FadeInUp";
import { QuoteForm } from "./_components/QuoteForm";
import { createServerClient } from "@/lib/supabase";
import { SERVICES_DATA, resolveIcon, type StaticService } from "../_data";
import { getWhatsAppLink } from "@/lib/utils";

// ─── Data helpers ──────────────────────────────────────────────────────────────

async function getService(slug: string): Promise<StaticService | null> {
  const staticService = SERVICES_DATA.find((s) => s.slug === slug) ?? null;

  try {
    const supabase = await createServerClient();
    const { data } = await supabase
      .from("services")
      .select("*")
      .eq("slug", slug)
      .single();
    if (data) {
      return {
        slug: data.slug,
        title: data.title,
        short_description: data.short_description ?? staticService?.short_description ?? "",
        description: data.description ?? staticService?.description ?? "",
        features: (data.features as string[]) ?? staticService?.features ?? [],
        icon: staticService?.icon ?? resolveIcon(data.icon),
        image: data.image ?? staticService?.image,
      };
    }
  } catch {
    // Supabase table not yet created
  }

  return staticService;
}

// ─── Metadata ─────────────────────────────────────────────────────────────────

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const service = await getService(params.slug);
  if (!service) return { title: "Service introuvable" };
  return {
    title: service.title,
    description: service.short_description,
  };
}

// ─── Why us (generic) ─────────────────────────────────────────────────────────

const WHY_US = [
  {
    icon: Star,
    title: "Expertise Reconnue",
    description:
      "Une équipe de professionnels certifiés avec une connaissance approfondie du marché immobilier camerounais et des réalisations concrètes à notre actif.",
  },
  {
    icon: ShieldCheck,
    title: "Devis Transparents",
    description:
      "Un devis détaillé, clair et sans frais cachés. Vous savez exactement pour quoi vous payez avant de vous engager avec nous.",
  },
  {
    icon: Users,
    title: "Accompagnement Dédié",
    description:
      "Un chef de projet attitré suit votre dossier de A à Z et reste disponible à chaque étape pour répondre à toutes vos questions.",
  },
] as const;

// ─── Page ─────────────────────────────────────────────────────────────────────

export default async function ServiceDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const service = await getService(params.slug);
  if (!service) notFound();

  const otherServices = SERVICES_DATA.filter((s) => s.slug !== params.slug);
  const whatsappMsg = `Bonjour, je souhaite obtenir un devis pour votre service : ${service.title}. Merci de me recontacter.`;
  const Icon = service.icon;

  return (
    <>
      <PageHero
        title={service.title}
        subtitle={service.short_description}
        breadcrumbs={[
          { label: "Accueil", href: "/" },
          { label: "Nos Services", href: "/services" },
          { label: service.title },
        ]}
        image={service.image ?? "/images/hero-2.jpg"}
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-16">

            {/* ── Main content ──────────────────────────────────── */}
            <div className="lg:col-span-2 space-y-14">

              {/* Description */}
              <FadeInUp>
                <div>
                  <div className="flex items-center gap-4 mb-5">
                    <div className="w-14 h-14 bg-gold/10 flex items-center justify-center text-gold shrink-0">
                      <Icon size={24} aria-hidden="true" />
                    </div>
                    <h2 className="font-cormorant text-3xl font-bold text-navy leading-tight">
                      Description du service
                    </h2>
                  </div>
                  <div className="h-px bg-gold/20 mb-6" />
                  <p className="text-gray-500 leading-relaxed">{service.description}</p>
                </div>
              </FadeInUp>

              {/* Features */}
              <FadeInUp delay={0.1}>
                <div>
                  <h2 className="font-cormorant text-3xl font-bold text-navy mb-2">
                    Nos Prestations Incluses
                  </h2>
                  <div className="h-0.5 w-12 bg-gold mb-7" />
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {service.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-3 text-sm text-gray-600">
                        <div className="w-5 h-5 bg-gold/10 flex items-center justify-center shrink-0 mt-0.5">
                          <Check size={11} className="text-gold" aria-hidden="true" />
                        </div>
                        {feat}
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeInUp>

              {/* Why us */}
              <FadeInUp delay={0.15}>
                <div className="bg-cream p-8 lg:p-10">
                  <h2 className="font-cormorant text-3xl font-bold text-navy mb-2">
                    Pourquoi nous choisir pour ce service ?
                  </h2>
                  <div className="h-0.5 w-12 bg-gold mb-8" />
                  <div className="space-y-7">
                    {WHY_US.map(({ icon: Ico, title, description }) => (
                      <div key={title} className="flex items-start gap-5">
                        <div className="w-11 h-11 border border-gold/30 flex items-center justify-center text-gold shrink-0">
                          <Ico size={18} aria-hidden="true" />
                        </div>
                        <div>
                          <h3 className="font-cormorant text-xl font-bold text-navy mb-1">
                            {title}
                          </h3>
                          <p className="text-gray-500 text-sm leading-relaxed">{description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </FadeInUp>

              {/* Quote form */}
              <FadeInUp delay={0.2}>
                <div id="devis">
                  <h2 className="font-cormorant text-3xl font-bold text-navy mb-2">
                    Demande de Devis
                  </h2>
                  <div className="h-0.5 w-12 bg-gold mb-5" />
                  <p className="text-gray-500 text-sm mb-8">
                    Remplissez ce formulaire et notre équipe vous contactera dans les 24h ouvrées
                    avec une proposition personnalisée pour votre projet.
                  </p>
                  <QuoteForm serviceTitle={service.title} serviceSlug={service.slug} />
                </div>
              </FadeInUp>
            </div>

            {/* ── Sidebar ─────────────────────────────────────────── */}
            <aside className="lg:col-span-1">
              <div className="space-y-6 lg:sticky lg:top-24">

                {/* WhatsApp CTA */}
                <div className="bg-navy p-7">
                  <p className="text-gold text-xs tracking-[0.25em] uppercase mb-3">
                    Réponse rapide
                  </p>
                  <h3 className="font-cormorant text-2xl font-bold text-white mb-3 leading-tight">
                    Préférez-vous nous parler directement ?
                  </h3>
                  <p className="text-white/55 text-sm leading-relaxed mb-6">
                    Discutez de votre projet{" "}
                    <span className="text-white/80 font-medium">{service.title}</span>{" "}
                    avec un conseiller disponible maintenant.
                  </p>
                  <a
                    href={getWhatsAppLink(whatsappMsg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#1fb959] text-white font-medium text-sm px-6 py-3.5 transition-colors duration-200 w-full"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="w-4 h-4 fill-current shrink-0"
                      aria-hidden="true"
                    >
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    Discuter sur WhatsApp
                  </a>
                  <a
                    href="tel:+237650606478"
                    className="flex items-center justify-center gap-2 border border-white/20 hover:border-gold text-white hover:text-gold text-sm px-6 py-3.5 mt-3 transition-all duration-200 w-full"
                  >
                    <Phone size={14} aria-hidden="true" />
                    +237 6 50 60 64 78
                  </a>
                </div>

                {/* Other services */}
                <div className="border border-gray-100 p-7">
                  <h3 className="font-cormorant text-xl font-bold text-navy mb-5">
                    Nos autres services
                  </h3>
                  <nav aria-label="Autres services Madiba Group">
                    <ul className="space-y-1">
                      {otherServices.map(({ slug, title, icon: SvcIcon }) => (
                        <li key={slug}>
                          <Link
                            href={`/services/${slug}`}
                            className="group flex items-center justify-between gap-3 py-3 px-3 hover:bg-cream border border-transparent hover:border-gold/20 transition-all duration-200"
                          >
                            <div className="flex items-center gap-3">
                              <SvcIcon
                                size={14}
                                className="text-gold shrink-0"
                                aria-hidden="true"
                              />
                              <span className="text-sm text-gray-600 group-hover:text-navy font-medium transition-colors">
                                {title}
                              </span>
                            </div>
                            <ChevronRight
                              size={13}
                              className="text-gray-300 group-hover:text-gold transition-colors shrink-0"
                              aria-hidden="true"
                            />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </nav>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
