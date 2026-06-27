import { createAdminClient } from "@/lib/supabase";
import { Users, Building2, TrendingUp, MapPin } from "lucide-react";
import type { Lead } from "@/lib/types";

// ─── KPI fetch ────────────────────────────────────────────────────────────────

async function getKPIs() {
  try {
    const supabase = createAdminClient();
    const today = new Date().toISOString().slice(0, 10);
    const weekAgo = new Date(Date.now() - 7 * 86400000).toISOString();

    const [todayRes, weekRes, projetsRes, biensRes] = await Promise.all([
      supabase.from("leads").select("id", { count: "exact", head: true }).gte("created_at", today),
      supabase.from("leads").select("id", { count: "exact", head: true }).gte("created_at", weekAgo),
      supabase.from("projects").select("id", { count: "exact", head: true }).eq("status", "en_cours"),
      supabase.from("properties").select("id", { count: "exact", head: true }).eq("statut", "disponible"),
    ]);

    return {
      leadsToday: todayRes.count ?? 0,
      leadsWeek: weekRes.count ?? 0,
      projetsActifs: projetsRes.count ?? 0,
      biensDispo: biensRes.count ?? 0,
    };
  } catch {
    return { leadsToday: 0, leadsWeek: 0, projetsActifs: 0, biensDispo: 0 };
  }
}

async function getRecentLeads(): Promise<Lead[]> {
  try {
    const supabase = createAdminClient();
    const { data } = await supabase
      .from("leads")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(10);
    return (data as Lead[]) ?? [];
  } catch {
    return [];
  }
}

// ─── Status / type badges ─────────────────────────────────────────────────────

const STATUT_STYLES: Record<Lead["statut"], string> = {
  nouveau:  "bg-blue-100 text-blue-700",
  en_cours: "bg-amber-100 text-amber-700",
  traite:   "bg-green-100 text-green-700",
  archive:  "bg-gray-100 text-gray-500",
};

const TYPE_STYLES: Record<Lead["type"], string> = {
  contact: "bg-gray-100 text-gray-700",
  devis:   "bg-purple-100 text-purple-700",
  visite:  "bg-blue-100 text-blue-700",
  rappel:  "bg-orange-100 text-orange-700",
};

const TYPE_LABELS: Record<Lead["type"], string> = {
  contact: "Contact",
  devis: "Devis",
  visite: "Visite",
  rappel: "Rappel",
};

// ─── Page ─────────────────────────────────────────────────────────────────────

export default async function AdminDashboardPage() {
  const [kpis, leads] = await Promise.all([getKPIs(), getRecentLeads()]);

  const KPI_CARDS = [
    { label: "Leads aujourd'hui",    value: kpis.leadsToday,   icon: TrendingUp, color: "text-blue-500"  },
    { label: "Leads 7 derniers j.",  value: kpis.leadsWeek,    icon: Users,      color: "text-gold"      },
    { label: "Projets actifs",       value: kpis.projetsActifs, icon: Building2,  color: "text-green-500" },
    { label: "Biens disponibles",    value: kpis.biensDispo,    icon: MapPin,     color: "text-purple-500"},
  ];

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Tableau de bord</h1>
        <p className="text-gray-500 text-sm mt-1">
          Vue d&apos;ensemble de l&apos;activité Madiba Group
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {KPI_CARDS.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="bg-white border border-gray-200 rounded-lg p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-gray-500 text-xs font-medium">{label}</span>
              <Icon size={18} className={color} />
            </div>
            <p className="text-3xl font-bold text-gray-900">{value}</p>
          </div>
        ))}
      </div>

      {/* Recent Leads table */}
      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="font-semibold text-gray-900">10 derniers leads</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-xs text-gray-500 uppercase tracking-wider">
              <tr>
                <th className="px-4 py-3 text-left">Date</th>
                <th className="px-4 py-3 text-left">Nom</th>
                <th className="px-4 py-3 text-left">Téléphone</th>
                <th className="px-4 py-3 text-left">Type</th>
                <th className="px-4 py-3 text-left">Statut</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {leads.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-gray-400">
                    Aucun lead pour le moment.
                  </td>
                </tr>
              ) : (
                leads.map((lead) => (
                  <tr key={lead.created_at + lead.nom} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-gray-400 whitespace-nowrap">
                      {new Date(lead.created_at!).toLocaleDateString("fr-FR")}
                    </td>
                    <td className="px-4 py-3 font-medium text-gray-900">
                      {lead.nom} {lead.prenom ?? ""}
                    </td>
                    <td className="px-4 py-3 text-gray-600">{lead.telephone}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex px-2 py-0.5 rounded text-xs font-medium ${TYPE_STYLES[lead.type]}`}>
                        {TYPE_LABELS[lead.type]}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex px-2 py-0.5 rounded text-xs font-medium ${STATUT_STYLES[lead.statut]}`}>
                        {lead.statut}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
