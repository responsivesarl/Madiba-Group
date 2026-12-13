import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Check, Download, MapPin, Home, Users, Wallet } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { FadeInUp } from "@/components/ui/FadeInUp";
import { ProjectBadge } from "@/components/ui/Badge";
import { ProjectGallery } from "./_components/ProjectGallery";
import { InterestForm } from "./_components/InterestForm";
import { createServerClient } from "@/lib/supabase";
import { createAdminClient } from "@/lib/supabase";
import { formatPrix } from "@/lib/utils";
import type { Project } from "@/lib/types";
import { PROJECTS_DATA, STATUS_LABELS, formatLocation } from "../_data";
import { ProjectMedia } from "@/components/ui/ProjectMedia";

// ─── Data helpers ──────────────────────────────────────────────────────────────

async function getProject(slug: string): Promise<Project | null> {
  const fallback = PROJECTS_DATA.find((p) => p.slug === slug) ?? null;
  try {
    const supabase = await createServerClient();
    const { data } = await supabase.from("projects").select("*").eq("slug", slug).single();
    if (data) return data as Project;
  } catch {}
  return fallback;
}

async function getOtherProjects(excludeSlug: string): Promise<Project[]> {
  try {
    const supabase = await createServerClient();
    const { data } = await supabase
      .from("projects")
      .select("*")
      .neq("slug", excludeSlug)
      .limit(3);
    if (data && data.length > 0) return data as Project[];
  } catch {}
  return PROJECTS_DATA.filter((p) => p.slug !== excludeSlug).slice(0, 3);
}

// ─── Static params ─────────────────────────────────────────────────────────────

export async function generateStaticParams() {
  try {
    const supabase = createAdminClient();
    const { data } = await supabase.from("projects").select("slug");
    if (data && data.length > 0) return data.map(({ slug }) => ({ slug }));
  } catch {}
  return PROJECTS_DATA.map(({ slug }) => ({ slug }));
}

export const dynamicParams = true;

