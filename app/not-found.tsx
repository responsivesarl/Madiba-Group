import Link from "next/link";
import { Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#1A1A2E] flex flex-col items-center justify-center px-4 text-center">
      <p className="text-[#C9A84C] text-xs tracking-[0.3em] uppercase mb-6">
        Erreur 404
      </p>
      <h1 className="font-cormorant text-6xl lg:text-8xl font-bold text-white mb-6 leading-none">
        Page non trouvée
      </h1>
      <div className="h-0.5 w-16 bg-[#C9A84C] mx-auto mb-8" />
      <p className="text-white/50 text-lg max-w-md mb-10 leading-relaxed">
        La page que vous cherchez n&apos;existe pas ou a été déplacée.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-3 bg-[#C9A84C] hover:bg-[#b8964a] text-white font-medium tracking-[0.08em] uppercase text-sm px-8 py-4 transition-colors duration-200"
      >
        <Home size={15} aria-hidden="true" />
        Retour à l&apos;accueil
      </Link>
    </div>
  );
}
