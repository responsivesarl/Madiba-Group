import { Fragment } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";

export interface Breadcrumb {
  label: string;
  href?: string;
}

interface PageHeroProps {
  title: string;
  subtitle?: string;
  breadcrumbs: Breadcrumb[];
  image?: string;
}

export function PageHero({ title, subtitle, breadcrumbs, image }: PageHeroProps) {
  return (
    <section
      className="relative bg-navy py-28 md:py-36 overflow-hidden"
      aria-label={title}
    >
      {/* Optional background image */}
      {image && (
        <Image
          src={image}
          alt=""
          fill
          className="object-cover opacity-20 mix-blend-overlay"
          priority
        />
      )}

      {/* Gradient base */}
      <div className="absolute inset-0 bg-gradient-to-br from-navy-dark via-navy to-navy-light" />

      {/* Gold dot pattern */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "radial-gradient(circle, #C9A84C 1.5px, transparent 1.5px)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* Gold bottom line */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent"
      />

      <div className="relative container mx-auto px-4 lg:px-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Fil d'Ariane"
          className="flex flex-wrap items-center gap-1.5 text-xs tracking-wide mb-10"
        >
          {breadcrumbs.map((crumb, i) => (
            <Fragment key={crumb.label}>
              {i > 0 && (
                <ChevronRight
                  size={11}
                  className="text-white/25 shrink-0"
                  aria-hidden="true"
                />
              )}
              {crumb.href ? (
                <Link
                  href={crumb.href}
                  className="text-white/45 hover:text-gold transition-colors duration-200"
                >
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-white/70">{crumb.label}</span>
              )}
            </Fragment>
          ))}
        </nav>

        <div className="max-w-3xl">
          <div className="flex items-center gap-3 mb-5" aria-hidden="true">
            <span className="h-px w-10 bg-gold" />
            <span className="text-gold text-xs tracking-[0.35em] uppercase">
              Madiba Group SARL
            </span>
          </div>

          <h1 className="font-cormorant text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
            {title}
          </h1>

          {subtitle && (
            <p className="mt-5 text-white/60 text-base md:text-lg leading-relaxed max-w-2xl">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
