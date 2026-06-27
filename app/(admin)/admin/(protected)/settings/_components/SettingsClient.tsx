"use client";

import { useState, useTransition } from "react";
import { Loader2, Check } from "lucide-react";
import { saveSettingsAction, type SiteSettings } from "../_actions";

interface Props { initialSettings: Partial<SiteSettings> }

export function SettingsClient({ initialSettings }: Props) {
  const [isPending, startTransition] = useTransition();
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setSaved(false);
    const fd = new FormData(e.currentTarget);
    const settings: Partial<SiteSettings> = {
      company_name: fd.get("company_name") as string,
      tagline: fd.get("tagline") as string,
      description: fd.get("description") as string,
      phone_1: fd.get("phone_1") as string,
      phone_2: fd.get("phone_2") as string,
      phone_3: fd.get("phone_3") as string,
      email: fd.get("email") as string,
      address: fd.get("address") as string,
      whatsapp: fd.get("whatsapp") as string,
      rccm: fd.get("rccm") as string,
      niu: fd.get("niu") as string,
      capital: fd.get("capital") as string,
      hours_weekday: fd.get("hours_weekday") as string,
      hours_saturday: fd.get("hours_saturday") as string,
      facebook: fd.get("facebook") as string,
      instagram: fd.get("instagram") as string,
      linkedin: fd.get("linkedin") as string,
      youtube: fd.get("youtube") as string,
      stats_projets: Number(fd.get("stats_projets")),
      stats_clients: Number(fd.get("stats_clients")),
      stats_annees: Number(fd.get("stats_annees")),
      stats_satisfaction: Number(fd.get("stats_satisfaction")),
    };

    const result = await saveSettingsAction(settings);
    if (result.error) {
      setError(result.error);
      return;
    }
    startTransition(() => setSaved(true));
    setTimeout(() => setSaved(false), 3000);
  };

  const inputCls = "w-full border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:border-[#C9A84C]";
  const labelCls = "block text-xs font-medium text-gray-600 mb-1";
  const s = initialSettings;

  return (
    <div className="p-8 max-w-3xl">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Paramètres du site</h1>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded mb-5">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* ── Entreprise ── */}
        <section className="bg-white border border-gray-200 rounded-lg p-6">
          <h2 className="font-semibold text-gray-900 mb-4 pb-3 border-b border-gray-100">
            Informations de l&apos;entreprise
          </h2>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>Nom de l&apos;entreprise</label>
                <input name="company_name" defaultValue={s.company_name ?? "Madiba Group SARL"} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Slogan</label>
                <input name="tagline" defaultValue={s.tagline ?? "Une entreprise et un service de qualité"} className={inputCls} />
              </div>
            </div>
            <div>
              <label className={labelCls}>Description courte</label>
              <textarea name="description" rows={3} defaultValue={s.description} className={`${inputCls} resize-y`} />
            </div>
            <div>
              <label className={labelCls}>Adresse</label>
              <input name="address" defaultValue={s.address ?? "Rue des Écoles, Sable Bonamoussadi, Douala, Cameroun"} className={inputCls} />
            </div>
          </div>
        </section>

        {/* ── Contact ── */}
        <section className="bg-white border border-gray-200 rounded-lg p-6">
          <h2 className="font-semibold text-gray-900 mb-4 pb-3 border-b border-gray-100">
            Coordonnées
          </h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>Téléphone 1 (principal)</label>
              <input name="phone_1" defaultValue={s.phone_1 ?? "+237 6 50 60 64 78"} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>Téléphone 2</label>
              <input name="phone_2" defaultValue={s.phone_2} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>Téléphone 3 (fixe)</label>
              <input name="phone_3" defaultValue={s.phone_3} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>Email</label>
              <input name="email" type="email" defaultValue={s.email ?? "contact@madiba-group.com"} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>WhatsApp (numéro sans +)</label>
              <input name="whatsapp" defaultValue={s.whatsapp ?? "237650606478"} className={inputCls} />
            </div>
          </div>
        </section>

        {/* ── Horaires ── */}
        <section className="bg-white border border-gray-200 rounded-lg p-6">
          <h2 className="font-semibold text-gray-900 mb-4 pb-3 border-b border-gray-100">
            Horaires d&apos;ouverture
          </h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>Lundi – Vendredi</label>
              <input name="hours_weekday" defaultValue={s.hours_weekday ?? "8h00 – 18h00"} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>Samedi</label>
              <input name="hours_saturday" defaultValue={s.hours_saturday ?? "9h00 – 13h00"} className={inputCls} />
            </div>
          </div>
        </section>

        {/* ── Légal ── */}
        <section className="bg-white border border-gray-200 rounded-lg p-6">
          <h2 className="font-semibold text-gray-900 mb-4 pb-3 border-b border-gray-100">
            Informations légales
          </h2>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className={labelCls}>RCCM</label>
              <input name="rccm" defaultValue={s.rccm ?? "RC/DLA/2023/B/XXXX"} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>NIU</label>
              <input name="niu" defaultValue={s.niu ?? "M023XXXXXXXXX"} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>Capital social</label>
              <input name="capital" defaultValue={s.capital ?? "1 000 000 FCFA"} className={inputCls} />
            </div>
          </div>
        </section>

        {/* ── Réseaux ── */}
        <section className="bg-white border border-gray-200 rounded-lg p-6">
          <h2 className="font-semibold text-gray-900 mb-4 pb-3 border-b border-gray-100">
            Réseaux sociaux
          </h2>
          <div className="grid grid-cols-2 gap-4">
            {[
              { name: "facebook",  label: "Facebook URL" },
              { name: "instagram", label: "Instagram URL" },
              { name: "linkedin",  label: "LinkedIn URL" },
              { name: "youtube",   label: "YouTube URL" },
            ].map(({ name, label }) => (
              <div key={name}>
                <label className={labelCls}>{label}</label>
                <input name={name} defaultValue={(s as Record<string, string | number | undefined>)[name] as string ?? ""} placeholder="https://…" className={inputCls} />
              </div>
            ))}
          </div>
        </section>

        {/* ── Chiffres clés ── */}
        <section className="bg-white border border-gray-200 rounded-lg p-6">
          <h2 className="font-semibold text-gray-900 mb-4 pb-3 border-b border-gray-100">
            Chiffres clés (section statistiques)
          </h2>
          <div className="grid grid-cols-4 gap-4">
            <div>
              <label className={labelCls}>Projets réalisés</label>
              <input name="stats_projets" type="number" defaultValue={s.stats_projets ?? 15} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>Clients satisfaits</label>
              <input name="stats_clients" type="number" defaultValue={s.stats_clients ?? 200} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>Années d&apos;expérience</label>
              <input name="stats_annees" type="number" defaultValue={s.stats_annees ?? 10} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>Taux satisfaction (%)</label>
              <input name="stats_satisfaction" type="number" defaultValue={s.stats_satisfaction ?? 98} className={inputCls} />
            </div>
          </div>
        </section>

        {/* ── Submit ── */}
        <div className="flex items-center gap-4">
          <button
            type="submit"
            disabled={isPending}
            className="flex items-center gap-2 bg-[#C9A84C] hover:bg-[#b8964a] text-white px-6 py-3 text-sm font-medium transition-colors disabled:opacity-60"
          >
            {isPending ? (
              <Loader2 size={14} className="animate-spin" />
            ) : saved ? (
              <Check size={14} />
            ) : null}
            {saved ? "Enregistré !" : "Enregistrer les modifications"}
          </button>
          {saved && (
            <span className="text-green-600 text-sm">Paramètres mis à jour avec succès.</span>
          )}
        </div>
      </form>
    </div>
  );
}