// ─── Metadata ─────────────────────────────────────────────────────────────────

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const project = await getProject(params.slug);
  if (!project) return { title: "Projet introuvable" };
  return {
    title: project.title,
    description: project.short_description ?? project.description.slice(0, 160),
  };
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default async function ProjectDetailPage({ params }: { params: { slug: string } }) {
  const [project, others] = await Promise.all([
    getProject(params.slug),
    getOtherProjects(params.slug),
  ]);
  if (!project) notFound();

  const where = formatLocation(project);
  const mapsUrl = project.lat && project.lng
    ? `https://maps.google.com/maps?q=${project.lat},${project.lng}&output=embed&z=15`
    : where
      ? `https://maps.google.com/maps?q=${encodeURIComponent(`${where}, Cameroun`)}&output=embed&z=15`
      : null;

  const prixLabel = project.prix_a_partir > 0
    ? `${formatPrix(project.prix_a_partir)}${project.prix_suffix ? ` ${project.prix_suffix}` : ""}`
    : null;

  const stats = [
    project.surface_totale > 0 && {
      icon: Home, label: "Surface totale", value: `${project.surface_totale.toLocaleString("fr-FR")} m²`,
    },
    project.nombre_logements > 0 && {
      icon: Users, label: "Logements", value: `${project.nombre_logements} unités`,
    },
    where && { icon: MapPin, label: "Localisation", value: where },
    prixLabel && { icon: Wallet, label: "À partir de", value: prixLabel },
    {
      label: "Statut",
      value: STATUS_LABELS[project.status],
      badge: <ProjectBadge status={project.status} />,
    },
  ].filter(Boolean) as {
    icon?: typeof Home; label: string; value: string; badge?: React.ReactNode;
  }[];

  const keyPoints = project.highlights?.length
    ? project.highlights
    : [
        project.surface_totale > 0 && `${project.surface_totale.toLocaleString("fr-FR")} m² de surface totale`,
        project.nombre_logements > 0 && `${project.nombre_logements} unités`,
        where,
        prixLabel ? `À partir de ${prixLabel}` : "Prix sur demande",
      ].filter(Boolean) as string[];

  const paragraphs = project.description.split(/\n\s*\n/).filter((t) => t.trim());

  return (
    <>
      <PageHero
        title={project.title}
        subtitle={project.tagline ?? project.short_description ?? where ?? undefined}
        breadcrumbs={[
          { label: "Accueil", href: "/" },
          { label: "Nos Projets", href: "/projets" },
          { label: project.title },
        ]}
        image={project.cover_image}
      />

      {/* Gallery */}
      <ProjectGallery images={project.images} title={project.title} />

      {/* Stats bar */}
      <section className="bg-navy py-10">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-wrap justify-center gap-x-12 gap-y-6 md:gap-x-20 text-center">
            {stats.map(({ icon: Icon, label, value, badge }) => (
              <div key={label} className="flex flex-col items-center gap-2 min-w-[8rem]">
                {Icon && <Icon size={20} className="text-gold" aria-hidden="true" />}
                <p className="text-white/50 text-xs uppercase tracking-wider">{label}</p>
                {badge ?? <p className="text-white font-cormorant text-lg font-bold">{value}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main content */}
      <section className="bg-white py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-16">

            {/* Left: description + maps */}
            <div className="lg:col-span-2 space-y-12">

              {/* Progress (en_cours only) */}
              {project.status === "en_cours" && project.progress_percent > 0 && (
                <FadeInUp>
                  <div className="bg-cream p-6">
                    <div className="flex justify-between items-center mb-3">
                      <p className="font-cormorant text-xl font-bold text-navy">
                        Avancement du chantier
                      </p>
                      <span className="text-gold font-bold text-2xl font-cormorant">
                        {project.progress_percent}%
                      </span>
                    </div>
                    <div className="h-3 bg-white overflow-hidden">
                      <div
                        className="h-full bg-gold relative"
                        style={{ width: `${project.progress_percent}%` }}
                        role="progressbar"
                        aria-valuenow={project.progress_percent}
                        aria-valuemin={0}
                        aria-valuemax={100}
                      >
                        <div className="absolute right-0 top-0 bottom-0 w-1 bg-gold-dark" />
                      </div>
                    </div>
                    <p className="text-gray-400 text-xs mt-2 uppercase tracking-wider">
                      En cours de construction
                    </p>
                  </div>
                </FadeInUp>
              )}

              {/* Description */}
              <FadeInUp delay={0.05}>
                <div>
                  <h2 className="font-cormorant text-3xl font-bold text-navy mb-2">
                    Description du projet
                  </h2>
                  <div className="h-0.5 w-12 bg-gold mb-6" />
                  {project.tagline && (
                    <p className="font-cormorant text-2xl text-navy font-semibold mb-5">
                      {project.tagline}
                    </p>
                  )}
                  <div className="space-y-4">
                    {paragraphs.map((text, i) => (
                      <p key={i} className="text-gray-500 leading-relaxed">{text}</p>
                    ))}
                  </div>

                  {prixLabel && (
                    <div className="mt-6 flex flex-wrap items-baseline gap-3">
                      <span className="text-gray-400 text-sm">Prix à partir de</span>
                      <span className="font-cormorant text-2xl font-bold text-gold">
                        {prixLabel}
                      </span>
                    </div>
                  )}
                </div>
              </FadeInUp>

              {/* Maps embed */}
              {mapsUrl && (
              <FadeInUp delay={0.1}>
                <div>
                  <h2 className="font-cormorant text-3xl font-bold text-navy mb-2">Localisation</h2>
                  <div className="h-0.5 w-12 bg-gold mb-6" />
                  <div className="relative w-full aspect-video bg-cream overflow-hidden">
                    <iframe
                      src={mapsUrl}
                      title={`Localisation — ${project.title}`}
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
                </div>
              </FadeInUp>
              )}
            </div>

            {/* Right: form + brochure */}
            <aside className="lg:col-span-1">
              <div className="space-y-6 lg:sticky lg:top-24">

                {/* Interest form */}
                <div className="border border-gray-100 p-7">
                  <h2 className="font-cormorant text-2xl font-bold text-navy mb-2">
                    Je suis intéressé(e)
                  </h2>
                  <div className="h-0.5 w-8 bg-gold mb-6" />
                  <InterestForm
                    projectId={project.id}
                    projectTitle={project.title}
                  />
                </div>

                {/* Brochure download */}
                {project.brochure_url && (
                  <a
                    href={project.brochure_url}
                    download
                    className="flex items-center justify-center gap-3 bg-cream hover:bg-cream-dark border border-gold/20 hover:border-gold/50 text-navy font-medium text-sm px-6 py-4 w-full transition-all duration-200"
                  >
                    <Download size={16} className="text-gold" aria-hidden="true" />
                    Télécharger la brochure (PDF)
                  </a>
                )}

                {/* Key features */}
                <div className="bg-navy p-7">
                  <p className="text-gold text-xs tracking-[0.25em] uppercase mb-4">
                    Points clés
                  </p>
                  <ul className="space-y-3">
                    {keyPoints.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-white/70">
                        <Check size={13} className="text-gold shrink-0 mt-0.5" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Other projects */}
      {others.length > 0 && (
        <section className="bg-cream py-16 lg:py-20">
          <div className="container mx-auto px-4 lg:px-8">
            <FadeInUp>
              <h2 className="font-cormorant text-3xl font-bold text-navy mb-2">
                Autres projets
              </h2>
              <div className="h-0.5 w-12 bg-gold mb-10" />
            </FadeInUp>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {others.map((p) => (
                <FadeInUp key={p.id}>
                  <Link
                    href={`/projets/${p.slug}`}
                    className="group block bg-white border border-gray-100 hover:border-gold/30 hover:shadow-md transition-all duration-300 overflow-hidden"
                  >
                    <div className="relative aspect-[4/3] bg-navy overflow-hidden">
                      <ProjectMedia
                        src={p.cover_image}
                        alt={p.title}
                        sizes="(max-width: 640px) 100vw, 33vw"
                        hoverZoom
                      />
                      <div className="absolute top-3 left-3 z-10">
                        <ProjectBadge status={p.status} />
                      </div>
                    </div>
                    <div className="p-5">
                      <h3 className="font-cormorant text-lg font-bold text-navy mb-1 group-hover:text-gold transition-colors">
                        {p.title}
                      </h3>
                      {formatLocation(p) && (
                        <p className="text-gray-400 text-xs flex items-center gap-1">
                          <MapPin size={10} aria-hidden="true" />
                          {formatLocation(p)}
                        </p>
                      )}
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
