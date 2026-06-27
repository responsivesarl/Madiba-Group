"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Download, X, Trash2, ChevronDown } from "lucide-react";
import type { Lead } from "@/lib/types";
import { updateLeadStatusAction, updateLeadNotesAction, deleteLeadAction } from "../_actions";

// ─── Constants ────────────────────────────────────────────────────────────────

const STATUT_LABELS: Record<Lead["statut"], string> = {
  nouveau:  "Nouveau",
  en_cours: "En cours",
  traite:   "Traité",
  archive:  "Archivé",
};

const STATUT_COLORS: Record<Lead["statut"], string> = {
  nouveau:  "bg-blue-100 text-blue-700",
  en_cours: "bg-amber-100 text-amber-700",
  traite:   "bg-green-100 text-green-700",
  archive:  "bg-gray-100 text-gray-500",
};

const TYPE_LABELS: Record<Lead["type"], string> = {
  contact: "Contact",
  devis:   "Devis",
  visite:  "Visite",
  rappel:  "Rappel",
};

const TYPE_COLORS: Record<Lead["type"], string> = {
  contact: "bg-gray-100 text-gray-700",
  devis:   "bg-purple-100 text-purple-700",
  visite:  "bg-blue-100 text-blue-700",
  rappel:  "bg-orange-100 text-orange-700",
};

// ─── Component ─────────────────────────────────────────────────────────────────

