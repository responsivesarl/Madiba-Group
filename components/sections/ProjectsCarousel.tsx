"use client";

import "swiper/css";
import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import Link from "next/link";
import { ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import type { Project } from "@/lib/types";
import { Badge } from "@/components/ui/Badge";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FadeInUp } from "@/components/ui/FadeInUp";
import { ProjectMedia } from "@/components/ui/ProjectMedia";
import { formatPrix } from "@/lib/utils";
import { PROJECTS_DATA, formatLocation } from "@/app/(site)/projets/_data";

// ─── Fallback : projets du site (utilisés tant que Supabase est vide) ───────

// ─── Project card ─────────────────────────────────────────────────────────────

function ProjectCard({ project: p }: { project: Project }) {
  return (
    <div className="group bg-navy-light overflow-hidden h-full flex flex-col">
      {/* Image */}
      <Link
        href={`/projets/${p.slug}`}
        className="block relative aspect-[4/5] overflow-hidden flex-shrink-0"
        aria-label={`Voir le projet ${p.title}`}
      >
        <ProjectMedia
          src={p.cover_image}
          alt={p.title}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          hoverZoom
        />
        <div className="absolute top-4 left-4 z-10">
          <Badge variant={p.status} />
        </div>
      </Link>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-cormorant text-xl font-bold text-white mb-1">
          {p.title}
        </h3>
        {p.tagline && <p className="text-gold/80 text-sm italic mb-2">{p.tagline}</p>}
        {formatLocation(p) && (
          <p className="flex items-center gap-1.5 text-white/45 text-xs mb-3">
            <MapPin size={11} className="shrink-0" />
            {formatLocation(p)}
          </p>
        )}
        {p.short_description && (
          <p className="text-white/55 text-sm leading-relaxed line-clamp-3 mb-4">
            {p.short_description}
          </p>
        )}
        {p.prix_a_partir > 0 && (
          <div className="mb-4">
            <p className="text-[10px] text-white/45 uppercase tracking-wider leading-none mb-1">
              À partir de
            </p>
            <p className="font-cormorant text-lg font-bold text-gold leading-none">
              {formatPrix(p.prix_a_partir)}
              {p.prix_suffix && (
                <span className="text-white/45 text-xs font-sans font-normal"> {p.prix_suffix}</span>
              )}
            </p>
          </div>
        )}

        {p.progress_percent > 0 && p.progress_percent < 100 && (
          <div className="mb-5">
            <div className="flex justify-between text-[10px] text-white/35 mb-1">
              <span>Avancement</span>
              <span>{p.progress_percent}%</span>
            </div>
            <div className="h-0.5 bg-white/10">
              <div
                className="h-full bg-gold transition-all duration-1000"
                style={{ width: `${p.progress_percent}%` }}
              />
            </div>
          </div>
        )}

        <Link
          href={`/projets/${p.slug}`}
          className="mt-auto inline-flex items-center gap-2 text-gold text-xs font-medium tracking-widest uppercase hover:gap-4 transition-all duration-200"
        >
          Voir le projet
          <span className="w-4 h-px bg-gold" />
        </Link>
      </div>
    </div>
  );
}

// ─── Carousel ─────────────────────────────────────────────────────────────────

export function ProjectsCarousel({ projects }: { projects: Project[] }) {
  const data = projects.length > 0 ? projects : PROJECTS_DATA.filter((p) => p.featured);
  const swiperRef = useRef<SwiperType | null>(null);

  return (
    <section className="bg-navy py-20 lg:py-28 overflow-hidden" aria-labelledby="projects-title">
      <div className="container mx-auto px-4 lg:px-8">
        <FadeInUp>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <SectionHeader
              title="Nos Projets Phares"
              subtitle="Découvrez nos réalisations et projets en cours à Douala et ses environs."
              align="left"
              className="mb-0"
              titleClassName="text-white"
              subtitleClassName="text-white/55"
            />
            <div className="flex gap-2 shrink-0">
              <button
                onClick={() => swiperRef.current?.slidePrev()}
                aria-label="Projet précédent"
                className="w-10 h-10 border border-gold/35 text-gold/55 hover:border-gold hover:text-gold flex items-center justify-center transition-all duration-200"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={() => swiperRef.current?.slideNext()}
                aria-label="Projet suivant"
                className="w-10 h-10 border border-gold/35 text-gold/55 hover:border-gold hover:text-gold flex items-center justify-center transition-all duration-200"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </FadeInUp>

        <Swiper
          modules={[A11y]}
          spaceBetween={24}
          slidesPerView={1}
          a11y={{ enabled: true }}
          onSwiper={(s) => { swiperRef.current = s; }}
          centerInsufficientSlides
          breakpoints={{
            600: { slidesPerView: 1.5 },
            900: { slidesPerView: 2.2 },
            1200: { slidesPerView: 3 },
          }}
        >
          {data.map((project) => (
            <SwiperSlide key={project.id} className="!h-auto">
              <ProjectCard project={project} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
