import Link from "next/link";
import { Phone, Calendar } from "lucide-react";

export function CTASection() {
  return (
    <section
      className="relative bg-gold py-20 lg:py-28 overflow-hidden"
      aria-labelledby="cta-title"
    >
      {/* Navy dot pattern overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "radial-gradient(circle, #1A1A2E 1.5px, transparent 1.5px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative container mx-auto px-4 lg:px-8 text-center">
        <p className="text-white/70 text-xs tracking-[0.35em] uppercase mb-5">
          Passons à l&apos;action
        </p>
        <h2
          id="cta-title"
          className="font-cormorant text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-5 leading-tight"
        >
          Vous avez un projet immobilier ?
        </h2>
        <p className="text-white/80 text-base md:text-lg max-w-xl mx-auto mb-10 leading-relaxed">
          Contactez-nous dès aujourd&apos;hui et bénéficiez d&apos;une
          consultation gratuite avec nos experts.
        </p>

        <div className="flex flex-wrap gap-4 justify-center">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2.5 bg-white text-gold font-medium tracking-wide px-7 py-4 hover:bg-cream transition-colors duration-200"
          >
            <Calendar size={17} />
            Prendre Rendez-vous
          </Link>
          <a
            href="tel:+237650606478"
            className="inline-flex items-center gap-2.5 border-2 border-white/60 text-white font-medium tracking-wide px-7 py-4 hover:border-white hover:bg-white/10 transition-all duration-200"
          >
            <Phone size={17} />
            Nous Appeler
          </a>
        </div>
      </div>
    </section>
  );
}
