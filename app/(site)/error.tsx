"use client";

import { useEffect } from "react";
import Link from "next/link";
import { RefreshCw, Home } from "lucide-react";

export default function SiteError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[SiteError]", error);
  }, [error]);

  return (
    <section className="py-28 px-4 text-center min-h-[60vh] flex flex-col items-center justify-center bg-cream">
      <p className="text-[#C9A84C] text-xs tracking-[0.3em] uppercase mb-5">
        Erreur
      </p>
      <h2 className="font-cormorant text-5xl font-bold text-navy mb-4 leading-tight">
        Une erreur s&apos;est produite
      </h2>
      <p className="text-gray-500 max-w-md mb-10 leading-relaxed">
        Nous rencontrons un problème technique. Veuillez réessayer ou revenir à l&apos;accueil.
      </p>
      <div className="flex flex-col sm:flex-row items-center gap-4">
        <button
          onClick={reset}
          className="inline-flex items-center gap-2 bg-[#C9A84C] hover:bg-[#b8964a] text-white font-medium text-sm tracking-[0.05em] uppercase px-6 py-4 transition-colors"
        >
          <RefreshCw size={14} />
          Réessayer
        </button>
        <Link
          href="/"
          className="inline-flex items-center gap-2 border border-navy/20 hover:border-navy text-navy text-sm px-6 py-4 transition-colors"
        >
          <Home size={14} />
          Retour à l&apos;accueil
        </Link>
      </div>
    </section>
  );
}
