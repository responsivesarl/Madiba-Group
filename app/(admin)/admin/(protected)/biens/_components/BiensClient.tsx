"use client";

import { useState, useTransition, useRef } from "react";
import { useRouter } from "next/navigation";
import { Plus, Pencil, Trash2, X, Loader2, Upload, PlusCircle, MinusCircle } from "lucide-react";
import { generateSlug } from "@/lib/utils";
import type { Property } from "@/lib/types";
import { upsertBienAction, deleteBienAction } from "../_actions";

const TYPE_LABELS: Record<Property["type"], string> = {
  terrain: "Terrain",
  appartement: "Appartement",
  villa: "Villa",
  bureau: "Bureau",
  commerce: "Commerce",
  autre: "Autre",
};

const STATUT_COLORS: Record<Property["statut"], string> = {
  disponible: "bg-green-100 text-green-700",
  reserve: "bg-amber-100 text-amber-700",
  vendu: "bg-gray-100 text-gray-500",
};

async function uploadFile(file: File, prefix: string): Promise<string> {
  const fd = new FormData();
  fd.append("file", file);
  fd.append("path", `${prefix}/${Date.now()}-${file.name}`);
  const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
  const data = (await res.json()) as { url?: string };
  return data.url ?? "";
}

export function BiensClient({ initialBiens }: { initialBiens: Property[] }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Property | null>(null);
  const [coverPreview, setCoverPreview] = useState("");
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  // Dynamic key-value for caracteristiques
  const [carac, setCarac] = useState<[string, string][]>([]);

  // Filters
  const [filterType, setFilterType] = useState("all");
  const [filterStatut, setFilterStatut] = useState("all");

  const visible = initialBiens.filter(
    (b) =>
      (filterType === "all" || b.type === filterType) &&
      (filterStatut === "all" || b.statut === filterStatut)
  );

  const openCreate = () => {
    setEditing(null);
    setCoverPreview("");
    setCarac([["", ""]]);
    setFormError("");
    setModalOpen(true);
  };

  const openEdit = (b: Property) => {
    setEditing(b);
    setCoverPreview(b.cover_image);
    const entries = Object.entries(b.caracteristiques ?? {}) as [string, string][];
    setCarac(entries.length ? entries : [["", ""]]);
    setFormError("");
    setModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Supprimer ce bien ?")) return;
    const { error } = await deleteBienAction(id);
    if (error) { alert(error); return; }
    startTransition(() => router.refresh());
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const url = await uploadFile(file, "biens");
    setCoverPreview(url);
    setUploading(false);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSaving(true);
    setFormError("");
    const fd = new FormData(e.currentTarget);

    const caracteristiques: Record<string, string> = {};
    carac.forEach(([k, v]) => { if (k.trim()) caracteristiques[k.trim()] = v; });

    const data: Omit<Property, "id"> = {
      title: fd.get("title") as string,
      slug: fd.get("slug") as string,
      type: fd.get("type") as Property["type"],
      description: fd.get("description") as string,
      location: fd.get("location") as string,
      city: fd.get("city") as string,
      quartier: fd.get("quartier") as string,
      superficie: Number(fd.get("superficie")),
      prix: Number(fd.get("prix")),
      statut: fd.get("statut") as Property["statut"],
      cover_image: coverPreview || (fd.get("cover_image") as string),
      images: (fd.get("images") as string).split("\n").map((s) => s.trim()).filter(Boolean),
      lat: Number(fd.get("lat")),
      lng: Number(fd.get("lng")),
      caracteristiques,
      featured: fd.get("featured") === "on",
      order_index: Number(fd.get("order_index")),
    };

    const { error } = await upsertBienAction(editing?.id ?? null, data);
    setSaving(false);
    if (error) { setFormError(error); return; }
    setModalOpen(false);
    startTransition(() => router.refresh());
  };

  const inputCls = "w-full border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:border-[#C9A84C]";
  const labelCls = "block text-xs font-medium text-gray-600 mb-1";

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Biens Immobiliers</h1>
          <p className="text-gray-400 text-sm mt-0.5">{initialBiens.length} bien(s)</p>
        </div>
        <button
          onClick={openCreate}
          className="flex items-center gap-2 bg-[#C9A84C] hover:bg-[#b8964a] text-white px-4 py-2.5 text-sm font-medium transition-colors"
        >
          <Plus size={14} /> Nouveau Bien
        </button>
      </div>

      {/* Filters */}
      <div className="flex gap-3 mb-5">
        <select value={filterType} onChange={(e) => setFilterType(e.target.value)} className="border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:border-[#C9A84C]">
          <option value="all">Tous les types</option>
          {Object.entries(TYPE_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
        <select value={filterStatut} onChange={(e) => setFilterStatut(e.target.value)} className="border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:border-[#C9A84C]">
          <option value="all">Tous les statuts</option>
          <option value="disponible">Disponible</option>
          <option value="reserve">Réservé</option>
          <option value="vendu">Vendu</option>
        </select>
        <span className="self-center text-gray-400 text-xs">{visible.length} résultat(s)</span>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-xs text-gray-500 uppercase tracking-wider border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 text-left">Titre</th>
                <th className="px-4 py-3 text-left">Type</th>
                <th className="px-4 py-3 text-left">Quartier</th>
                <th className="px-4 py-3 text-left">Superficie</th>
                <th className="px-4 py-3 text-left">Prix (FCFA)</th>
                <th className="px-4 py-3 text-left">Statut</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {visible.length === 0 ? (
                <tr><td colSpan={7} className="px-4 py-10 text-center text-gray-400">Aucun bien.</td></tr>
              ) : (
                visible.map((b) => (
                  <tr key={b.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900 max-w-[180px] truncate">{b.title}</td>
                    <td className="px-4 py-3 text-gray-600">{TYPE_LABELS[b.type]}</td>
                    <td className="px-4 py-3 text-gray-500 text-xs">{b.quartier}</td>
                    <td className="px-4 py-3 text-gray-600 tabular-nums">{b.superficie} m²</td>
                    <td className="px-4 py-3 text-gray-900 tabular-nums">{b.prix.toLocaleString("fr-FR")}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex px-2 py-0.5 rounded text-xs font-medium ${STATUT_COLORS[b.statut]}`}>
                        {b.statut}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button onClick={() => openEdit(b)} className="text-blue-500 hover:text-blue-700 p-1"><Pencil size={13} /></button>
                        <button onClick={() => handleDelete(b.id)} className="text-red-400 hover:text-red-600 p-1"><Trash2 size={13} /></button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-start justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white w-full max-w-2xl my-8 rounded-lg shadow-2xl">
            <div className="flex items-center justify-between px-6 py-4 border-b sticky top-0 bg-white rounded-t-lg">
              <h2 className="font-bold text-gray-900">{editing ? "Modifier le bien" : "Nouveau bien"}</h2>
              <button onClick={() => setModalOpen(false)} className="text-gray-400 hover:text-gray-600"><X size={18} /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {formError && <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded">{formError}</div>}

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>Titre *</label>
                  <input name="title" required defaultValue={editing?.title} className={inputCls}
                    onChange={(e) => { if (!editing) { const s = e.currentTarget.form?.querySelector<HTMLInputElement>('[name="slug"]'); if (s) s.value = generateSlug(e.target.value); } }} />
                </div>
                <div>
                  <label className={labelCls}>Slug *</label>
                  <input name="slug" required defaultValue={editing?.slug} className={inputCls} />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className={labelCls}>Type</label>
                  <select name="type" defaultValue={editing?.type ?? "terrain"} className={inputCls}>
                    {Object.entries(TYPE_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                  </select>
                </div>
                <div>
                  <label className={labelCls}>Statut</label>
                  <select name="statut" defaultValue={editing?.statut ?? "disponible"} className={inputCls}>
                    <option value="disponible">Disponible</option>
                    <option value="reserve">Réservé</option>
                    <option value="vendu">Vendu</option>
                  </select>
                </div>
                <div>
                  <label className={labelCls}>Superficie (m²)</label>
                  <input name="superficie" type="number" defaultValue={editing?.superficie} className={inputCls} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>Prix (FCFA)</label>
                  <input name="prix" type="number" defaultValue={editing?.prix} className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>Quartier</label>
                  <input name="quartier" defaultValue={editing?.quartier} className={inputCls} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>Localisation / Adresse</label>
                  <input name="location" defaultValue={editing?.location} className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>Ville</label>
                  <input name="city" defaultValue={editing?.city ?? "Douala"} className={inputCls} />
                </div>
              </div>

              <div>
                <label className={labelCls}>Description</label>
                <textarea name="description" rows={3} defaultValue={editing?.description} className={`${inputCls} resize-y`} />
              </div>

              {/* Image */}
              <div>
                <label className={labelCls}>Image principale</label>
                <div className="flex gap-2">
                  <input name="cover_image" placeholder="URL ou upload" value={coverPreview || ""} onChange={(e) => setCoverPreview(e.target.value)} className={`${inputCls} flex-1`} />
                  <button type="button" onClick={() => fileRef.current?.click()} disabled={uploading} className="flex items-center gap-1 px-3 border border-gray-200 text-gray-500 text-xs">
                    {uploading ? <Loader2 size={11} className="animate-spin" /> : <Upload size={11} />}
                  </button>
                  <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
                </div>
                {coverPreview && <img src={coverPreview} alt="preview" className="mt-2 h-16 w-auto object-cover rounded border" />}
              </div>

              <div>
                <label className={labelCls}>Galerie (une URL par ligne)</label>
                <textarea name="images" rows={2} defaultValue={(editing?.images ?? []).join("\n")} className={`${inputCls} font-mono text-xs resize-y`} />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className={labelCls}>Latitude</label>
                  <input name="lat" type="number" step="0.0001" defaultValue={editing?.lat ?? 4.05} className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>Longitude</label>
                  <input name="lng" type="number" step="0.0001" defaultValue={editing?.lng ?? 9.7} className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>Ordre</label>
                  <input name="order_index" type="number" defaultValue={editing?.order_index ?? 0} className={inputCls} />
                </div>
              </div>

              {/* Caractéristiques JSONB */}
              <div>
                <label className={labelCls}>Caractéristiques</label>
                <div className="space-y-2">
                  {carac.map(([k, v], i) => (
                    <div key={i} className="flex gap-2">
                      <input value={k} placeholder="Clé (ex : Surface)" onChange={(e) => { const c = [...carac]; c[i] = [e.target.value, c[i][1]]; setCarac(c); }} className="flex-1 border border-gray-200 px-2 py-1.5 text-xs focus:outline-none focus:border-[#C9A84C]" />
                      <input value={v} placeholder="Valeur" onChange={(e) => { const c = [...carac]; c[i] = [c[i][0], e.target.value]; setCarac(c); }} className="flex-1 border border-gray-200 px-2 py-1.5 text-xs focus:outline-none focus:border-[#C9A84C]" />
                      <button type="button" onClick={() => setCarac(carac.filter((_, j) => j !== i))} className="text-red-400 hover:text-red-600"><MinusCircle size={15} /></button>
                    </div>
                  ))}
                  <button type="button" onClick={() => setCarac([...carac, ["", ""]])} className="flex items-center gap-1 text-xs text-[#C9A84C] hover:underline">
                    <PlusCircle size={13} /> Ajouter une caractéristique
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <input name="featured" type="checkbox" defaultChecked={editing?.featured} className="accent-[#C9A84C]" />
                <label className="text-xs text-gray-600 cursor-pointer">Mettre en vedette</label>
              </div>

              <div className="flex justify-end gap-3 pt-2 border-t border-gray-100">
                <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 border border-gray-200 text-gray-600 text-sm hover:border-gray-300">Annuler</button>
                <button type="submit" disabled={saving || isPending} className="flex items-center gap-2 px-4 py-2 bg-[#C9A84C] hover:bg-[#b8964a] text-white text-sm font-medium disabled:opacity-60">
                  {(saving || isPending) && <Loader2 size={12} className="animate-spin" />}
                  {editing ? "Enregistrer" : "Créer le bien"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
