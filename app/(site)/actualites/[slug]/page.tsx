import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, CalendarDays, Tag, UserRound } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { FadeInUp } from "@/components/ui/FadeInUp";
import { CTASection } from "@/components/sections/CTASection";
import { createServerClient, createAdminClient } from "@/lib/supabase";
import { formatDate, getWhatsAppLink, truncate } from "@/lib/utils";
import type { Article } from "@/lib/types";
import { ARTICLES_DATA, CATEGORY_COLORS, CATEGORY_LABELS } from "../_data";

// ─── Data ─────────────────────────────────────────────────────────────────────

async function getArticle(slug: string): Promise<Article | null> {
  const fallback = ARTICLES_DATA.find((a) => a.slug === slug && a.published) ?? null;
  try {
    const supabase = await createServerClient();
    const { data } = await supabase
      .from("articles")
      .select("*")
      .eq("slug", slug)
      .eq("published", true)
      .single();
    if (data) return data as Article;
  } catch {}
  return fallback;
}

async function getOtherArticles(excludeSlug: string): Promise<Article[]> {
  try {
    const supabase = await createServerClient();
    const { data } = await supabase
      .from("articles")
      .select("*")
      .eq("published", true)
      .neq("slug", excludeSlug)
      .order("published_at", { ascending: false })
      .limit(3);
    if (data && data.length > 0) return data as Article[];
  } catch {}
  return ARTICLES_DATA.filter((a) => a.published && a.slug !== excludeSlug)
    .sort((a, b) => b.published_at.localeCompare(a.published_at))
    .slice(0, 3);
}

export async function generateStaticParams() {
  try {
    const supabase = createAdminClient();
    const { data } = await supabase.from("articles").select("slug").eq("published", true);
    if (data && data.length > 0) return data.map(({ slug }) => ({ slug }));
  } catch {}
  return ARTICLES_DATA.filter((a) => a.published).map(({ slug }) => ({ slug }));
}

export const dynamicParams = true;

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const article = await getArticle(params.slug);
  if (!article) return { title: "Article introuvable" };
  return {
    title: article.title,
    description: truncate(article.excerpt, 160),
    openGraph: {
      title: article.title,
      description: truncate(article.excerpt, 160),
      type: "article",
      publishedTime: article.published_at,
      images: article.cover_image ? [article.cover_image] : undefined,
    },
  };
}

// ─── Rendu du contenu (texte brut saisi dans l'admin) ─────────────────────────
// Blocs séparés par une ligne vide.
//   "## Titre"  → intertitre
//   "- élément" → liste à puces (lignes consécutives)
//   sinon       → paragraphe

