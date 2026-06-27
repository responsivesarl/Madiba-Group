import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { CalendarDays, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FadeInUp } from "@/components/ui/FadeInUp";
import { CTASection } from "@/components/sections/CTASection";
import { createServerClient } from "@/lib/supabase";
import { formatDate, truncate } from "@/lib/utils";
import type { Article } from "@/lib/types";
import { ARTICLES_DATA, CATEGORY_LABELS, CATEGORY_COLORS } from "./_data";

export const metadata: Metadata = {
  title: "Actualités & Événements",
  description:
    "Dernières actualités, événements, communiqués et conseils immobiliers de Madiba Group SARL.",
};

const ITEMS_PER_PAGE = 9;

// ─── Data ─────────────────────────────────────────────────────────────────────

async function getArticles(
  category: string | undefined,
  page: number
): Promise<{ data: Article[]; total: number }> {
  const offset = (page - 1) * ITEMS_PER_PAGE;
  try {
    const supabase = await createServerClient();
    let query = supabase
      .from("articles")
      .select("*", { count: "exact" })
      .eq("published", true)
      .order("published_at", { ascending: false })
      .range(offset, offset + ITEMS_PER_PAGE - 1);
    if (category && category !== "all") query = query.eq("category", category);
    const { data, count } = await query;
    if (data && data.length > 0) return { data: data as Article[], total: count ?? 0 };
  } catch {
    // Supabase not yet available
  }
  let filtered = ARTICLES_DATA.filter((a) => a.published);
  if (category && category !== "all") filtered = filtered.filter((a) => a.category === category);
  return {
    data: filtered.slice(offset, offset + ITEMS_PER_PAGE),
    total: filtered.length,
  };
}

// ─── Category tabs ─────────────────────────────────────────────────────────────

const FILTERS = [
  { label: "Tous",        value: "all",        href: "/actualites" },
  { label: "Actualités",  value: "actualite",  href: "/actualites?category=actualite" },
  { label: "Événements",  value: "evenement",  href: "/actualites?category=evenement" },
  { label: "Communiqués", value: "communique", href: "/actualites?category=communique" },
  { label: "Conseils",    value: "conseil",    href: "/actualites?category=conseil" },
] as const;

