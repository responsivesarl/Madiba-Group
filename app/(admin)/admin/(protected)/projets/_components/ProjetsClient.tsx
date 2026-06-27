"use client";

import { useState, useTransition, useRef } from "react";
import { useRouter } from "next/navigation";
import { Plus, Pencil, Trash2, Star, X, Loader2, Upload } from "lucide-react";
import { generateSlug } from "@/lib/utils";
import type { Project } from "@/lib/types";
import {
  upsertProjectAction,
  deleteProjectAction,
  toggleFeaturedAction,
} from "../_actions";

// ─── Helpers ──────────────────────────────────────────────────────────────────

const STATUS_LABELS: Record<Project["status"], string> = {
  en_cours: "En cours",
  livre: "Livré",
  a_venir: "À venir",
};

const STATUS_COLORS: Record<Project["status"], string> = {
  en_cours: "bg-blue-100 text-blue-700",
  livre: "bg-green-100 text-green-700",
  a_venir: "bg-amber-100 text-amber-700",
};

async function uploadFile(file: File, prefix: string): Promise<string> {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("path", `${prefix}/${Date.now()}-${file.name}`);
  const res = await fetch("/api/admin/upload", { method: "POST", body: formData });
  const data = (await res.json()) as { url?: string; error?: string };
  if (!data.url) throw new Error(data.error ?? "Upload failed");
  return data.url;
}

// ─── Component ─────────────────────────────────────────────────────────────────

