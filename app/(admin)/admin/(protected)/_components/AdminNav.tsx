"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Building2,
  MapPin,
  Newspaper,
  Users,
  Star,
  Settings,
  UserCircle,
} from "lucide-react";

const NAV_ITEMS = [
  { href: "/admin/dashboard",  label: "Dashboard",         icon: LayoutDashboard },
  { href: "/admin/projets",    label: "Projets",            icon: Building2 },
  { href: "/admin/biens",      label: "Biens Immobiliers",  icon: MapPin },
  { href: "/admin/actualites", label: "Actualités",         icon: Newspaper },
  { href: "/admin/leads",      label: "Leads & Contacts",   icon: Users },
  { href: "/admin/equipe",     label: "Équipe",             icon: UserCircle },
  { href: "/admin/temoignages", label: "Témoignages",       icon: Star },
  { href: "/admin/settings",   label: "Paramètres",         icon: Settings },
] as const;

export function AdminNav() {
  const pathname = usePathname();

  return (
    <nav className="flex-1 overflow-y-auto py-3" aria-label="Navigation admin">
      {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
        const isActive = pathname === href || pathname.startsWith(href + "/");
        return (
          <Link
            key={href}
            href={href}
            className={`flex items-center gap-3 px-5 py-2.5 text-sm transition-all duration-150 ${
              isActive
                ? "bg-[#C9A84C]/10 text-[#C9A84C] border-r-2 border-[#C9A84C]"
                : "text-white/50 hover:text-white hover:bg-white/5"
            }`}
            aria-current={isActive ? "page" : undefined}
          >
            <Icon size={15} className="shrink-0" />
            <span className="truncate">{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