function CategoryBadge({ category }: { category: Article["category"] }) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 text-xs font-semibold tracking-wide uppercase ${CATEGORY_COLORS[category]}`}
    >
      {CATEGORY_LABELS[category]}
    </span>
  );
}

// ─── Featured article ──────────────────────────────────────────────────────────

function FeaturedArticle({ article }: { article: Article }) {
  return (
    <FadeInUp>
      <article className="group grid grid-cols-1 lg:grid-cols-5 gap-0 bg-white border border-gray-100 hover:border-gold/30 hover:shadow-lg transition-all duration-300 overflow-hidden mb-10">
        {/* Image */}
        <Link
          href={`/actualites/${article.slug}`}
          className="relative lg:col-span-3 aspect-[16/9] lg:aspect-auto overflow-hidden bg-cream-dark block"
        >
          {article.cover_image && (
            <Image
              src={article.cover_image}
              alt={article.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 1024px) 100vw, 60vw"
              priority
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-navy/20" />
          <div className="absolute top-4 left-4">
            <CategoryBadge category={article.category} />
          </div>
        </Link>

        {/* Content */}
        <div className="lg:col-span-2 p-8 lg:p-10 flex flex-col justify-center">
          <div className="flex items-center gap-2 text-gray-400 text-xs mb-4">
            <CalendarDays size={12} aria-hidden="true" />
            <time dateTime={article.published_at}>{formatDate(article.published_at)}</time>
            <span className="text-gray-200">·</span>
            <span>{article.author}</span>
          </div>

          <Link href={`/actualites/${article.slug}`}>
            <h2 className="font-cormorant text-2xl lg:text-3xl font-bold text-navy mb-4 leading-tight group-hover:text-gold transition-colors">
              {article.title}
            </h2>
          </Link>

          <p className="text-gray-500 text-sm leading-relaxed mb-6 flex-1">
            {article.excerpt}
          </p>

          <Link
            href={`/actualites/${article.slug}`}
            className="inline-flex items-center gap-2 text-gold hover:text-gold-dark text-sm font-medium transition-colors"
          >
            Lire la suite
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </article>
    </FadeInUp>
  );
}

// ─── Article card ──────────────────────────────────────────────────────────────

function ArticleCard({ article, index }: { article: Article; index: number }) {
  return (
    <FadeInUp delay={index * 0.07}>
      <article className="group bg-white border border-gray-100 hover:border-gold/30 hover:shadow-md transition-all duration-300 overflow-hidden flex flex-col h-full">
        <Link
          href={`/actualites/${article.slug}`}
          className="block relative aspect-[16/9] overflow-hidden bg-cream-dark shrink-0"
        >
          {article.cover_image && (
            <Image
              src={article.cover_image}
              alt={article.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          )}
          <div className="absolute top-3 left-3">
            <CategoryBadge category={article.category} />
          </div>
        </Link>

        <div className="p-6 flex flex-col flex-1">
          <div className="flex items-center gap-2 text-gray-400 text-xs mb-3">
            <CalendarDays size={11} aria-hidden="true" />
            <time dateTime={article.published_at}>{formatDate(article.published_at)}</time>
          </div>

          <Link href={`/actualites/${article.slug}`}>
            <h2 className="font-cormorant text-xl font-bold text-navy mb-3 leading-tight group-hover:text-gold transition-colors line-clamp-2">
              {article.title}
            </h2>
          </Link>

          <p className="text-gray-500 text-sm leading-relaxed line-clamp-3 mb-5 flex-1">
            {truncate(article.excerpt, 140)}
          </p>

          <Link
            href={`/actualites/${article.slug}`}
            className="group/btn inline-flex items-center gap-2 text-gold hover:text-gold-dark text-sm font-medium transition-colors"
          >
            Lire la suite
            <ArrowRight size={13} className="transition-transform group-hover/btn:translate-x-1" aria-hidden="true" />
          </Link>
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
    return `/actualites?${params.toString()}`;
  };
  return (
    <nav className="flex items-center justify-center gap-2 mt-12" aria-label="Pagination">
      {page > 1 && (
        <Link href={buildUrl(page - 1)} className="flex items-center gap-1 px-4 py-2.5 border border-gray-200 hover:border-gold text-gray-600 hover:text-gold text-sm transition-all">
          <ChevronLeft size={14} /> Précédent
        </Link>
      )}
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
        <Link
          key={p}
          href={buildUrl(p)}
          aria-current={p === page ? "page" : undefined}
          className={`w-10 h-10 flex items-center justify-center text-sm font-medium border transition-all ${
            p === page ? "bg-gold border-gold text-white" : "border-gray-200 text-gray-600 hover:border-gold hover:text-gold"
          }`}
        >
          {p}
        </Link>
      ))}
      {page < totalPages && (
        <Link href={buildUrl(page + 1)} className="flex items-center gap-1 px-4 py-2.5 border border-gray-200 hover:border-gold text-gray-600 hover:text-gold text-sm transition-all">
          Suivant <ChevronRight size={14} />
        </Link>
      )}
    </nav>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default async function ActualitesPage({
  searchParams,
}: {
  searchParams: Record<string, string>;
}) {
  const currentCategory = searchParams.category ?? "all";
  const page = Math.max(1, parseInt(searchParams.page ?? "1", 10));
  const { data: articles, total } = await getArticles(
    currentCategory !== "all" ? currentCategory : undefined,
    page
  );
  const totalPages = Math.ceil(total / ITEMS_PER_PAGE);

  const featured = page === 1 && currentCategory === "all" ? articles[0] : null;
  const gridArticles = featured ? articles.slice(1) : articles;

  return (
    <>
      <PageHero
        title="Actualités & Événements"
        subtitle="Suivez l'actualité de Madiba Group, nos événements et nos conseils en immobilier."
        breadcrumbs={[
          { label: "Accueil", href: "/" },
          { label: "Actualités" },
        ]}
        image="/images/hero-2.jpg"
      />

      <section className="bg-white py-16 lg:py-24" aria-label="Articles">
        <div className="container mx-auto px-4 lg:px-8">
          {/* Filters + header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <FadeInUp>
              <SectionHeader
                title="Toutes nos publications"
                subtitle={`${total} article${total > 1 ? "s" : ""}`}
                align="left"
              />
            </FadeInUp>

            <FadeInUp delay={0.1}>
              <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filtrer par catégorie">
                {FILTERS.map(({ label, value, href }) => {
                  const isActive = currentCategory === value;
                  return (
                    <Link
                      key={value}
                      href={href}
                      role="tab"
                      aria-selected={isActive}
                      className={`px-4 py-2 text-sm font-medium tracking-[0.05em] transition-all duration-200 ${
                        isActive
                          ? "bg-gold text-white"
                          : "bg-white border border-gray-200 text-gray-600 hover:border-gold/50 hover:text-navy"
                      }`}
                    >
                      {label}
                    </Link>
                  );
                })}
              </div>
            </FadeInUp>
          </div>

          {articles.length === 0 ? (
            <FadeInUp>
              <div className="text-center py-20">
                <p className="font-cormorant text-2xl text-navy/40 mb-3">
                  Aucun article dans cette catégorie
                </p>
                <Link href="/actualites" className="text-gold text-sm font-medium hover:underline">
                  Voir toutes les actualités
                </Link>
              </div>
            </FadeInUp>
          ) : (
            <>
              {/* Featured article (page 1, all categories) */}
              {featured && <FeaturedArticle article={featured} />}

              {/* Grid */}
              {gridArticles.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                  {gridArticles.map((article, i) => (
                    <ArticleCard key={article.id} article={article} index={i} />
                  ))}
                </div>
              )}
            </>
          )}

          <Pagination page={page} totalPages={totalPages} searchParams={searchParams} />
        </div>
      </section>

      <CTASection />
    </>
  );
}
