import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { MapPin, Maximize2, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FadeInUp } from "@/components/ui/FadeInUp";
import { PropertyStatutBadge, PropertyTypeBadge } from "@/components/ui/Badge";
import { ProjectMedia } from "@/components/ui/ProjectMedia";
import { CTASection } from "@/components/sections/CTASection";
import { createServerClient } from "@/lib/supabase";
import { getWhatsAppLink, truncate } from "@/lib/utils";
import type { Property } from "@/lib/types";
import {
  PROPERTIES_DATA,
  QUARTIERS,
  formatPropertyLocation,
  formatPropertyPrix,
  formatPrixMax,
  formatPrixPhrase,
  formatSuperficie,
  prixLabel,
} from "./_data";
import { PropertyFilters } from "./_components/PropertyFilters";

export const metadata: Metadata = {
  title: "Nos Opportunités Immobilières",
  description:
    "Terrains, appartements, villas et bureaux disponibles à Douala — découvrez les opportunités immobilières de Madiba Group.",
};

const ITEMS_PER_PAGE = 9;

// ─── Data ─────────────────────────────────────────────────────────────────────

type Filters = { type?: string; quartier?: string; statut?: string; q?: string };

async function getProperties(
  filters: Filters,
  page: number
): Promise<{ data: Property[]; total: number }> {
  const offset = (page - 1) * ITEMS_PER_PAGE;

  try {
    const supabase = await createServerClient();
    let query = supabase
      .from("properties")
      .select("*", { count: "exact" })
      .order("featured", { ascending: false })
      .range(offset, offset + ITEMS_PER_PAGE - 1);
    if (filters.type) query = query.eq("type", filters.type);
    if (filters.quartier) query = query.eq("quartier", filters.quartier);
    if (filters.statut) query = query.eq("statut", filters.statut);
    if (filters.q) query = query.ilike("title", `%${filters.q}%`);
    const { data, count } = await query;
    if (data && data.length > 0) return { data: data as Property[], total: count ?? 0 };
  } catch {
    // Supabase not yet available
  }

  let filtered = PROPERTIES_DATA;
  if (filters.type) filtered = filtered.filter((p) => p.type === filters.type);
  if (filters.quartier) filtered = filtered.filter((p) => p.quartier === filters.quartier);
  if (filters.statut) filtered = filtered.filter((p) => p.statut === filters.statut);
  if (filters.q) {
    const q = filters.q.toLowerCase();
    filtered = filtered.filter(
      (p) => p.title.toLowerCase().includes(q) || p.location.toLowerCase().includes(q)
    );
  }
  return {
    data: filtered.slice(offset, offset + ITEMS_PER_PAGE),
    total: filtered.length,
  };
}

// ─── Property card ─────────────────────────────────────────────────────────────

