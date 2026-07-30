import Image from "next/image";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FadeInUp } from "@/components/ui/FadeInUp";

// ─── Data ─────────────────────────────────────────────────────────────────────

const PARTNERS = [
  { name: "SCI MSEM",          logo: "/images/partners/sci-msem.jpg" },
  { name: "Immobiliz Cameroon", logo: "/images/partners/immobiliz.jpg" },
  { name: "PAMS Construction", logo: "/images/partners/pams-construction.jpg" },
  { name: "ADCO Group",        logo: "/images/partners/adco-group.jpg" },
  { name: "CCA Bank",          logo: "/images/partners/cca-bank.jpg" },
  { name: "Ville de Douala",   logo: "/images/partners/ville-douala.jpg" },
  { name: "Bakógo Mitín Nzangwa", logo: "/images/partners/bakogo.jpg" },
] as const;

// ─── Logo tile ────────────────────────────────────────────────────────────────

function PartnerLogo({
  name,
  logo,
  duplicate = false,
}: {
  name: string;
  logo: string;
  duplicate?: boolean;
}) {
  return (
    <li className="shrink-0 mx-3 lg:mx-4" aria-hidden={duplicate || undefined}>
      <div className="w-[180px] lg:w-[200px] h-[110px] lg:h-[120px] bg-white border border-gray-100 flex items-center justify-center p-6 transition-all duration-300 hover:border-gold/40 hover:shadow-md group">
        <Image
          src={logo}
          alt={name}
          width={160}
          height={90}
          className="max-h-full w-auto object-contain grayscale opacity-60 transition-all duration-300 group-hover:grayscale-0 group-hover:opacity-100"
        />
      </div>
    </li>
  );
}

// ─── Section ──────────────────────────────────────────────────────────────────

export function PartnersSection() {
  return (
    <section
      className="bg-cream py-20 lg:py-28 overflow-hidden"
      aria-label="Nos partenaires"
    >
      <div className="container mx-auto px-4 lg:px-8">
        <FadeInUp>
          <SectionHeader
            title="Nos Partenaires"
            subtitle="Institutions, entreprises et collectivités qui nous accompagnent au quotidien."
          />
        </FadeInUp>
      </div>

      {/* ── Marquee ── */}
      <FadeInUp delay={0.1}>
        <div className="relative group/marquee">
          {/* Fade edges */}
          <div
            aria-hidden="true"
            className="absolute left-0 top-0 bottom-0 w-16 lg:w-32 z-10 bg-gradient-to-r from-cream to-transparent pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute right-0 top-0 bottom-0 w-16 lg:w-32 z-10 bg-gradient-to-l from-cream to-transparent pointer-events-none"
          />

          <ul
            className="flex w-max animate-marquee group-hover/marquee:[animation-play-state:paused] motion-reduce:animate-none"
            aria-label="Logos de nos partenaires"
          >
            {PARTNERS.map((p) => (
              <PartnerLogo key={p.name} {...p} />
            ))}
            {/* Duplicate set — seamless infinite loop */}
            {PARTNERS.map((p) => (
              <PartnerLogo key={`${p.name}-dup`} {...p} duplicate />
            ))}
          </ul>
        </div>
      </FadeInUp>
    </section>
  );
}
