"use client";

import { useRef } from "react";
import CountUp from "react-countup";
import { useInView } from "framer-motion";
import { FadeInUp } from "@/components/ui/FadeInUp";

const STATS = [
  {
    value: 12,
    suffix: "+",
    label: "Projets Réalisés",
    description: "Projets livrés avec excellence",
  },
  {
    value: 150,
    suffix: "+",
    label: "Clients Satisfaits",
    description: "Familles et entreprises accompagnées",
  },
  {
    value: 50000,
    suffix: " m²",
    label: "Aménagés",
    description: "Superficie totale développée",
  },
  {
    value: 3,
    suffix: "",
    label: "Années d'Excellence",
    description: "D'expertise et de savoir-faire local",
  },
] as const;

function StatCard({
  value,
  suffix,
  label,
  description,
  index,
  started,
}: (typeof STATS)[number] & { index: number; started: boolean }) {
  const isFirst = index === 0;
  const isThird = index === 2; // first of 2nd row on mobile

  return (
    <div
      className={[
        "text-center px-4 lg:px-8 py-10",
        !isFirst ? "border-l border-gold/20" : "",
        isThird ? "border-t border-gold/10 lg:border-t-0" : "",
        index === 3 ? "border-t border-gold/10 lg:border-t-0" : "",
      ].join(" ")}
    >
      <div className="font-cormorant text-5xl lg:text-6xl font-bold text-navy mb-2">
        {started ? (
          <CountUp
            end={value}
            duration={2.5}
            delay={index * 0.12}
            separator=" "
            suffix={suffix}
          />
        ) : (
          `0${suffix}`
        )}
      </div>
      <div className="h-px w-8 bg-gold mx-auto my-3" />
      <p className="font-semibold text-navy text-sm tracking-wide uppercase mb-1">
        {label}
      </p>
      <p className="text-gray-500 text-xs leading-relaxed">{description}</p>
    </div>
  );
}

export function StatsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const started = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section
      id="chiffres"
      className="bg-cream py-20 lg:py-24"
      aria-labelledby="stats-label"
    >
      <div className="container mx-auto px-4 lg:px-8">
        <FadeInUp>
          <p
            id="stats-label"
            className="text-center text-xs tracking-[0.35em] uppercase text-gold mb-12"
          >
            Madiba Group en chiffres
          </p>
        </FadeInUp>

        <div ref={ref} className="grid grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat, i) => (
            <FadeInUp key={stat.label} delay={i * 0.08}>
              <StatCard {...stat} index={i} started={started} />
            </FadeInUp>
          ))}
        </div>
      </div>
    </section>
  );
}
