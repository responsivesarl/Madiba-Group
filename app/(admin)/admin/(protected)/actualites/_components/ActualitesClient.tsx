"use client";

import { useState, useTransition, useRef } from "react";
import { useRouter } from "next/navigation";
import { Plus, Pencil, Trash2, Eye, EyeOff, X, Loader2, Upload } from "lucide-react";
import { generateSlug } from "@/lib/utils";
import type { Article } from "@/lib/types";
import { upsertArticleAction, deleteArticleAction, togglePublishedAction } from "../_actions";

const CATEGORY_LABELS: Record<Article["category"], string> = {
  actualite: "Actualité",
  evenement: "Événement",
  communique: "Communiqué",
  conseil: "Conseil",
};

const CATEGORY_COLORS: Record<Article["category"], string> = {
  actualite: "bg-blue-100 text-blue-700",
  evenement: "bg-purple-100 text-purple-700",
  communique: "bg-amber-100 text-amber-700",
  conseil: "bg-green-100 text-green-700",
};

async function uploadFile(file: File): Promise<string> {
  const fd = new FormData();
  fd.append("file", file);
  fd.append("path", `articles/${Date.now()}-${file.name}`);
  const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
  const data = (await res.json()) as { url?: string };
  return data.url ?? "";
}

export function ActualitesClient({ initialArticles }: { initialArticles: Article[] }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Article | null>(null);
  const [coverPreview, setCoverPreview] = useState("");
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  const openCreate = () => { setEditing(null); setCoverPreview(""); setFormError(""); setModalOpen(true); };
  const openEdit = (a: Article) => { setEditing(a); setCoverPreview(a.cover_image); setFormError(""); setModalOpen(true); };

  const handleDelete = async (id: string) => {
    if (!confirm("Supprimer cet article ?")) return;
    const { error } = await deleteArticleAction(id);
    if (error) { alert(error); return; }
    startTransition(() => router.refresh());
  };

  const handleTogglePublished = async (a: Article) => {
    await togglePublishedAction(a.id, a.published);
    startTransition(() => router.refresh());
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const url = await uploadFile(file);
    setCoverPreview(url);
    setUploading(false);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSaving(true);
    setFormError("");
    const fd = new FormData(e.currentTarget);
    const published = fd.get("published") === "on";

    const data: Omit<Article, "id"> = {
      title: fd.get("title") as string,
      slug: fd.get("slug") as string,
      category: fd.get("category") as Article["category"],
      content: fd.get("content") as string,
      excerpt: fd.get("excerpt") as string,
      cover_image: coverPreview || (fd.get("cover_image") as string),
      published,
      published_at: published
        ? (fd.get("published_at") as string) || new Date().toISOString()
        : editing?.published_at ?? new Date().toISOString(),
      author: fd.get("author") as string,
      tags: (fd.get("tags") as string).split(",").map((t) => t.trim()).filter(Boolean),
    };

    const { error } = await upsertArticleAction(editing?.id ?? null, data);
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
          <h1 className="text-2xl font-bold text-gray-900">Actualités</h1>
          <p className="text-gray-400 text-sm mt-0.5">{initialArticles.length} article(s)</p>
        </div>
        <button onClick={openCreate} className="flex items-center gap-2 bg-[#C9A84C] hover:bg-[#b8964a] text-white px-4 py-2.5 text-sm font-medium">
          <Plus size={14} /> Nouvel Article
        </button>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-xs text-gray-500 uppercase tracking-wider border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 text-left">Titre</th>
                <th className="px-4 py-3 text-left">Catégorie</th>
                <th className="px-4 py-3 text-left">Auteur</th>
                <th className="px-4 py-3 text-left">Date pub.</th>
                <th className="px-4 py-3 text-left">Statut</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {initialArticles.length === 0 ? (
                <tr><td colSpan={6} className="px-4 py-10 text-center text-gray-400">Aucun article.</td></tr>
              ) : (
                initialArticles.map((a) => (
                  <tr key={a.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900 max-w-[240px] truncate">{a.title}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex px-2 py-0.5 rounded text-xs font-medium ${CATEGORY_COLORS[a.category]}`}>
                        {CATEGORY_LABELS[a.category]}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-gray-500 text-xs">{a.author}</td>
                    <td className="px-4 py-3 text-gray-400 text-xs">
                      {a.published_at ? new Date(a.published_at).toLocaleDateString("fr-FR") : "—"}
                    </td>
                    <td className="px-4 py-3">
                      <button onClick={() => handleTogglePublished(a)} className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-xs font-medium transition-colors ${a.published ? "bg-green-100 text-green-700 hover:bg-green-200" : "bg-gray-100 text-gray-500 hover:bg-gray-200"}`}>
                        {a.published ? <Eye size={11} /> : <EyeOff size={11} />}
                        {a.published ? "Publié" : "Brouillon"}
                      </button>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button onClick={() => openEdit(a)} className="text-blue-500 hover:text-blue-700 p-1"><Pencil size={13} /></button>
                        <button onClick={() => handleDelete(a.id)} className="text-red-400 hover:text-red-600 p-1"><Trash2 size={13} /></button>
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
              <h2 className="font-bold text-gray-900">{editing ? "Modifier l'article" : "Nouvel article"}</h2>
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

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>Catégorie</label>
                  <select name="category" defaultValue={editing?.category ?? "actualite"} className={inputCls}>
                    {Object.entries(CATEGORY_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                  </select>
                </div>
                <div>
                  <label className={labelCls}>Auteur</label>
                  <input name="author" defaultValue={editing?.author ?? "Direction Générale, Madiba Group"} className={inputCls} />
                </div>
              </div>

              <div>
                <label className={labelCls}>Extrait *</label>
                <textarea name="excerpt" required rows={2} defaultValue={editing?.excerpt} className={`${inputCls} resize-y`} />
              </div>

              <div>
                <label className={labelCls}>Contenu complet</label>
                <textarea name="content" rows={6} defaultValue={editing?.content} className={`${inputCls} resize-y`} />
              </div>

              <div>
                <label className={labelCls}>Image principale</label>
                <div className="flex gap-2">
                  <input name="cover_image" placeholder="URL" value={coverPreview || ""} onChange={(e) => setCoverPreview(e.target.value)} className={`${inputCls} flex-1`} />
                  <button type="button" onClick={() => fileRef.current?.click()} disabled={uploading} className="flex items-center gap-1 px-3 border border-gray-200 text-gray-500 text-xs">
                    {uploading ? <Loader2 size={11} className="animate-spin" /> : <Upload size={11} />}
                  </button>
                  <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
                </div>
                {coverPreview && <img src={coverPreview} alt="preview" className="mt-2 h-16 w-auto object-cover rounded border" />}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>Tags (séparés par virgule)</label>
                  <input name="tags" defaultValue={(editing?.tags ?? []).join(", ")} className={inputCls} placeholder="immobilier, Douala, investissement" />
                </div>
                <div>
                  <label className={labelCls}>Date de publication</label>
                  <input name="published_at" type="date" defaultValue={editing?.published_at?.slice(0, 10) ?? new Date().toISOString().slice(0, 10)} className={inputCls} />
                </div>
              </div>

              <div className="flex items-center gap-2">
                <input name="published" type="checkbox" defaultChecked={editing?.published} className="accent-[#C9A84C]" />
                <label className="text-xs text-gray-600 cursor-pointer">Publier immédiatement</label>
              </div>

              <div className="flex justify-end gap-3 pt-2 border-t border-gray-100">
                <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 border border-gray-200 text-gray-600 text-sm hover:border-gray-300">Annuler</button>
                <button type="submit" disabled={saving || isPending} className="flex items-center gap-2 px-4 py-2 bg-[#C9A84C] hover:bg-[#b8964a] text-white text-sm font-medium disabled:opacity-60">
                  {(saving || isPending) && <Loader2 size={12} className="animate-spin" />}
                  {editing ? "Enregistrer" : "Créer l'article"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
