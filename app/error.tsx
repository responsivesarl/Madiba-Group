"use client";

import { useEffect } from "react";
import Link from "next/link";
import { RefreshCw, Home } from "lucide-react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[GlobalError]", error);
  }, [error]);

  return (
    <html lang="fr">
      <body className="antialiased">
        <div className="min-h-screen bg-[#1A1A2E] flex flex-col items-center justify-center px-4 text-center">
          <p className="text-[#C9A84C] text-xs tracking-[0.3em] uppercase mb-6">
            Erreur
          </p>
          <h2 className="font-cormorant text-5xl font-bold text-white mb-4 leading-tight">
            Une erreur s&apos;est produite
          </h2>
          <p className="text-white/50 max-w-md mb-10 leading-relaxed">
            Nous rencontrons un problème technique. Veuillez réessayer ou revenir à l&apos;accueil.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <button
              onClick={reset}
              className="inline-flex items-center gap-2 bg-[#C9A84C] hover:bg-[#b8964a] text-white font-medium text-sm tracking-[0.05em] uppercase px-6 py-3 transition-colors"
            >
              <RefreshCw size={14} aria-hidden="true" />
              Réessayer
            </button>
            <Link
              href="/"
              className="inline-flex items-center gap-2 border border-white/20 hover:border-white/40 text-white font-medium text-sm px-6 py-3 transition-colors"
            >
              <Home size={14} aria-hidden="true" />
              Retour à l&apos;accueil
            </Link>
          </div>
          {process.env.NODE_ENV === "development" && error.digest && (
            <p className="text-white/20 text-xs mt-8 font-mono">
              digest: {error.digest}
            </p>
          )}
        </div>
      </body>
    </html>
  );
}