function PropertyCard({ property, index }: { property: Property; index: number }) {
  const where = formatPropertyLocation(property);
  const prixMax = formatPrixMax(property);
  const msg = `Bonjour, je suis intéressé(e) par ce bien : ${property.title}${where ? ` (${where})` : ""}. Prix : ${formatPrixPhrase(property)}. Merci de me recontacter.`;

  return (
    <FadeInUp delay={index * 0.06}>
      <article className="group bg-white border border-gray-100 hover:border-gold/30 hover:shadow-md transition-all duration-300 overflow-hidden flex flex-col h-full">
        {/* Image */}
        <Link
          href={`/opportunites/${property.slug}`}
          className="block relative aspect-[4/5] overflow-hidden bg-navy shrink-0"
          aria-label={`Voir le bien ${property.title}`}
        >
          <ProjectMedia
            src={property.cover_image}
            alt={property.title}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            hoverZoom
          />

          {/* Badges */}
          <div className="absolute top-3 left-3 z-10 flex flex-col items-start gap-1.5">
            <PropertyTypeBadge type={property.type} />
            <PropertyStatutBadge statut={property.statut} />
          </div>

          {/* Surface */}
          <div className="absolute bottom-3 right-3 z-10 bg-navy/80 backdrop-blur-sm text-white text-xs px-2.5 py-1.5 flex items-center gap-1.5">
            <Maximize2 size={11} aria-hidden="true" />
            {formatSuperficie(property)}
          </div>
        </Link>

        {/* Body */}
        <div className="p-5 flex flex-col flex-1">
          <Link href={`/opportunites/${property.slug}`}>
            <h2 className="font-cormorant text-lg font-bold text-navy mb-1.5 leading-tight group-hover:text-gold transition-colors line-clamp-2">
              {property.title}
            </h2>
          </Link>

          {where && (
            <div className="flex items-center gap-1.5 text-gray-400 text-xs mb-3">
              <MapPin size={11} aria-hidden="true" />
              <span>{where}</span>
            </div>
          )}

          <p className="text-gray-500 text-sm leading-relaxed line-clamp-3 mb-4 flex-1">
            {property.tagline ?? truncate(property.description, 120)}
          </p>

          {/* Price */}
          <div className="border-t border-gray-100 pt-4 flex items-end justify-between gap-3">
            <div className="min-w-0">
              <p className="text-gray-400 text-[10px] uppercase tracking-wider">{prixLabel(property)}</p>
              <p className="font-cormorant text-xl font-bold text-gold leading-tight">
                {formatPropertyPrix(property)}
              </p>
              {prixMax && <p className="text-gray-400 text-xs mt-0.5">{prixMax}</p>}
            </div>
            <div className="flex items-center gap-3 shrink-0">
              {/* WhatsApp icon */}
              <a
                href={getWhatsAppLink(msg)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contacter via WhatsApp"
                className="w-9 h-9 bg-[#25D366] flex items-center justify-center text-white hover:bg-[#1fb959] transition-colors shrink-0"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </a>
              {/* Details link */}
              <Link
                href={`/opportunites/${property.slug}`}
                className="flex items-center gap-1.5 text-gold hover:text-gold-dark text-xs font-medium transition-colors"
              >
                Voir détails
                <ArrowRight size={12} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </article>
    </FadeInUp>
  );
}

// ─── Pagination ────────────────────────────────────────────────────────────────

function Pagination({
  page,
  totalPages,
  searchParams,
}: {
  page: number;
  totalPages: number;
  searchParams: Record<string, string>;
}) {
  if (totalPages <= 1) return null;

  const buildUrl = (p: number) => {
    const params = new URLSearchParams(searchParams);
    params.set("page", String(p));
    return `/opportunites?${params.toString()}`;
  };

  return (
    <nav className="flex items-center justify-center gap-2 mt-12" aria-label="Pagination">
      {page > 1 && (
        <Link
          href={buildUrl(page - 1)}
          className="flex items-center gap-1 px-4 py-2.5 border border-gray-200 hover:border-gold text-gray-600 hover:text-gold text-sm transition-all"
        >
          <ChevronLeft size={14} /> Précédent
        </Link>
      )}
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
        <Link
          key={p}
          href={buildUrl(p)}
          aria-current={p === page ? "page" : undefined}
          className={`w-10 h-10 flex items-center justify-center text-sm font-medium border transition-all ${
            p === page
              ? "bg-gold border-gold text-white"
              : "border-gray-200 text-gray-600 hover:border-gold hover:text-gold"
          }`}
        >
          {p}
        </Link>
      ))}
      {page < totalPages && (
        <Link
          href={buildUrl(page + 1)}
          className="flex items-center gap-1 px-4 py-2.5 border border-gray-200 hover:border-gold text-gray-600 hover:text-gold text-sm transition-all"
        >
          Suivant <ChevronRight size={14} />
        </Link>
      )}
    </nav>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default async function OpportunitesPage({
  searchParams,
}: {
  searchParams: Record<string, string>;
}) {
  const page = Math.max(1, parseInt(searchParams.page ?? "1", 10));
  const filters: Filters = {
    type: searchParams.type,
    quartier: searchParams.quartier,
    statut: searchParams.statut,
    q: searchParams.q,
  };

  const { data: properties, total } = await getProperties(filters, page);
  const totalPages = Math.ceil(total / ITEMS_PER_PAGE);

  return (
    <>
      <PageHero
        title="Nos Opportunités Immobilières"
        subtitle="Terrains, appartements, villas et bureaux — trouvez le bien qui correspond à votre projet."
        breadcrumbs={[
          { label: "Accueil", href: "/" },
          { label: "Opportunités Immobilières" },
        ]}
        image="/images/hero-3.jpg"
      />

      <section className="bg-white py-16 lg:py-24" aria-label="Catalogue des biens">
        <div className="container mx-auto px-4 lg:px-8">
          {/* Filters — wrapped in Suspense for useSearchParams */}
          <Suspense fallback={<div className="h-20 bg-cream animate-pulse mb-10" />}>
            <PropertyFilters quartiers={QUARTIERS} />
          </Suspense>

          {/* Header */}
          <FadeInUp>
            <SectionHeader
              title="Biens disponibles"
              subtitle={`${total} bien${total > 1 ? "s" : ""} trouvé${total > 1 ? "s" : ""}${
                Object.values(filters).some(Boolean) ? " pour votre recherche" : " au total"
              }`}
              align="left"
            />
          </FadeInUp>

          {/* Grid */}
          {properties.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mt-8">
              {properties.map((property, i) => (
                <PropertyCard key={property.id} property={property} index={i} />
              ))}
            </div>
          ) : (
            <FadeInUp>
              <div className="text-center py-20">
                <p className="font-cormorant text-2xl text-navy/40 mb-3">
                  Aucun bien trouvé pour cette recherche
                </p>
                <Link
                  href="/opportunites"
                  className="text-gold text-sm font-medium hover:underline"
                >
                  Réinitialiser les filtres
                </Link>
              </div>
            </FadeInUp>
          )}

          <Pagination page={page} totalPages={totalPages} searchParams={searchParams} />
        </div>
      </section>

      <CTASection />
    </>
  );
}
