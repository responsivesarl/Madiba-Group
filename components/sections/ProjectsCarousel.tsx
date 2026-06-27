"use client";

import "swiper/css";
import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import type { Project } from "@/lib/types";
import { Badge } from "@/components/ui/Badge";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FadeInUp } from "@/components/ui/FadeInUp";
import { formatPrix } from "@/lib/utils";

// ─── Fallback data (used before Supabase is populated) ──────────────────────

const SAMPLE: Project[] = [
  {
    id: "s1",
    title: "Résidence Les Bougainvilliers",
    slug: "residence-les-bougainvilliers",
    description: "",
    short_description: "Résidence moderne de 24 appartements à Bonanjo",
    location: "Bonanjo",
    city: "Douala",
    status: "en_cours",
    progress_percent: 65,
    surface_totale: 2500,
    nombre_logements: 24,
    prix_a_partir: 45000000,
    cover_image: "",
    images: [],
    brochure_url: "",
    google_maps_url: "",
    lat: 4.0511,
    lng: 9.7085,
    featured: true,
    order_index: 1,
    created_at: "2024-01-01",
    updated_at: "2024-01-01",
  },
  {
    id: "s2",
    title: "Lotissement Sable Gold",
    slug: "lotissement-sable-gold",
    description: "",
    short_description: "Parcelles viabilisées à Bonamoussadi Sable",
    location: "Bonamoussadi",
    city: "Douala",
    status: "a_venir",
    progress_percent: 0,
    surface_totale: 15000,
    nombre_logements: 0,
    prix_a_partir: 12000000,
    cover_image: "",
    images: [],
    brochure_url: "",
    google_maps_url: "",
    lat: 4.0623,
    lng: 9.7312,
    featured: true,
    order_index: 2,
    created_at: "2024-01-01",
    updated_at: "2024-01-01",
  },
  {
    id: "s3",
    title: "Villa Prestige Makepe",
    slug: "villa-prestige-makepe",
    description: "",
    short_description: "Villa 4 chambres standing à Makepe",
    location: "Makepe",
    city: "Douala",
    status: "livre",
    progress_percent: 100,
    surface_totale: 400,
    nombre_logements: 1,
    prix_a_partir: 85000000,
    cover_image: "",
    images: [],
    brochure_url: "",
    google_maps_url: "",
    lat: 4.0745,
    lng: 9.7501,
    featured: true,
    order_index: 3,
    created_at: "2024-01-01",
    updated_at: "2024-01-01",
  },
];

// ─── Project card ─────────────────────────────────────────────────────────────

function ProjectCard({ project: p }: { project: Project }) {
  return (
    <div className="group bg-navy-light overflow-hidden h-full flex flex-col">
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden flex-shrink-0">
        {p.cover_image ? (
          <Image
            src={p.cover_image}
            alt={p.title}
            fill
            loading="lazy"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-navy-dark to-navy-light" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-navy/70 to-transparent" />
        <div className="absolute top-4 left-4">
          <Badge variant={p.status} />
        </div>
        {p.prix_a_partir > 0 && (
          <div className="absolute bottom-4 left-4">
            <p className="text-[10px] text-white/55 uppercase tracking-wider leading-none mb-0.5">
              À partir de
            </p>
            <p className="font-cormorant text-lg font-bold text-gold leading-none">
              {formatPrix(p.prix_a_partir)}
            </p>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-cormorant text-lg font-bold text-white mb-1.5">
          {p.title}
        </h3>
        <p className="flex items-center gap-1.5 text-white/45 text-xs mb-4">
          <MapPin size={11} className="shrink-0" />
          {p.location}, {p.city}
        </p>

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
  const data = projects.length > 0 ? projects : SAMPLE;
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
