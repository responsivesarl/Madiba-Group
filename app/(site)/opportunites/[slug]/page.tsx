import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { MapPin, Maximize2, Phone } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { FadeInUp } from "@/components/ui/FadeInUp";
import { PropertyStatutBadge, PropertyTypeBadge } from "@/components/ui/Badge";
import { ProjectMedia } from "@/components/ui/ProjectMedia";
import { ProjectGallery } from "@/app/(site)/projets/[slug]/_components/ProjectGallery";
import { PropertyForms } from "./_components/PropertyForms";
import { createServerClient } from "@/lib/supabase";
import { createAdminClient } from "@/lib/supabase";
import { getWhatsAppLink, truncate } from "@/lib/utils";
import type { Property } from "@/lib/types";
import {
  PROPERTIES_DATA,
  TYPE_LABELS,
  STATUT_LABELS,
  formatPropertyLocation,
  formatPropertyPrix,
  formatPrixMax,
  formatPrixPhrase,
  formatSuperficie,
  prixLabel,
} from "../_data";

// ─── Data helpers ──────────────────────────────────────────────────────────────

async function getProperty(slug: string): Promise<Property | null> {
  const fallback = PROPERTIES_DATA.find((p) => p.slug === slug) ?? null;
  try {
    const supabase = await createServerClient();
    const { data } = await supabase
      .from("properties")
      .select("*")
      .eq("slug", slug)
      .single();
    if (data) return data as Property;
  } catch {}
  return fallback;
}

async function getSimilarProperties(property: Property): Promise<Property[]> {
  try {
    const supabase = await createServerClient();
    const { data } = await supabase
      .from("properties")
      .select("*")
      .eq("type", property.type)
      .eq("city", property.city)
      .neq("slug", property.slug)
      .limit(3);
    if (data && data.length > 0) return data as Property[];
  } catch {}
  return PROPERTIES_DATA.filter(
    (p) => p.type === property.type && p.slug !== property.slug
  ).slice(0, 3);
}

// ─── Static params ─────────────────────────────────────────────────────────────

export async function generateStaticParams() {
  try {
    const supabase = createAdminClient();
    const { data } = await supabase.from("properties").select("slug");
    if (data && data.length > 0) return data.map(({ slug }) => ({ slug }));
  } catch {}
  return PROPERTIES_DATA.map(({ slug }) => ({ slug }));
}

export const dynamicParams = true;

