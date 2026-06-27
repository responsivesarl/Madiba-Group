import type { Project, Property } from "@/lib/types";

type BadgeVariant =
  | Project["status"]
  | Property["statut"]
  | Property["type"]
  | "default";

interface BadgeProps {
  variant?: BadgeVariant;
  label?: string;
  className?: string;
}

const styles: Record<BadgeVariant, { cls: string; label: string }> = {
  en_cours:    { cls: "bg-amber-100 text-amber-800",  label: "En cours" },
  livre:       { cls: "bg-green-100 text-green-800",  label: "Livré" },
  a_venir:     { cls: "bg-blue-100 text-blue-800",    label: "À venir" },
  disponible:  { cls: "bg-green-100 text-green-800",  label: "Disponible" },
  reserve:     { cls: "bg-orange-100 text-orange-800",label: "Réservé" },
  vendu:       { cls: "bg-red-100 text-red-800",      label: "Vendu" },
  terrain:     { cls: "bg-yellow-100 text-yellow-800",label: "Terrain" },
  appartement: { cls: "bg-blue-100 text-blue-800",    label: "Appartement" },
  villa:       { cls: "bg-purple-100 text-purple-800",label: "Villa" },
  bureau:      { cls: "bg-indigo-100 text-indigo-800",label: "Bureau" },
  commerce:    { cls: "bg-pink-100 text-pink-800",    label: "Commerce" },
  autre:       { cls: "bg-gray-100 text-gray-800",    label: "Autre" },
  default:     { cls: "bg-gray-100 text-gray-700",    label: "" },
};

export function Badge({ variant = "default", label, className = "" }: BadgeProps) {
  const { cls, label: defaultLabel } = styles[variant] ?? styles.default;
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 text-xs font-semibold tracking-wide uppercase ${cls} ${className}`}
    >
      {label ?? defaultLabel}
    </span>
  );
}

export function ProjectBadge({ status }: { status: Project["status"] }) {
  return <Badge variant={status} />;
}

export function PropertyStatutBadge({ statut }: { statut: Property["statut"] }) {
  return <Badge variant={statut} />;
}

export function PropertyTypeBadge({ type }: { type: Property["type"] }) {
  return <Badge variant={type} />;
}
