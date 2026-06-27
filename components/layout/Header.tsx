"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  ChevronDown,
  Building2,
  HardHat,
  Layers,
  Users,
  TrendingUp,
} from "lucide-react";

// ─── Data ─────────────────────────────────────────────────────────────────────

const SERVICES = [
  { href: "/services/promotion-immobiliere", label: "Promotion Immobilière",     icon: Building2 },
  { href: "/services/genie-civil",           label: "Génie Civil",               icon: HardHat },
  { href: "/services/amenagement-foncier",   label: "Aménagement Foncier",       icon: Layers },
  { href: "/services/conseil-accompagnement",label: "Conseil & Accompagnement",  icon: Users },
  { href: "/services/investissement",        label: "Investissement Immobilier", icon: TrendingUp },
] as const;

const BEFORE_SERVICES = [
  { href: "/",         label: "Accueil" },
  { href: "/a-propos", label: "À Propos" },
] as const;

const AFTER_SERVICES = [
  { href: "/projets",      label: "Nos Projets" },
  { href: "/opportunites", label: "Opportunités" },
  { href: "/actualites",   label: "Actualités" },
  { href: "/contact",      label: "Contact" },
] as const;

// ─── Sub-components ───────────────────────────────────────────────────────────

function MadibaLogo() {
  return (
    <Link href="/" className="flex flex-col leading-none" aria-label="Madiba Group — accueil">
      <div className="flex items-baseline gap-2">
        <span className="font-cormorant text-2xl lg:text-3xl font-bold tracking-widest text-gold">
          MADIBA
        </span>
        <span className="font-cormorant text-xl lg:text-2xl font-bold tracking-widest text-white">
          GROUP
        </span>
      </div>
      <span className="hidden xl:block text-[9px] tracking-[0.22em] uppercase text-white/50 mt-0.5">
        Une entreprise et un service de qualité
      </span>
    </Link>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled]               = useState(false);
  const [mobileOpen, setMobileOpen]           = useState(false);
  const [servicesOpen, setServicesOpen]       = useState(false);
  const [mobileServices, setMobileServices]   = useState(false);

  const isHome        = pathname === "/";
  const isTransparent = isHome && !scrolled && !mobileOpen;

  // Scroll listener
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll(); // initialise without waiting for first scroll
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on navigation
  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
    setMobileServices(false);
  }, [pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  // Global Escape key
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const isServicesActive = SERVICES.some((s) => pathname.startsWith(s.href));

  const linkCls = (href: string) =>
    `text-xs xl:text-sm font-medium tracking-wide transition-colors duration-200 ${
      isActive(href) ? "text-gold" : "text-white/90 hover:text-gold"
    }`;

  return (
    <>
      {/* ── Desktop Header ── */}
      <header
        role="banner"
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isTransparent
            ? "bg-transparent py-5"
            : "bg-navy/95 backdrop-blur-md shadow-lg py-3"
        }`}
      >
        <div className="container mx-auto px-4 lg:px-8 flex items-center justify-between">
          <MadibaLogo />

          {/* Desktop nav */}
          <nav
            className="hidden lg:flex items-center gap-5 xl:gap-7"
            aria-label="Navigation principale"
          >
            {BEFORE_SERVICES.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={linkCls(href)}
                aria-current={isActive(href) ? "page" : undefined}
              >
                {label}
              </Link>
            ))}

            {/* Services dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                className={`flex items-center gap-1 text-xs xl:text-sm font-medium tracking-wide transition-colors duration-200 ${
                  isServicesActive ? "text-gold" : "text-white/90 hover:text-gold"
                }`}
                aria-haspopup="true"
                aria-expanded={servicesOpen}
                onClick={() => setServicesOpen((v) => !v)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setServicesOpen((v) => !v);
                  }
                }}
              >
                Nos Services
                <motion.span
                  animate={{ rotate: servicesOpen ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="inline-flex"
                >
                  <ChevronDown size={13} />
                </motion.span>
              </button>

              <AnimatePresence>
                {servicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.18 }}
                    className="absolute top-full left-1/2 -translate-x-1/2 pt-4 min-w-[260px]"
                    role="menu"
                    aria-label="Sous-menu services"
                  >
                    <div className="bg-white shadow-2xl overflow-hidden">
                      <div className="h-0.5 bg-gold" />
                      {SERVICES.map(({ href, label, icon: Icon }) => (
                        <Link
                          key={href}
                          href={href}
                          role="menuitem"
                          className={`flex items-center gap-3 px-5 py-3 text-sm transition-colors duration-150 ${
                            pathname.startsWith(href)
                              ? "bg-cream-dark text-gold"
                              : "text-navy hover:bg-cream hover:text-gold"
                          }`}
                        >
                          <Icon size={15} className="text-gold shrink-0" />
                          {label}
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {AFTER_SERVICES.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={linkCls(href)}
                aria-current={isActive(href) ? "page" : undefined}
              >
                {label}
              </Link>
            ))}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="hidden lg:inline-flex items-center bg-gold text-white text-xs xl:text-sm font-medium tracking-wide px-5 py-2.5 hover:bg-gold-dark transition-colors duration-200"
              aria-label="Nous contacter"
            >
              Nous Contacter
            </Link>

            {/* Hamburger */}
            <button
              className="lg:hidden text-white p-2 -mr-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              onClick={() => setMobileOpen((v) => !v)}
            >
              <AnimatePresence mode="wait" initial={false}>
                {mobileOpen ? (
                  <motion.span
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                    className="block"
                  >
                    <X size={24} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="open"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                    className="block"
                  >
                    <Menu size={24} />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </header>

      {/* ── Mobile Menu ── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav"
            key="mobile-nav"
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
            className="fixed inset-0 z-30 bg-navy flex flex-col overflow-y-auto"
            aria-label="Navigation mobile"
            role="dialog"
            aria-modal="true"
          >
            {/* Top spacer matches header height */}
            <div className="h-[72px] shrink-0" />

            <nav className="flex flex-col px-6 pt-4 pb-12 flex-1">
              {/* Before-services links */}
              {BEFORE_SERVICES.map(({ href, label }, i) => (
                <motion.div
                  key={href}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + i * 0.05 }}
                >
                  <Link
                    href={href}
                    className={`block py-4 border-b border-white/10 font-cormorant text-2xl font-bold ${
                      isActive(href) ? "text-gold" : "text-white"
                    }`}
                    aria-current={isActive(href) ? "page" : undefined}
                  >
                    {label}
                  </Link>
                </motion.div>
              ))}

              {/* Services accordion */}
              <motion.div
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 }}
                className="border-b border-white/10"
              >
                <button
                  className={`flex items-center justify-between w-full py-4 font-cormorant text-2xl font-bold ${
                    isServicesActive ? "text-gold" : "text-white"
                  }`}
                  aria-expanded={mobileServices}
                  onClick={() => setMobileServices((v) => !v)}
                >
                  Nos Services
                  <motion.span
                    animate={{ rotate: mobileServices ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ChevronDown size={20} />
                  </motion.span>
                </button>

                <AnimatePresence>
                  {mobileServices && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      {SERVICES.map(({ href, label, icon: Icon }) => (
                        <Link
                          key={href}
                          href={href}
                          className={`flex items-center gap-3 py-3 pl-4 text-base transition-colors ${
                            pathname.startsWith(href) ? "text-gold" : "text-white/65 hover:text-gold"
                          }`}
                        >
                          <Icon size={15} className="text-gold/80 shrink-0" />
                          {label}
                        </Link>
                      ))}
                      <div className="pb-3" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* After-services links */}
              {AFTER_SERVICES.map(({ href, label }, i) => (
                <motion.div
                  key={href}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + i * 0.05 }}
                >
                  <Link
                    href={href}
                    className={`block py-4 border-b border-white/10 font-cormorant text-2xl font-bold ${
                      isActive(href) ? "text-gold" : "text-white"
                    }`}
                    aria-current={isActive(href) ? "page" : undefined}
                  >
                    {label}
                  </Link>
                </motion.div>
              ))}

              {/* Mobile CTA */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-10"
              >
                <Link
                  href="/contact"
                  className="block w-full bg-gold text-white text-center font-medium tracking-widest uppercase text-sm py-4 hover:bg-gold-dark transition-colors"
                >
                  Nous Contacter
                </Link>
              </motion.div>

              {/* Bottom brand mark */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-auto pt-10 text-center text-white/25 text-xs tracking-widest uppercase"
              >
                Madiba Group SARL · Douala, Cameroun
              </motion.p>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