// ─── Metadata ─────────────────────────────────────────────────────────────────

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const property = await getProperty(params.slug);
  if (!property) return { title: "Bien introuvable" };
  return {
    title: property.title,
    description: truncate(property.description, 160),
  };
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default async function PropertyDetailPage({ params }: { params: { slug: string } }) {
  const [property, similar] = await Promise.all([
    getProperty(params.slug),
    getProperty(params.slug).then((p) => (p ? getSimilarProperties(p) : [])),
  ]);
  if (!property) notFound();

  const where = formatPropertyLocation(property);
  const prixMax = formatPrixMax(property);
  const superficie = formatSuperficie(property);

  // Carte affichée seulement si la position est connue (coordonnées ou ville)
  const mapsUrl =
    property.lat && property.lng
      ? `https://maps.google.com/maps?q=${property.lat},${property.lng}&output=embed&z=15`
      : property.city
        ? `https://maps.google.com/maps?q=${encodeURIComponent(`${where}, Cameroun`)}&output=embed&z=13`
        : null;

  const whatsappMsg = `Bonjour, je suis intéressé(e) par ce bien : ${property.title}${where ? ` (${where})` : ""}. Prix : ${formatPrixPhrase(property)}. Merci de me recontacter.`;

  const chars = [
    { label: "Type", value: TYPE_LABELS[property.type] },
    { label: "Statut", value: STATUT_LABELS[property.statut] },
    { label: "Superficie", value: superficie },
    {
      label: property.prix_unite ? `Prix ${property.prix_unite}` : "Prix",
      value: `${prixLabel(property) === "Prix" ? "" : "Dès "}${formatPropertyPrix(property)}${
        prixMax ? ` — ${prixMax.charAt(0).toLowerCase()}${prixMax.slice(1)}` : ""
      }`,
    },
    ...(property.quartier ? [{ label: "Quartier", value: property.quartier }] : []),
    ...(property.city && property.city !== property.quartier ? [{ label: "Ville", value: property.city }] : []),
    { label: "Référence", value: property.id.split("-")[1]?.toUpperCase() ?? property.id.slice(0, 6).toUpperCase() },
    ...Object.entries(property.caracteristiques ?? {}).map(([k, v]) => ({
      label: k.charAt(0).toUpperCase() + k.slice(1).replace(/_/g, " "),
      value: String(v),
    })),
  ];

  return (
    <>
      <PageHero
        title={property.title}
        subtitle={property.tagline ?? [where, superficie].filter(Boolean).join(" · ")}
        breadcrumbs={[
          { label: "Accueil", href: "/" },
          { label: "Opportunités", href: "/opportunites" },
          { label: property.title },
        ]}
        image={property.cover_image}
      />

      {/* Gallery */}
      <ProjectGallery images={property.images} title={property.title} />

      {/* Price hero */}
      <section className="bg-navy py-10">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
            <div>
              <p className="text-white/50 text-xs uppercase tracking-[0.2em] mb-2">{prixLabel(property)}</p>
              <p className="font-cormorant text-4xl md:text-5xl font-bold text-gold leading-none">
                {formatPropertyPrix(property)}
              </p>
              {prixMax && <p className="text-white/60 text-sm mt-2">{prixMax}</p>}
            </div>
            <div className="flex flex-wrap gap-3 items-center">
              <PropertyTypeBadge type={property.type} />
              <PropertyStatutBadge statut={property.statut} />
              <span className="bg-white/10 text-white text-xs px-3 py-1.5 flex items-center gap-1.5">
                <Maximize2 size={12} aria-hidden="true" />
                {superficie}
              </span>
              {where && (
                <span className="bg-white/10 text-white text-xs px-3 py-1.5 flex items-center gap-1.5">
                  <MapPin size={12} aria-hidden="true" />
                  {where}
                </span>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Main content */}
      <section className="bg-white py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8 space-y-16">

          {/* Description + Characteristics */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
            {/* Description */}
            <FadeInUp className="lg:col-span-3">
              <h2 className="font-cormorant text-3xl font-bold text-navy mb-2">
                Description
              </h2>
              <div className="h-0.5 w-12 bg-gold mb-6" />
              {property.tagline && (
                <p className="font-cormorant text-2xl text-navy font-semibold mb-5">
                  {property.tagline}
                </p>
              )}
              <div className="space-y-4">
                {property.description
                  .split(/\n\s*\n/)
                  .filter((t) => t.trim())
                  .map((text, i) => (
                    <p key={i} className="text-gray-500 leading-relaxed">{text}</p>
                  ))}
              </div>
            </FadeInUp>

            {/* Characteristics table */}
            <FadeInUp delay={0.1} className="lg:col-span-2">
              <h2 className="font-cormorant text-3xl font-bold text-navy mb-2">
                Caractéristiques
              </h2>
              <div className="h-0.5 w-12 bg-gold mb-6" />
              <dl className="border border-gray-100 divide-y divide-gray-100">
                {chars.map(({ label, value }) => (
                  <div key={label} className="flex px-4 py-3 gap-4 text-sm">
                    <dt className="text-gray-400 w-32 shrink-0">{label}</dt>
                    <dd className="text-navy font-medium">{value}</dd>
                  </div>
                ))}
              </dl>
            </FadeInUp>
          </div>

          {/* Maps */}
          {mapsUrl && (
          <FadeInUp delay={0.05}>
            <h2 className="font-cormorant text-3xl font-bold text-navy mb-2">Localisation</h2>
            <div className="h-0.5 w-12 bg-gold mb-6" />
            <div className="relative w-full aspect-video bg-cream overflow-hidden">
              <iframe
                src={mapsUrl}
                title={`Localisation — ${property.title}`}
                className="absolute inset-0 w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <p className="text-gray-400 text-xs mt-2">
              <MapPin size={11} className="inline mr-1" aria-hidden="true" />
              {where}, Cameroun
            </p>
          </FadeInUp>
          )}

          {/* Two forms */}
          <FadeInUp delay={0.1}>
            <h2 className="font-cormorant text-3xl font-bold text-navy mb-2">
              Vous êtes intéressé(e) ?
            </h2>
            <div className="h-0.5 w-12 bg-gold mb-8" />
            <PropertyForms propertyId={property.id} propertyTitle={property.title} />
          </FadeInUp>

          {/* WhatsApp CTA */}
          <FadeInUp delay={0.15}>
            <div className="bg-navy p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
              <div>
                <p className="text-gold text-xs tracking-[0.25em] uppercase mb-2">Réponse immédiate</p>
                <p className="text-white font-cormorant text-2xl font-bold leading-tight max-w-md">
                  Préférez-vous nous parler directement de ce bien ?
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:items-end shrink-0">
                <a
                  href={getWhatsAppLink(whatsappMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#1fb959] text-white font-medium text-sm px-6 py-3.5 transition-colors duration-200 whitespace-nowrap"
                >
                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current shrink-0" aria-hidden="true">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Discuter sur WhatsApp
                </a>
                <a
                  href="tel:+237650606478"
                  className="flex items-center justify-center gap-2 border border-white/20 hover:border-gold text-white hover:text-gold text-sm px-6 py-3.5 transition-all duration-200"
                >
                  <Phone size={14} aria-hidden="true" /> +237 6 50 60 64 78
                </a>
              </div>
            </div>
          </FadeInUp>
        </div>
      </section>

      {/* Similar properties */}
      {similar.length > 0 && (
        <section className="bg-cream py-16 lg:py-20">
          <div className="container mx-auto px-4 lg:px-8">
            <FadeInUp>
              <h2 className="font-cormorant text-3xl font-bold text-navy mb-2">
                Biens similaires
              </h2>
              <div className="h-0.5 w-12 bg-gold mb-10" />
            </FadeInUp>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {similar.map((p) => (
                <FadeInUp key={p.id}>
                  <Link
                    href={`/opportunites/${p.slug}`}
                    className="group block bg-white border border-gray-100 hover:border-gold/30 hover:shadow-md transition-all duration-300 overflow-hidden"
                  >
                    <div className="relative aspect-[4/3] bg-navy overflow-hidden">
                      <ProjectMedia
                        src={p.cover_image}
                        alt={p.title}
                        sizes="(max-width: 640px) 100vw, 33vw"
                        hoverZoom
                      />
                      <div className="absolute top-3 left-3 z-10 flex gap-1.5">
                        <PropertyTypeBadge type={p.type} />
                        <PropertyStatutBadge statut={p.statut} />
                      </div>
                    </div>
                    <div className="p-5">
                      <h3 className="font-cormorant text-lg font-bold text-navy mb-1 group-hover:text-gold transition-colors line-clamp-2">
                        {p.title}
                      </h3>
                      {formatPropertyLocation(p) && (
                        <p className="text-gray-400 text-xs flex items-center gap-1 mb-2">
                          <MapPin size={10} aria-hidden="true" />
                          {formatPropertyLocation(p)}
                        </p>
                      )}
                      <p className="font-cormorant text-xl font-bold text-gold">
                        {prixLabel(p) !== "Prix" && (
                          <span className="text-gray-400 text-xs font-sans font-normal">Dès </span>
                        )}
                        {formatPropertyPrix(p)}
                      </p>
                    </div>
                  </Link>
                </FadeInUp>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