function ArticleBody({ content }: { content: string }) {
  const blocks = content
    .replace(/\r\n/g, "\n")
    .split(/\n\s*\n/)
    .map((b) => b.trim())
    .filter(Boolean);

  return (
    <div className="space-y-5">
      {blocks.map((block, i) => {
        if (block.startsWith("## ")) {
          return (
            <h2 key={i} className="font-cormorant text-2xl md:text-3xl font-bold text-navy pt-4">
              {block.slice(3)}
            </h2>
          );
        }
        const lines = block.split("\n");
        if (lines.every((l) => l.trim().startsWith("- "))) {
          return (
            <ul key={i} className="space-y-2.5 pl-1">
              {lines.map((l, j) => (
                <li key={j} className="flex gap-3 text-gray-600 leading-relaxed">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-gold" aria-hidden="true" />
                  <span>{l.trim().slice(2)}</span>
                </li>
              ))}
            </ul>
          );
        }
        return (
          <p key={i} className="text-gray-600 leading-relaxed">
            {lines.join(" ")}
          </p>
        );
      })}
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default async function ArticlePage({ params }: { params: { slug: string } }) {
  const [article, others] = await Promise.all([
    getArticle(params.slug),
    getOtherArticles(params.slug),
  ]);
  if (!article) notFound();

  const shareMsg = `${article.title} — à lire sur le blog de Madiba Group`;

  return (
    <>
      <PageHero
        title={article.title}
        breadcrumbs={[
          { label: "Accueil", href: "/" },
          { label: "Blog", href: "/actualites" },
          { label: CATEGORY_LABELS[article.category] },
        ]}
        image={article.cover_image}
      />

      <article className="bg-white py-14 lg:py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto">
            {/* Meta */}
            <FadeInUp>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-gray-400 mb-8">
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 text-xs font-semibold tracking-wide uppercase ${CATEGORY_COLORS[article.category]}`}
                >
                  {CATEGORY_LABELS[article.category]}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays size={14} aria-hidden="true" />
                  <time dateTime={article.published_at}>{formatDate(article.published_at)}</time>
                </span>
                {article.author && (
                  <span className="inline-flex items-center gap-1.5">
                    <UserRound size={14} aria-hidden="true" />
                    {article.author}
                  </span>
                )}
              </div>
            </FadeInUp>

            {/* Cover */}
            {article.cover_image && (
              <FadeInUp delay={0.05}>
                <div className="relative aspect-[16/9] overflow-hidden bg-cream-dark mb-10">
                  <Image
                    src={article.cover_image}
                    alt={article.title}
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 768px"
                  />
                </div>
              </FadeInUp>
            )}

            {/* Chapeau */}
            <FadeInUp delay={0.1}>
              <p className="font-cormorant text-xl md:text-2xl text-navy leading-snug border-l-2 border-gold pl-5 mb-10">
                {article.excerpt}
              </p>
            </FadeInUp>

            {/* Contenu */}
            {article.content?.trim() && (
              <FadeInUp delay={0.15}>
                <ArticleBody content={article.content} />
              </FadeInUp>
            )}

            {/* Tags + partage */}
            <div className="mt-12 pt-8 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
              {article.tags?.length > 0 ? (
                <div className="flex flex-wrap items-center gap-2">
                  <Tag size={14} className="text-gold" aria-hidden="true" />
                  {article.tags.map((t) => (
                    <span key={t} className="bg-cream text-navy/70 text-xs px-2.5 py-1">
                      {t}
                    </span>
                  ))}
                </div>
              ) : (
                <span />
              )}
              <a
                href={getWhatsAppLink(shareMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1fb959] text-white text-sm font-medium px-5 py-2.5 transition-colors shrink-0"
              >
                Une question ? Écrivez-nous sur WhatsApp
              </a>
            </div>

            <Link
              href="/actualites"
              className="mt-10 inline-flex items-center gap-2 text-gold hover:text-gold-dark text-sm font-medium transition-colors"
            >
              <ArrowLeft size={14} aria-hidden="true" />
              Retour au blog
            </Link>
          </div>
        </div>
      </article>

      {/* Autres articles */}
      {others.length > 0 && (
        <section className="bg-cream py-16 lg:py-20" aria-label="Autres articles">
          <div className="container mx-auto px-4 lg:px-8">
            <FadeInUp>
              <h2 className="font-cormorant text-3xl font-bold text-navy mb-2">À lire aussi</h2>
              <div className="h-0.5 w-12 bg-gold mb-10" />
            </FadeInUp>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {others.map((a) => (
                <FadeInUp key={a.id}>
                  <Link
                    href={`/actualites/${a.slug}`}
                    className="group flex flex-col h-full bg-white border border-gray-100 hover:border-gold/30 hover:shadow-md transition-all duration-300 overflow-hidden"
                  >
                    <div className="relative aspect-[16/9] bg-cream-dark overflow-hidden">
                      {a.cover_image && (
                        <Image
                          src={a.cover_image}
                          alt={a.title}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        />
                      )}
                    </div>
                    <div className="p-5 flex flex-col flex-1">
                      <p className="text-gray-400 text-xs mb-2">{formatDate(a.published_at)}</p>
                      <h3 className="font-cormorant text-lg font-bold text-navy leading-snug group-hover:text-gold transition-colors line-clamp-2 mb-3">
                        {a.title}
                      </h3>
                      <span className="mt-auto inline-flex items-center gap-1.5 text-gold text-sm font-medium">
                        Lire l&apos;article
                        <ArrowRight size={13} aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </FadeInUp>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTASection />
    </>
  );
}