export function LeadsClient({ initialLeads }: { initialLeads: Lead[] }) {
  const router = useRouter();
  const [, startTransition] = useTransition();

  const [filterType, setFilterType] = useState<string>("all");
  const [filterStatut, setFilterStatut] = useState<string>("all");
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [editingNotes, setEditingNotes] = useState<Record<string, string>>({});

  // Filtered list
  const visible = initialLeads.filter(
    (l) =>
      (filterType === "all" || l.type === filterType) &&
      (filterStatut === "all" || l.statut === filterStatut)
  );

  const handleStatusChange = async (id: string, statut: Lead["statut"]) => {
    await updateLeadStatusAction(id, statut);
    startTransition(() => router.refresh());
  };

  const handleNotesBlur = async (id: string) => {
    const notes = editingNotes[id];
    if (notes === undefined) return;
    await updateLeadNotesAction(id, notes);
    startTransition(() => router.refresh());
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Supprimer ce lead ?")) return;
    if (selectedLead?.id === id) setSelectedLead(null);
    await deleteLeadAction(id);
    startTransition(() => router.refresh());
  };

  // CSV export from current filtered data
  const exportCSV = () => {
    const headers = ["Date", "Nom", "Prénom", "Téléphone", "Email", "Objet", "Type", "Statut", "Notes"];
    const rows = visible.map((l) => [
      l.created_at ? new Date(l.created_at).toLocaleDateString("fr-FR") : "",
      l.nom,
      l.prenom ?? "",
      l.telephone,
      l.email ?? "",
      l.objet ?? "",
      l.type,
      l.statut,
      (l.notes ?? "").replace(/,/g, ";"),
    ]);
    const csvContent = [headers, ...rows]
      .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const blob = new Blob(["﻿" + csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `leads-madiba-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Leads & Contacts</h1>
          <p className="text-gray-400 text-sm mt-0.5">
            {visible.length} / {initialLeads.length} lead(s)
          </p>
        </div>
        <button
          onClick={exportCSV}
          className="flex items-center gap-2 border border-gray-200 hover:border-gray-300 text-gray-600 px-4 py-2.5 text-sm font-medium transition-colors"
        >
          <Download size={14} /> Exporter CSV
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-5">
        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          className="border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:border-[#C9A84C]"
        >
          <option value="all">Tous les types</option>
          {Object.entries(TYPE_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
        <select
          value={filterStatut}
          onChange={(e) => setFilterStatut(e.target.value)}
          className="border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:border-[#C9A84C]"
        >
          <option value="all">Tous les statuts</option>
          {Object.entries(STATUT_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
      </div>

      {/* Table */}
      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-xs text-gray-500 uppercase tracking-wider border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 text-left">Date</th>
                <th className="px-4 py-3 text-left">Nom</th>
                <th className="px-4 py-3 text-left">Téléphone</th>
                <th className="px-4 py-3 text-left">Email</th>
                <th className="px-4 py-3 text-left">Type</th>
                <th className="px-4 py-3 text-left">Statut</th>
                <th className="px-4 py-3 text-left">Notes</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {visible.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-4 py-10 text-center text-gray-400">
                    Aucun lead correspondant aux filtres.
                  </td>
                </tr>
              ) : (
                visible.map((lead) => {
                  const id = lead.id ?? (lead.created_at + lead.nom);
                  return (
                    <tr
                      key={id}
                      className="hover:bg-gray-50 cursor-pointer"
                      onClick={() => setSelectedLead(lead)}
                    >
                      <td className="px-4 py-3 text-gray-400 text-xs whitespace-nowrap">
                        {lead.created_at ? new Date(lead.created_at).toLocaleDateString("fr-FR") : "—"}
                      </td>
                      <td className="px-4 py-3 font-medium text-gray-900">
                        {lead.nom} {lead.prenom ?? ""}
                      </td>
                      <td className="px-4 py-3 text-gray-600">
                        <a href={`tel:${lead.telephone}`} className="hover:text-[#C9A84C]" onClick={(e) => e.stopPropagation()}>
                          {lead.telephone}
                        </a>
                      </td>
                      <td className="px-4 py-3 text-gray-500 text-xs truncate max-w-[160px]">
                        {lead.email ?? "—"}
                      </td>
                      <td className="px-4 py-3">
                        <span className={`inline-flex px-2 py-0.5 rounded text-xs font-medium ${TYPE_COLORS[lead.type]}`}>
                          {TYPE_LABELS[lead.type]}
                        </span>
                      </td>
                      <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                        <div className="relative">
                          <select
                            value={lead.statut}
                            onChange={(e) => handleStatusChange(id, e.target.value as Lead["statut"])}
                            className={`appearance-none pl-2 pr-6 py-0.5 rounded text-xs font-medium border-0 cursor-pointer focus:outline-none focus:ring-1 focus:ring-[#C9A84C] ${STATUT_COLORS[lead.statut]}`}
                          >
                            {Object.entries(STATUT_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                          </select>
                          <ChevronDown size={10} className="absolute right-1 top-1/2 -translate-y-1/2 pointer-events-none text-current opacity-60" />
                        </div>
                      </td>
                      <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                        <input
                          value={editingNotes[id] ?? lead.notes ?? ""}
                          onChange={(e) => setEditingNotes({ ...editingNotes, [id]: e.target.value })}
                          onBlur={() => handleNotesBlur(id)}
                          placeholder="Ajouter une note…"
                          className="w-40 border-0 bg-transparent text-xs text-gray-500 focus:outline-none focus:bg-gray-100 focus:px-2 rounded transition-all"
                        />
                      </td>
                      <td className="px-4 py-3 text-right" onClick={(e) => e.stopPropagation()}>
                        <button onClick={() => handleDelete(id)} className="text-red-400 hover:text-red-600 p-1">
                          <Trash2 size={13} />
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail modal */}
      {selectedLead && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white w-full max-w-md rounded-lg shadow-2xl">
            <div className="flex items-center justify-between px-6 py-4 border-b">
              <h2 className="font-bold text-gray-900">Détail du lead</h2>
              <button onClick={() => setSelectedLead(null)} className="text-gray-400 hover:text-gray-600">
                <X size={18} />
              </button>
            </div>
            <div className="p-6 space-y-3 text-sm">
              {[
                ["Nom", `${selectedLead.nom} ${selectedLead.prenom ?? ""}`],
                ["Téléphone", selectedLead.telephone],
                ["Email", selectedLead.email ?? "—"],
                ["Objet", selectedLead.objet ?? "—"],
                ["Type", TYPE_LABELS[selectedLead.type]],
                ["Statut", STATUT_LABELS[selectedLead.statut]],
                ["Source", selectedLead.source ?? "—"],
                ["Projet lié", selectedLead.project_id ?? "—"],
                ["Bien lié", selectedLead.property_id ?? "—"],
                ["Notes", selectedLead.notes ?? "—"],
                ["Date", selectedLead.created_at ? new Date(selectedLead.created_at).toLocaleString("fr-FR") : "—"],
              ].map(([label, value]) => (
                <div key={label} className="flex gap-3">
                  <dt className="text-gray-400 w-28 shrink-0">{label}</dt>
                  <dd className="text-gray-900 font-medium break-all">{value}</dd>
                </div>
              ))}

              {selectedLead.message && (
                <div className="pt-2 border-t">
                  <p className="text-gray-400 text-xs mb-1">Message</p>
                  <p className="text-gray-700 text-sm whitespace-pre-wrap">{selectedLead.message}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
