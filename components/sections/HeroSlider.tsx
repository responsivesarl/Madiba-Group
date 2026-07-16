"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";

const SLIDES = [
  {
    id: 0,
    title: "Bâtissez votre avenir\navec Madiba Group",
    subtitle:
      "Votre partenaire de confiance pour l'immobilier de prestige à Douala et au Cameroun",
    cta1: { label: "Découvrir nos projets", href: "/projets" },
    cta2: { label: "Nous contacter", href: "/contact" },
    image: "/images/hero-1.jpg",
    bg: "from-[#101D4B] via-[#1B2B6E] to-[#101D4B]",
  },
  {
    id: 1,
    title: "Des terrains viabilisés\nau cœur de Douala",
    subtitle:
      "Parcelles aménagées, bornées et sécurisées dans les quartiers les plus prisés",
    cta1: { label: "Voir les opportunités", href: "/opportunites" },
    cta2: { label: "En savoir plus", href: "/a-propos" },
    image: "/images/hero-2.jpg",
    bg: "from-[#1B2B6E] via-[#253E8C] to-[#101D4B]",
  },
  {
    id: 2,
    title: "Investissez dans\nl'immobilier camerounais",
    subtitle:
      "Des opportunités à fort rendement dans un marché immobilier en plein essor",
    cta1: { label: "Nos services", href: "/services" },
    cta2: { label: "Prendre rendez-vous", href: "/contact" },
    image: "/images/hero-3.jpg",
    bg: "from-[#101D4B] via-[#1B2B6E] to-[#152260]",
  },
] as const;

export function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(
    () => setCurrent((i) => (i + 1) % SLIDES.length),
    []
  );
  const prev = useCallback(
    () => setCurrent((i) => (i - 1 + SLIDES.length) % SLIDES.length),
    []
  );

  useEffect(() => {
    if (paused) return;
    const id = setInterval(next, 5500);
    return () => clearInterval(id);
  }, [next, paused]);

  const slide = SLIDES[current];

  return (
    <section
      className="relative h-screen min-h-[620px] overflow-hidden"
      aria-label="Présentation Madiba Group"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* ── Background ── */}
      <AnimatePresence mode="sync">
        <motion.div
          key={`bg-${current}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2 }}
          className={`absolute inset-0 bg-gradient-to-br ${slide.bg}`}
          aria-hidden="true"
        >
          <Image
            src={slide.image}
            alt=""
            fill
            priority={current === 0}
            className="object-cover mix-blend-overlay opacity-25"
            sizes="100vw"
          />
        </motion.div>
      </AnimatePresence>

      {/* Gold bottom line */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent opacity-70"
      />

      {/* ── Slide content ── */}
      <div className="relative h-full container mx-auto px-4 lg:px-8 flex flex-col justify-center pt-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={`content-${current}`}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.55, ease: [0.25, 0.1, 0.25, 1] }}
            className="max-w-3xl"
          >
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-3 mb-6"
            >
              <span className="h-px w-8 bg-gold" />
              <span className="text-gold text-xs tracking-[0.35em] uppercase font-medium">
                Madiba Group SARL
              </span>
            </motion.div>

            {/* Title */}
            <h1 className="font-cormorant text-5xl sm:text-6xl lg:text-7xl xl:text-[80px] font-bold text-white leading-[1.05] mb-6 whitespace-pre-line">
              {slide.title}
            </h1>

            {/* Subtitle */}
            <p className="text-white/65 text-base sm:text-lg lg:text-xl leading-relaxed max-w-xl mb-10">
              {slide.subtitle}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4">
              <Link
                href={slide.cta1.href}
                className="inline-flex items-center bg-gold text-white font-medium tracking-wide px-7 py-3.5 hover:bg-gold-dark transition-colors duration-200"
              >
                {slide.cta1.label}
              </Link>
              <Link
                href={slide.cta2.href}
                className="inline-flex items-center border-2 border-white/50 text-white font-medium tracking-wide px-7 py-3.5 hover:border-gold hover:text-gold transition-all duration-200"
              >
                {slide.cta2.label}
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ── Prev / Next arrows ── */}
      <button
        onClick={prev}
        aria-label="Slide précédent"
        className="absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 w-10 h-10 border border-white/25 text-white/50 hover:border-gold hover:text-gold flex items-center justify-center transition-all duration-200"
      >
        <ChevronLeft size={20} />
      </button>
      <button
        onClick={next}
        aria-label="Slide suivant"
        className="absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 w-10 h-10 border border-white/25 text-white/50 hover:border-gold hover:text-gold flex items-center justify-center transition-all duration-200"
      >
        <ChevronRight size={20} />
      </button>

      {/* ── Dot indicators ── */}
      <div
        className="absolute bottom-16 left-1/2 -translate-x-1/2 flex gap-2.5"
        role="tablist"
        aria-label="Indicateurs de slide"
      >
        {SLIDES.map((_, i) => (
          <button
            key={i}
            role="tab"
            aria-selected={i === current}
            aria-label={`Slide ${i + 1}`}
            onClick={() => setCurrent(i)}
            className={`transition-all duration-300 h-1 ${
              i === current ? "w-8 bg-gold" : "w-3 bg-white/30 hover:bg-white/60"
            }`}
          />
        ))}
      </div>

      {/* ── Scroll arrow ── */}
      <motion.a
        href="#chiffres"
        aria-label="Défiler vers le bas"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-white/35 hover:text-gold transition-colors duration-200"
      >
        <span className="text-[9px] tracking-[0.3em] uppercase">Scroll</span>
        <ChevronDown size={18} />
      </motion.a>
    </section>
  );
}
