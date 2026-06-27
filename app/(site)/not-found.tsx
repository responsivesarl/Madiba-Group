import Link from "next/link";
import { Home, ArrowLeft } from "lucide-react";

export default function SiteNotFound() {
  return (
    <section className="py-28 px-4 text-center bg-cream min-h-[60vh] flex flex-col items-center justify-center">
      <p className="text-[#C9A84C] text-xs tracking-[0.3em] uppercase mb-5">
        Erreur 404
      </p>
      <h1 className="font-cormorant text-5xl lg:text-7xl font-bold text-navy mb-4 leading-tight">
        Page non trouvée
      </h1>
      <div className="h-0.5 w-12 bg-[#C9A84C] mx-auto mb-8" />
      <p className="text-gray-500 text-lg max-w-md mb-10 leading-relaxed">
        La page que vous cherchez n&apos;existe pas ou a été déplacée.
      </p>
      <div className="flex flex-col sm:flex-row items-center gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-[#C9A84C] hover:bg-[#b8964a] text-white font-medium text-sm tracking-[0.08em] uppercase px-8 py-4 transition-colors"
        >
          <Home size={14} aria-hidden="true" />
          Retour à l&apos;accueil
        </Link>
        <Link
          href="/projets"
          className="inline-flex items-center gap-2 border border-navy/20 hover:border-navy text-navy text-sm px-6 py-4 transition-colors"
        >
          <ArrowLeft size={14} aria-hidden="true" />
          Voir nos projets
        </Link>
      </div>
    </section>
  );
}
