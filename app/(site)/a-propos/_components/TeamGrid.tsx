"use client";

import Image from "next/image";
import { Mail, ExternalLink } from "lucide-react";
import type { TeamMember } from "@/lib/types";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FadeInUp } from "@/components/ui/FadeInUp";

// ─── Fallback data ────────────────────────────────────────────────────────────

const SAMPLE: TeamMember[] = [
  {
    id: "1",
    name: "Direction Générale",
    role: "Fondateur & Directeur Général",
    bio: "Vision entrepreneuriale et expertise en développement immobilier au service de l'excellence camerounaise.",
    photo: "",
    email: "contact@madiba-group.com",
    linkedin: "",
    order_index: 1,
  },
  {
    id: "2",
    name: "Direction Commerciale",
    role: "Directeur Commercial",
    bio: "Stratégie commerciale et développement du portefeuille clients avec un focus constant sur la satisfaction.",
    photo: "",
    email: "",
    linkedin: "",
    order_index: 2,
  },
  {
    id: "3",
    name: "Direction Technique",
    role: "Directeur Technique",
    bio: "Supervision des chantiers et garantie de la qualité de construction selon les normes les plus exigeantes.",
    photo: "",
    email: "",
    linkedin: "",
    order_index: 3,
  },
  {
    id: "4",
    name: "Direction Juridique",
    role: "Responsable Juridique",
    bio: "Sécurisation de toutes les transactions et accompagnement des clients dans leurs démarches administratives.",
    photo: "",
    email: "",
    linkedin: "",
    order_index: 4,
  },
];

// ─── Card ─────────────────────────────────────────────────────────────────────

function TeamCard({ member }: { member: TeamMember }) {
  const initials = member.name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");

  return (
    <div className="group">
      {/* Photo */}
      <div className="relative aspect-square overflow-hidden mb-5 bg-cream-dark">
        {member.photo ? (
          <Image
            src={member.photo}
            alt={member.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 25vw"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-cream to-cream-dark">
            <span className="font-cormorant text-5xl font-bold text-gold/50 select-none">
              {initials}
            </span>
          </div>
        )}

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-navy/0 group-hover:bg-navy/10 transition-colors duration-300" />

        {/* Social links (appear on hover) */}
        {(member.email || member.linkedin) && (
          <div className="absolute bottom-0 left-0 right-0 flex justify-center gap-2 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-gradient-to-t from-navy/80 to-transparent">
            {member.email && (
              <a
                href={`mailto:${member.email}`}
                aria-label={`Envoyer un email à ${member.name}`}
                className="w-8 h-8 bg-white/10 border border-white/30 flex items-center justify-center text-white hover:bg-gold hover:border-gold transition-all duration-200"
                onClick={(e) => e.stopPropagation()}
              >
                <Mail size={14} />
              </a>
            )}
            {member.linkedin && (
              <a
                href={member.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`LinkedIn de ${member.name}`}
                className="w-8 h-8 bg-white/10 border border-white/30 flex items-center justify-center text-white hover:bg-gold hover:border-gold transition-all duration-200"
                onClick={(e) => e.stopPropagation()}
              >
                <ExternalLink size={14} />
              </a>
            )}
          </div>
        )}
      </div>

      {/* Info */}
      <h3 className="font-cormorant text-xl font-bold text-navy mb-1">{member.name}</h3>
      <div className="h-px w-6 bg-gold mb-2" />
      <p className="text-gold text-xs tracking-[0.2em] uppercase mb-3">{member.role}</p>
      {member.bio && (
        <p className="text-gray-500 text-sm leading-relaxed">{member.bio}</p>
      )}
    </div>
  );
}

// ─── Grid ─────────────────────────────────────────────────────────────────────

export function TeamGrid({ members }: { members: TeamMember[] }) {
  const data = members.length > 0 ? members : SAMPLE;

  return (
    <section className="bg-cream py-20 lg:py-28" aria-labelledby="team-title">
      <div className="container mx-auto px-4 lg:px-8">
        <FadeInUp>
          <SectionHeader
            title="Notre Équipe Dirigeante"
            subtitle="Des professionnels passionnés et engagés pour la réussite de vos projets immobiliers."
          />
        </FadeInUp>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {data.map((member, i) => (
            <FadeInUp key={member.id} delay={i * 0.1}>
              <TeamCard member={member} />
            </FadeInUp>
          ))}
        </div>
      </div>
    </section>
  );
}
