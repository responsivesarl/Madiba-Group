"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Keyboard } from "swiper/modules";
import { AnimatePresence, motion } from "framer-motion";
import type { Swiper as SwiperType } from "swiper";
import { ProjectMedia } from "@/components/ui/ProjectMedia";
import "swiper/css";

type ProjectGalleryProps = {
  images: string[];
  title: string;
};

export function ProjectGallery({ images, title }: ProjectGalleryProps) {
  const mainRef = useRef<SwiperType | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [lightbox, setLightbox] = useState(false);

  const validImages = images.filter(Boolean);
  const total = validImages.length;
  const hasPrev = activeIdx > 0;
  const hasNext = activeIdx < total - 1;

  const goTo = useCallback(
    (i: number) => {
      const next = Math.min(Math.max(i, 0), total - 1);
      setActiveIdx(next);
      mainRef.current?.slideTo(next);
    },
    [total],
  );

  // Clavier + blocage du défilement de la page quand le plein écran est ouvert
  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(false);
      if (e.key === "ArrowLeft") goTo(activeIdx - 1);
      if (e.key === "ArrowRight") goTo(activeIdx + 1);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [lightbox, activeIdx, goTo]);

  if (total === 0) return null;

  return (
    <section className="bg-navy" aria-label={`Galerie photos — ${title}`}>
      {/* Main slider: l'image est affichée en entier, jamais recadrée */}
      <div className="relative">
        <Swiper
          modules={[A11y, Keyboard]}
          keyboard={{ enabled: true }}
          onSwiper={(s) => { mainRef.current = s; }}
          onSlideChange={(s) => setActiveIdx(s.activeIndex)}
          slidesPerView={1}
          className="aspect-[4/5] sm:aspect-auto sm:h-[70vh] lg:h-[80vh] sm:min-h-[420px] sm:max-h-[860px]"
        >
          {validImages.map((src, i) => (
            <SwiperSlide key={src + i}>
              <button
                type="button"
                onClick={() => setLightbox(true)}
                aria-label={`Agrandir l'image ${i + 1}`}
                className="group relative block w-full h-full cursor-zoom-in overflow-hidden"
              >
                <ProjectMedia
                  src={src}
                  alt={`${title} — vue ${i + 1}`}
                  sizes="(max-width: 640px) 100vw, 80vw"
                  priority={i === 0}
                  insetClassName="inset-0 sm:inset-y-6 lg:inset-y-10"
                />
              </button>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Prev / Next */}
        {total > 1 && (
          <>
            <button
              onClick={() => mainRef.current?.slidePrev()}
              disabled={!hasPrev}
              aria-label="Image précédente"
              className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 z-10 w-10 h-10 md:w-12 md:h-12 bg-black/40 hover:bg-gold text-white flex items-center justify-center transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={() => mainRef.current?.slideNext()}
              disabled={!hasNext}
              aria-label="Image suivante"
              className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 z-10 w-10 h-10 md:w-12 md:h-12 bg-black/40 hover:bg-gold text-white flex items-center justify-center transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronRight size={20} />
            </button>
          </>
        )}

        {/* Counter + Fullscreen */}
        <div className="absolute bottom-4 right-4 z-10 flex items-center gap-2">
          {total > 1 && (
            <span className="bg-black/50 text-white text-xs px-2.5 py-1 font-medium">
              {activeIdx + 1} / {total}
            </span>
          )}
          <button
            onClick={() => setLightbox(true)}
            aria-label="Afficher en plein écran"
            className="inline-flex items-center gap-2 h-8 px-3 bg-black/50 hover:bg-gold text-white text-xs uppercase tracking-wider transition-all duration-200"
          >
            <Expand size={14} />
            <span className="hidden sm:inline">Plein écran</span>
          </button>
        </div>
      </div>

      {/* Thumbnails */}
      {total > 1 && (
        <div className="bg-navy px-4 py-3">
          <div className="flex justify-center gap-2 overflow-x-auto scrollbar-hide container mx-auto">
            {validImages.map((src, i) => (
              <button
                key={src + i}
                onClick={() => goTo(i)}
                aria-label={`Afficher image ${i + 1}`}
                aria-current={activeIdx === i}
                className={`relative aspect-square w-16 md:w-20 shrink-0 overflow-hidden transition-all duration-200 ${
                  activeIdx === i
                    ? "ring-2 ring-gold opacity-100"
                    : "opacity-40 hover:opacity-70"
                }`}
              >
                <Image
                  src={src}
                  alt={`Miniature ${i + 1}`}
                  fill
                  className="object-cover"
                  sizes="80px"
                />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Lightbox: occupe tout l'écran, quel que soit le format de l'image */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
            onClick={() => setLightbox(false)}
            role="dialog"
            aria-modal="true"
            aria-label={`${title} — plein écran`}
          >
            <button
              className="absolute top-4 right-4 w-10 h-10 text-white hover:text-gold flex items-center justify-center z-10"
              onClick={() => setLightbox(false)}
              aria-label="Fermer"
            >
              <X size={24} />
            </button>
            <div
              className="relative w-[94vw] h-[86vh] md:w-[86vw] md:h-[90vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={validImages[activeIdx]}
                alt={`${title} — image ${activeIdx + 1}`}
                fill
                className="object-contain"
                sizes="100vw"
                quality={90}
              />
            </div>
            {total > 1 && (
              <>
                <button
                  onClick={(e) => { e.stopPropagation(); goTo(activeIdx - 1); }}
                  disabled={!hasPrev}
                  aria-label="Image précédente"
                  className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 w-11 h-11 md:w-12 md:h-12 bg-white/10 hover:bg-gold text-white flex items-center justify-center disabled:opacity-30"
                >
                  <ChevronLeft size={24} />
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); goTo(activeIdx + 1); }}
                  disabled={!hasNext}
                  aria-label="Image suivante"
                  className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 w-11 h-11 md:w-12 md:h-12 bg-white/10 hover:bg-gold text-white flex items-center justify-center disabled:opacity-30"
                >
                  <ChevronRight size={24} />
                </button>
                <span className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/70 text-xs">
                  {activeIdx + 1} / {total}
                </span>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
