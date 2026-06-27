"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y } from "swiper/modules";
import { AnimatePresence, motion } from "framer-motion";
import type { Swiper as SwiperType } from "swiper";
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
  if (validImages.length === 0) return null;

  const total = validImages.length;
  const hasPrev = activeIdx > 0;
  const hasNext = activeIdx < total - 1;

  return (
    <section className="bg-navy" aria-label={`Galerie photos — ${title}`}>
      {/* Main slider */}
      <div className="relative">
        <Swiper
          modules={[A11y]}
          onSwiper={(s) => { mainRef.current = s; }}
          onSlideChange={(s) => setActiveIdx(s.activeIndex)}
          slidesPerView={1}
          className="aspect-[16/9] md:aspect-[21/9]"
        >
          {validImages.map((src, i) => (
            <SwiperSlide key={src + i}>
              <div className="relative w-full h-full">
                <Image
                  src={src}
                  alt={`${title} — vue ${i + 1}`}
                  fill
                  className="object-cover"
                  sizes="100vw"
                  priority={i === 0}
                />
              </div>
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
              className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-black/40 hover:bg-gold text-white flex items-center justify-center transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={() => mainRef.current?.slideNext()}
              disabled={!hasNext}
              aria-label="Image suivante"
              className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-black/40 hover:bg-gold text-white flex items-center justify-center transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed"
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
            className="w-8 h-8 bg-black/50 hover:bg-gold text-white flex items-center justify-center transition-all duration-200"
          >
            <Expand size={14} />
          </button>
        </div>
      </div>

      {/* Thumbnails */}
      {total > 1 && (
        <div className="bg-navy px-4 py-3">
          <div className="flex gap-2 overflow-x-auto scrollbar-hide container mx-auto">
            {validImages.map((src, i) => (
              <button
                key={src + i}
                onClick={() => mainRef.current?.slideTo(i)}
                aria-label={`Afficher image ${i + 1}`}
                aria-current={activeIdx === i}
                className={`relative aspect-video w-20 md:w-24 shrink-0 overflow-hidden transition-all duration-200 ${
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
                  sizes="96px"
                />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
            onClick={() => setLightbox(false)}
          >
            <button
              className="absolute top-4 right-4 w-10 h-10 text-white hover:text-gold flex items-center justify-center z-10"
              onClick={() => setLightbox(false)}
              aria-label="Fermer"
            >
              <X size={24} />
            </button>
            <div
              className="relative w-full max-w-5xl max-h-[90vh] mx-4 aspect-video"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={validImages[activeIdx]}
                alt={`${title} — image ${activeIdx + 1}`}
                fill
                className="object-contain"
                sizes="100vw"
              />
            </div>
            {total > 1 && (
              <>
                <button
                  onClick={(e) => { e.stopPropagation(); mainRef.current?.slidePrev(); setActiveIdx((i) => Math.max(0, i - 1)); }}
                  disabled={!hasPrev}
                  aria-label="Image précédente"
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-gold text-white flex items-center justify-center disabled:opacity-30"
                >
                  <ChevronLeft size={24} />
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); mainRef.current?.slideNext(); setActiveIdx((i) => Math.min(total - 1, i + 1)); }}
                  disabled={!hasNext}
                  aria-label="Image suivante"
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-gold text-white flex items-center justify-center disabled:opacity-30"
                >
                  <ChevronRight size={24} />
                </button>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