export function ProjetsClient({ initialProjects }: { initialProjects: Project[] }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Project | null>(null);
  const [coverPreview, setCoverPreview] = useState("");
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  const openCreate = () => {
    setEditing(null);
    setCoverPreview("");
    setFormError("");
    setModalOpen(true);
  };

  const openEdit = (p: Project) => {
    setEditing(p);
    setCoverPreview(p.cover_image);
    setFormError("");
    setModalOpen(true);
  };

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Supprimer le projet "${title}" ? Cette action est irréversible.`)) return;
    const { error } = await deleteProjectAction(id);
    if (error) { alert(error); return; }
    startTransition(() => router.refresh());
  };

  const handleToggleFeatured = async (p: Project) => {
    await toggleFeaturedAction(p.id, p.featured);
    startTransition(() => router.refresh());
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadFile(file, "projets");
      setCoverPreview(url);
    } catch {
      alert("Erreur lors de l'upload. Vérifiez le bucket Supabase Storage.");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSaving(true);
    setFormError("");
    const fd = new FormData(e.currentTarget);

    const data: Omit<Project, "id" | "created_at" | "updated_at"> = {
      title: fd.get("title") as string,
      slug: fd.get("slug") as string,
      short_description: fd.get("short_description") as string,
      description: fd.get("description") as string,
      location: fd.get("location") as string,
      city: fd.get("city") as string,
      status: fd.get("status") as Project["status"],
      progress_percent: Number(fd.get("progress_percent")),
      surface_totale: Number(fd.get("surface_totale")),
      nombre_logements: Number(fd.get("nombre_logements")),
      prix_a_partir: Number(fd.get("prix_a_partir")),
      cover_image: coverPreview || (fd.get("cover_image") as string),
      images: (fd.get("images") as string).split("\n").map((s) => s.trim()).filter(Boolean),
      brochure_url: fd.get("brochure_url") as string,
      google_maps_url: fd.get("google_maps_url") as string,
      lat: Number(fd.get("lat")),
      lng: Number(fd.get("lng")),
      featured: fd.get("featured") === "on",
      order_index: Number(fd.get("order_index")),
    };

    const { error } = await upsertProjectAction(editing?.id ?? null, data);
    setSaving(false);

    if (error) {
      setFormError(error);
      return;
    }

    setModalOpen(false);
    startTransition(() => router.refresh());
  };

  const inputCls = "w-full border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:border-[#C9A84C] transition-colors";
  const labelCls = "block text-xs font-medium text-gray-600 mb-1";

  return (
    <div className="p-8">
      {/* Page header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Projets</h1>
          <p className="text-gray-400 text-sm mt-0.5">{initialProjects.length} projet(s)</p>
        </div>
        <button
          onClick={openCreate}
          className="flex items-center gap-2 bg-[#C9A84C] hover:bg-[#b8964a] text-white px-4 py-2.5 text-sm font-medium transition-colors"
        >
          <Plus size={14} /> Nouveau Projet
        </button>
      </div>

      {/* Table */}
      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-xs text-gray-500 uppercase tracking-wider border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 text-left">Titre</th>
                <th className="px-4 py-3 text-left">Statut</th>
                <th className="px-4 py-3 text-left">Localisation</th>
                <th className="px-4 py-3 text-left">Progression</th>
                <th className="px-4 py-3 text-left w-10">★</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {initialProjects.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-10 text-center text-gray-400">
                    Aucun projet. Créez votre premier projet.
                  </td>
                </tr>
              ) : (
                initialProjects.map((p) => (
                  <tr key={p.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900 max-w-[200px] truncate">
                      {p.title}
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex px-2 py-0.5 rounded text-xs font-medium ${STATUS_COLORS[p.status]}`}>
                        {STATUS_LABELS[p.status]}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-gray-500 text-xs">{p.location}, {p.city}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2 min-w-[100px]">
                        <div className="flex-1 bg-gray-100 h-1.5 rounded-full">
                          <div
                            className="bg-[#C9A84C] h-1.5 rounded-full"
                            style={{ width: `${p.progress_percent}%` }}
                          />
                        </div>
                        <span className="text-gray-400 text-xs tabular-nums">{p.progress_percent}%</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => handleToggleFeatured(p)}
                        className={`transition-colors ${p.featured ? "text-[#C9A84C]" : "text-gray-200 hover:text-gray-400"}`}
                        title={p.featured ? "Retirer de la vitrine" : "Mettre en vedette"}
                      >
                        <Star size={15} fill={p.featured ? "currentColor" : "none"} />
                      </button>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => openEdit(p)}
                          className="text-blue-500 hover:text-blue-700 transition-colors p-1"
                          title="Modifier"
                        >
                          <Pencil size={13} />
                        </button>
                        <button
                          onClick={() => handleDelete(p.id, p.title)}
                          className="text-red-400 hover:text-red-600 transition-colors p-1"
                          title="Supprimer"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── Modal ── */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-start justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white w-full max-w-2xl my-8 rounded-lg shadow-2xl">
            {/* Modal header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 sticky top-0 bg-white rounded-t-lg">
              <h2 className="font-bold text-gray-900">
                {editing ? "Modifier le projet" : "Nouveau projet"}
              </h2>
              <button onClick={() => setModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                <X size={18} />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              {formError && (
                <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded">
                  {formError}
                </div>
              )}

              {/* Titre + Slug */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>Titre *</label>
                  <input
                    name="title"
                    required
                    defaultValue={editing?.title}
                    className={inputCls}
                    onChange={(e) => {
                      // auto-fill slug only when creating
                      if (!editing) {
                        const slugInput = e.currentTarget.form?.querySelector<HTMLInputElement>('[name="slug"]');
                        if (slugInput) slugInput.value = generateSlug(e.target.value);
                      }
                    }}
                  />
                </div>
                <div>
                  <label className={labelCls}>Slug *</label>
                  <input name="slug" required defaultValue={editing?.slug} className={inputCls} />
                </div>
              </div>

              {/* Short description */}
              <div>
                <label className={labelCls}>Courte description</label>
                <input name="short_description" defaultValue={editing?.short_description} className={inputCls} />
              </div>

              {/* Description */}
              <div>
                <label className={labelCls}>Description complète *</label>
                <textarea
                  name="description"
                  required
                  rows={4}
                  defaultValue={editing?.description}
                  className={`${inputCls} resize-y`}
                />
              </div>

              {/* Location + City */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>Quartier / Zone</label>
                  <input name="location" defaultValue={editing?.location} className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>Ville</label>
                  <input name="city" defaultValue={editing?.city ?? "Douala"} className={inputCls} />
                </div>
              </div>

              {/* Status + Progress */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>Statut</label>
                  <select name="status" defaultValue={editing?.status ?? "en_cours"} className={inputCls}>
                    <option value="en_cours">En cours</option>
                    <option value="livre">Livré</option>
                    <option value="a_venir">À venir</option>
                  </select>
                </div>
                <div>
                  <label className={labelCls}>Progression (%)</label>
                  <input
                    name="progress_percent"
                    type="range"
                    min={0}
                    max={100}
                    defaultValue={editing?.progress_percent ?? 0}
                    className="w-full mt-2"
                  />
                </div>
              </div>

              {/* Surface + Logements + Prix */}
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className={labelCls}>Surface totale (m²)</label>
                  <input name="surface_totale" type="number" defaultValue={editing?.surface_totale} className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>Nb logements</label>
                  <input name="nombre_logements" type="number" defaultValue={editing?.nombre_logements} className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>Prix à partir (FCFA)</label>
                  <input name="prix_a_partir" type="number" defaultValue={editing?.prix_a_partir} className={inputCls} />
                </div>
              </div>

              {/* Cover image */}
              <div>
                <label className={labelCls}>Image principale</label>
                <div className="flex gap-2">
                  <input
                    name="cover_image"
                    placeholder="https://… ou uploader ci-contre"
                    defaultValue={editing?.cover_image}
                    value={coverPreview || undefined}
                    onChange={(e) => setCoverPreview(e.target.value)}
                    className={`${inputCls} flex-1`}
                  />
                  <button
                    type="button"
                    onClick={() => fileRef.current?.click()}
                    disabled={uploading}
                    className="flex items-center gap-1.5 px-3 border border-gray-200 text-gray-500 hover:border-gray-300 text-xs whitespace-nowrap"
                  >
                    {uploading ? <Loader2 size={12} className="animate-spin" /> : <Upload size={12} />}
                    {uploading ? "Upload…" : "Upload"}
                  </button>
                  <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
                </div>
                {coverPreview && (
                  <img src={coverPreview} alt="Aperçu" className="mt-2 h-20 w-auto object-cover rounded border" />
                )}
              </div>

              {/* Gallery URLs */}
              <div>
                <label className={labelCls}>Galerie (une URL par ligne)</label>
                <textarea
                  name="images"
                  rows={3}
                  defaultValue={(editing?.images ?? []).join("\n")}
                  placeholder={"https://…\nhttps://…"}
                  className={`${inputCls} resize-y font-mono text-xs`}
                />
              </div>

              {/* Brochure + Maps */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>Brochure PDF (URL)</label>
                  <input name="brochure_url" defaultValue={editing?.brochure_url} className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>Google Maps embed URL</label>
                  <input name="google_maps_url" defaultValue={editing?.google_maps_url} className={inputCls} />
                </div>
              </div>

              {/* Lat + Lng + Order + Featured */}
              <div className="grid grid-cols-4 gap-4">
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
                <div className="flex flex-col justify-end pb-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input name="featured" type="checkbox" defaultChecked={editing?.featured} className="accent-[#C9A84C]" />
                    <span className="text-xs text-gray-600">Vedette</span>
                  </label>
                </div>
              </div>

              {/* Actions */}
              <div className="flex justify-end gap-3 pt-2 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 border border-gray-200 text-gray-600 text-sm hover:border-gray-300"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  disabled={saving || isPending}
                  className="flex items-center gap-2 px-4 py-2 bg-[#C9A84C] hover:bg-[#b8964a] text-white text-sm font-medium transition-colors disabled:opacity-60"
                >
                  {(saving || isPending) && <Loader2 size={12} className="animate-spin" />}
                  {editing ? "Enregistrer" : "Créer le projet"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
