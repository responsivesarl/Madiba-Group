import Link from "next/link";
import { MapPin, Phone, FileText } from "lucide-react";
import { getWhatsAppLink } from "@/lib/utils";

// ─── Data ─────────────────────────────────────────────────────────────────────

const QUICK_LINKS = [
  { href: "/",            label: "Accueil" },
  { href: "/a-propos",   label: "À Propos" },
  { href: "/services",   label: "Nos Services" },
  { href: "/projets",    label: "Nos Projets" },
  { href: "/opportunites", label: "Opportunités" },
  { href: "/actualites", label: "Actualités" },
  { href: "/contact",    label: "Contact" },
] as const;

const SERVICES = [
  { href: "/services/promotion-immobiliere",  label: "Promotion Immobilière" },
  { href: "/services/genie-civil",            label: "Génie Civil" },
  { href: "/services/amenagement-foncier",    label: "Aménagement Foncier" },
  { href: "/services/conseil-accompagnement", label: "Conseil & Accompagnement" },
  { href: "/services/investissement",         label: "Investissement Immobilier" },
] as const;

const PHONES = [
  { display: "+237 650 606 478", tel: "+237650606478" },
  { display: "+237 676 083 127", tel: "+237676083127" },
  { display: "+237 686 183 777", tel: "+237686183777" },
] as const;

const SECTORS = ["Promotion Immobilière", "Finance", "Culture"] as const;

// ─── Social icons (inline SVG — no external dependency) ──────────────────────

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="w-9 h-9 flex items-center justify-center border border-white/20 text-white/50 hover:border-gold hover:text-gold transition-all duration-200"
    >
      {children}
    </a>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
      <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047v-2.66c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.235 2.686.235v2.953h-1.514c-1.491 0-1.956.932-1.956 1.887v2.282h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 110-4.124 2.062 2.062 0 010 4.124zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────

export function Footer() {
  const year = new Date().getFullYear();
  const waHref = getWhatsAppLink(
    "Bonjour Madiba Group, je souhaite avoir des informations sur vos services."
  );

  return (
    <footer className="relative bg-navy overflow-hidden" aria-label="Pied de page">
      {/* Subtle dot pattern */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "radial-gradient(circle, #C9A84C 1.5px, transparent 1.5px)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* Gold top accent */}
      <div
        aria-hidden="true"
        className="h-px bg-gradient-to-r from-transparent via-gold to-transparent"
      />

      <div className="relative container mx-auto px-4 lg:px-8 pt-16 pb-8">
        {/* ── 4-column grid ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">

          {/* ── Col 1 — À propos ── */}
          <div>
            {/* Logo */}
            <Link href="/" className="flex flex-col leading-none mb-5" aria-label="Madiba Group, accueil">
              <div className="flex items-baseline gap-2">
                <span className="font-cormorant text-2xl font-bold tracking-widest text-gold">MADIBA</span>
                <span className="font-cormorant text-xl font-bold tracking-widest text-white">GROUP</span>
              </div>
              <span className="text-[9px] tracking-[0.22em] uppercase text-white/45 mt-0.5">
                Une entreprise et un service de qualité
              </span>
            </Link>

            <div className="h-px w-10 bg-gold mb-5" />

            <p className="text-white/55 text-sm leading-relaxed mb-5">
              Entreprise camerounaise de promotion immobilière basée à Douala,
              Madiba Group bâtit des espaces de vie et de travail d&apos;exception
              depuis 2023.
            </p>

            {/* Sectors */}
            <div className="flex flex-wrap gap-1.5 mb-7">
              {SECTORS.map((s) => (
                <span
                  key={s}
                  className="text-[10px] tracking-wider uppercase border border-gold/25 text-gold/60 px-2 py-0.5"
                >
                  {s}
                </span>
              ))}
            </div>

            {/* Social icons */}
            <div className="flex gap-2" aria-label="Réseaux sociaux">
              <SocialLink href="https://facebook.com" label="Facebook">
                <FacebookIcon />
              </SocialLink>
              <SocialLink href="https://instagram.com" label="Instagram">
                <InstagramIcon />
              </SocialLink>
              <SocialLink href="https://linkedin.com" label="LinkedIn">
                <LinkedInIcon />
              </SocialLink>
              <SocialLink href={waHref} label="WhatsApp">
                <WhatsAppIcon />
              </SocialLink>
            </div>
          </div>

          {/* ── Col 2 — Navigation rapide ── */}
          <div>
            <h3 className="font-cormorant text-lg font-bold tracking-wide text-white mb-2">
              Navigation
            </h3>
            <div className="h-px w-8 bg-gold mb-6" />
            <ul className="space-y-3" role="list">
              {QUICK_LINKS.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-white/55 hover:text-gold transition-colors duration-150 flex items-center gap-2 group"
                  >
                    <span className="w-3 h-px bg-gold/40 group-hover:w-5 group-hover:bg-gold transition-all duration-200" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Col 3 — Nos Services ── */}
          <div>
            <h3 className="font-cormorant text-lg font-bold tracking-wide text-white mb-2">
              Nos Services
            </h3>
            <div className="h-px w-8 bg-gold mb-6" />
            <ul className="space-y-3" role="list">
              {SERVICES.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-white/55 hover:text-gold transition-colors duration-150 flex items-center gap-2 group"
                  >
                    <span className="w-3 h-px bg-gold/40 group-hover:w-5 group-hover:bg-gold transition-all duration-200" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Col 4 — Contact ── */}
          <div>
            <h3 className="font-cormorant text-lg font-bold tracking-wide text-white mb-2">
              Contact
            </h3>
            <div className="h-px w-8 bg-gold mb-6" />

            {/* Address */}
            <div className="flex gap-3 mb-5">
              <MapPin size={15} className="text-gold shrink-0 mt-0.5" aria-hidden="true" />
              <address className="not-italic text-sm text-white/55 leading-relaxed">
                Sable Bonamoussadi En Face Express<br />
                Entre CEFTI et Vision Confort<br />
                Douala, Cameroun
              </address>
            </div>

            {/* Phones */}
            <div className="flex gap-3 mb-5">
              <Phone size={15} className="text-gold shrink-0 mt-0.5" aria-hidden="true" />
              <ul className="space-y-1" role="list">
                {PHONES.map(({ display, tel }) => (
                  <li key={tel}>
                    <a
                      href={`tel:${tel}`}
                      className="text-sm text-white/55 hover:text-gold transition-colors duration-150"
                    >
                      {display}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal */}
            <div className="flex gap-3 mb-7">
              <FileText size={15} className="text-gold shrink-0 mt-0.5" aria-hidden="true" />
              <div className="text-xs text-white/35 leading-relaxed">
                <p>RCCM&nbsp;: RC / DLN / 2023 / B</p>
                <p>NIU&nbsp;: M112316257378H</p>
                <p>Capital&nbsp;: 10 000 000 FCFA</p>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 bg-[#25D366] text-white text-xs font-medium tracking-wider uppercase px-4 py-2.5 hover:bg-[#20BD5A] transition-colors duration-200"
              aria-label="Nous contacter sur WhatsApp"
            >
              <WhatsAppIcon />
              WhatsApp Direct
            </a>
          </div>
        </div>

        {/* ── Bottom bar ── */}
        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/35 text-xs tracking-wide">
            &copy; {year} Madiba Group SARL. Tous droits réservés.
          </p>
          <p className="text-white/25 text-xs tracking-[0.2em] uppercase">
            Conçu avec excellence
          </p>
        </div>
      </div>
    </footer>
  );
}
