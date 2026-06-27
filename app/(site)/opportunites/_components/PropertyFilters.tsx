"use client";

import { useCallback } from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";

const TYPE_OPTIONS = [
  { value: "", label: "Tous les types" },
  { value: "terrain", label: "Terrain" },
  { value: "appartement", label: "Appartement" },
  { value: "villa", label: "Villa" },
  { value: "bureau", label: "Bureau" },
  { value: "commerce", label: "Commerce" },
];

const STATUT_OPTIONS = [
  { value: "", label: "Tous les statuts" },
  { value: "disponible", label: "Disponible" },
  { value: "reserve", label: "Réservé" },
  { value: "vendu", label: "Vendu" },
];

const SELECT_CLS =
  "w-full px-4 py-3 border border-gray-200 bg-white text-sm text-navy focus:outline-none focus:border-gold transition-colors appearance-none cursor-pointer";

type Props = { quartiers: string[] };

export function PropertyFilters({ quartiers }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const update = useCallback(
    (key: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value) params.set(key, value);
      else params.delete(key);
      params.delete("page");
      router.push(`${pathname}?${params.toString()}`);
    },
    [searchParams, router, pathname]
  );

  const hasFilters =
    searchParams.get("type") ||
    searchParams.get("quartier") ||
    searchParams.get("statut") ||
    searchParams.get("q");

  return (
    <div className="bg-cream border border-gray-100 p-5 lg:p-6 mb-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-center">
        {/* Search */}
        <div className="relative">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
            size={15}
            aria-hidden="true"
          />
          <input
            type="text"
            placeholder="Rechercher un bien…"
            defaultValue={searchParams.get("q") ?? ""}
            onChange={(e) => update("q", e.target.value)}
            aria-label="Rechercher"
            className="w-full pl-9 pr-4 py-3 border border-gray-200 bg-white text-sm text-navy placeholder-gray-400 focus:outline-none focus:border-gold transition-colors"
          />
        </div>

        {/* Type */}
        <div className="relative">
          <select
            value={searchParams.get("type") ?? ""}
            onChange={(e) => update("type", e.target.value)}
            aria-label="Filtrer par type"
            className={SELECT_CLS}
          >
            {TYPE_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>

        {/* Quartier */}
        <div className="relative">
          <select
            value={searchParams.get("quartier") ?? ""}
            onChange={(e) => update("quartier", e.target.value)}
            aria-label="Filtrer par quartier"
            className={SELECT_CLS}
          >
            <option value="">Tous les quartiers</option>
            {quartiers.map((q) => (
              <option key={q} value={q}>
                {q}
              </option>
            ))}
          </select>
        </div>

        {/* Statut + clear */}
        <div className="flex gap-2">
          <div className="relative flex-1">
            <select
              value={searchParams.get("statut") ?? ""}
              onChange={(e) => update("statut", e.target.value)}
              aria-label="Filtrer par statut"
              className={SELECT_CLS}
            >
              {STATUT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
          {hasFilters && (
            <button
              onClick={() => router.push(pathname)}
              aria-label="Effacer tous les filtres"
              title="Effacer les filtres"
              className="px-3 border border-red-200 text-red-400 hover:bg-red-50 hover:text-red-500 transition-colors shrink-0"
            >
              <X size={15} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
