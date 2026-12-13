import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, ArrowRight, Expand } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FadeInUp } from "@/components/ui/FadeInUp";
import { ProjectBadge } from "@/components/ui/Badge";
import { ProjectMedia } from "@/components/ui/ProjectMedia";
import { CTASection } from "@/components/sections/CTASection";
import { createServerClient } from "@/lib/supabase";
import { formatPrix } from "@/lib/utils";
import type { Project } from "@/lib/types";
import { PROJECTS_DATA, STATUS_LABELS, formatLocation } from "./_data";

export const metadata: Metadata = {
  title: "Nos Projets",
  description:
    "Découvrez les programmes immobiliers de Madiba Group à Douala : résidences, lotissements et villas en cours, livrés ou à venir.",
};

// ─── Data ─────────────────────────────────────────────────────────────────────

async function getProjects(status?: string): Promise<Project[]> {
  try {
    const supabase = await createServerClient();
    let query = supabase.from("projects").select("*").order("featured", { ascending: false });
    if (status && status !== "all") query = query.eq("status", status);
    const { data } = await query;
    if (data && data.length > 0) return data as Project[];
  } catch {
    // Supabase not yet available
  }
  if (!status || status === "all") return PROJECTS_DATA;
  return PROJECTS_DATA.filter((p) => p.status === status);
}

// ─── Filter tabs ──────────────────────────────────────────────────────────────

const FILTERS = [
  { label: "Tous",     value: "all",     href: "/projets" },
  { label: "En cours", value: "en_cours", href: "/projets?status=en_cours" },
  { label: "Livrés",   value: "livre",    href: "/projets?status=livre" },
  { label: "À venir",  value: "a_venir",  href: "/projets?status=a_venir" },
] as const;

function FilterTabs({ current }: { current: string }) {
  return (
    <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filtrer par statut">
      {FILTERS.map(({ label, value, href }) => {
        const isActive = current === value;
        return (
          <Link
            key={value}
            href={href}
            role="tab"
            aria-selected={isActive}
            className={`px-5 py-2.5 text-sm font-medium tracking-[0.05em] transition-all duration-200 ${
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
  );
}

// ─── Project card ─────────────────────────────────────────────────────────────

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const where = formatLocation(project);

  return (
    <FadeInUp delay={index * 0.08}>
      <article className="group bg-white border border-gray-100 hover:border-gold/30 hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col h-full">
        <Link
          href={`/projets/${project.slug}`}
          className="block relative aspect-[4/5] overflow-hidden bg-navy shrink-0"
          aria-label={`Voir le projet ${project.title}`}
        >
          <ProjectMedia
            src={project.cover_image}
            alt={project.title}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            hoverZoom
          />

          <div className="absolute top-4 left-4 z-10">
            <ProjectBadge status={project.status} />
          </div>

          <span className="absolute bottom-4 right-4 z-10 inline-flex items-center gap-1.5 bg-navy/80 backdrop-blur-sm text-white text-[11px] uppercase tracking-wider px-3 py-1.5 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
            <Expand size={12} aria-hidden="true" />
            Découvrir
          </span>
        </Link>

        <div className="p-6 flex flex-col flex-1">
          <Link href={`/projets/${project.slug}`}>
            <h2 className="font-cormorant text-2xl font-bold text-navy leading-tight group-hover:text-gold transition-colors">
              {project.title}
            </h2>
          </Link>

          {project.tagline && (
            <p className="text-gold text-sm italic mt-1">{project.tagline}</p>
          )}

          {where && (
            <div className="flex items-center gap-1.5 text-gray-400 text-sm mt-2">
              <MapPin size={12} aria-hidden="true" />
              <span>{where}</span>
            </div>
          )}

          {project.short_description && (
            <p className="text-gray-500 text-sm leading-relaxed line-clamp-3 mt-4 mb-5 flex-1">
              {project.short_description}
            </p>
          )}

          {project.prix_a_partir > 0 && (
            <div className="mb-5 border-l-2 border-gold pl-3">
              <p className="text-gray-400 text-[10px] uppercase tracking-wider">À partir de</p>
              <p className="text-navy font-cormorant text-xl font-bold leading-tight">
                {formatPrix(project.prix_a_partir)}
                {project.prix_suffix && (
                  <span className="text-gray-400 text-sm font-sans font-normal"> {project.prix_suffix}</span>
                )}
              </p>
            </div>
          )}

          {project.status === "en_cours" && project.progress_percent > 0 && (
            <div className="mb-5">
              <div className="flex justify-between text-xs mb-1.5">
                <span className="text-gray-400 uppercase tracking-wider">Avancement</span>
                <span className="text-gold font-medium">{project.progress_percent}%</span>
              </div>
              <div className="h-1.5 bg-gray-100 overflow-hidden">
                <div
                  className="h-full bg-gold"
                  style={{ width: `${project.progress_percent}%` }}
                  role="progressbar"
                  aria-valuenow={project.progress_percent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                />
              </div>
            </div>
          )}

          <Link
            href={`/projets/${project.slug}`}
            className="group/btn mt-auto inline-flex items-center gap-2 text-gold hover:text-gold-dark text-sm font-medium transition-colors"
          >
            Voir le détail
            <ArrowRight size={14} className="transition-transform group-hover/btn:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </article>
    </FadeInUp>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default async function ProjetsPage({
  searchParams,
}: {
  searchParams: { status?: string };
}) {
  const currentStatus = searchParams.status ?? "all";
  const projects = await getProjects(currentStatus);

  return (
    <>
      <PageHero
        title="Nos Projets"
        subtitle="De la parcelle viabilisée à la résidence clé en main — découvrez nos réalisations à Douala."
        breadcrumbs={[{ label: "Accueil", href: "/" }, { label: "Nos Projets" }]}
        image="/images/hero-1.jpg"
      />

      <section className="bg-white py-16 lg:py-24" aria-label="Liste des projets">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <FadeInUp>
              <SectionHeader
                title="Tous nos programmes"
                subtitle={`${projects.length} projet${projects.length > 1 ? "s" : ""} ${
                  currentStatus === "all"
                    ? "au total"
                    : STATUS_LABELS[currentStatus as Project["status"]]?.toLowerCase() ?? ""
                }`}
                align="left"
              />
            </FadeInUp>
            <FadeInUp delay={0.1}>
              <FilterTabs current={currentStatus} />
            </FadeInUp>
          </div>

          {projects.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {projects.map((project, i) => (
                <ProjectCard key={project.id} project={project} index={i} />
              ))}
            </div>
          ) : (
            <FadeInUp>
              <div className="text-center py-20">
                <p className="font-cormorant text-2xl text-navy/40 mb-3">
                  Aucun projet dans cette catégorie
                </p>
                <Link href="/projets" className="text-gold text-sm font-medium hover:underline">
                  Voir tous les projets
                </Link>
              </div>
            </FadeInUp>
          )}
        </div>
      </section>

      <CTASection />
    </>
  );
}
