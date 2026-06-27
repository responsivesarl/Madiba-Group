"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-hot-toast";
import { CalendarDays, FileText, MessageCircle, Loader2, CheckCircle2 } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { submitInterest, type InterestFormData } from "../../_actions";

type FormData = {
  nom: string;
  telephone: string;
  type: "visite" | "devis" | "contact";
};

const REQUEST_TYPES = [
  { value: "visite"  as const, label: "Visite",       description: "Visite sur site",         icon: CalendarDays },
  { value: "devis"   as const, label: "Devis",         description: "Devis personnalisé",       icon: FileText },
  { value: "contact" as const, label: "Info",          description: "Plus d'informations",      icon: MessageCircle },
];

type InterestFormProps = {
  projectId: string;
  projectTitle: string;
};

export function InterestForm({ projectId, projectTitle }: InterestFormProps) {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ defaultValues: { type: "visite" } });

  const selectedType = watch("type");

  const onSubmit = async (data: FormData) => {
    try {
      const payload: InterestFormData = {
        nom: data.nom,
        telephone: data.telephone,
        type: data.type,
        project_id: projectId,
        project_title: projectTitle,
      };
      await submitInterest(payload);
      setSubmitted(true);
      reset();
    } catch {
      toast.error("Une erreur s'est produite. Veuillez nous appeler directement.");
    }
  };

  if (submitted) {
    return (
      <div className="text-center py-8">
        <div className="w-14 h-14 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="text-gold" size={28} />
        </div>
        <h3 className="font-cormorant text-xl font-bold text-navy mb-2">Demande envoyée !</h3>
        <p className="text-gray-500 text-sm mb-5">
          Notre équipe vous rappellera dans les plus brefs délais.
        </p>
        <button onClick={() => setSubmitted(false)} className="text-gold text-sm font-medium hover:underline">
          Envoyer une autre demande
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div>
        <p className="text-xs text-gray-400 uppercase tracking-wider mb-3">Type de demande</p>
        <div className="grid grid-cols-3 gap-2">
          {REQUEST_TYPES.map(({ value, label, description, icon: Icon }) => {
            const active = selectedType === value;
            return (
              <button
                key={value}
                type="button"
                onClick={() => setValue("type", value)}
                aria-pressed={active}
                className={`flex flex-col items-center gap-2 border p-3 text-center transition-all duration-200 text-xs ${
                  active ? "border-gold bg-gold/5 text-navy" : "border-gray-200 text-gray-500 hover:border-gold/40"
                }`}
              >
                <Icon size={18} className={active ? "text-gold" : "text-gray-400"} aria-hidden="true" />
                <span className="font-medium">{label}</span>
                <span className="text-[10px] leading-tight text-gray-400 hidden sm:block">{description}</span>
              </button>
            );
          })}
        </div>
        <input type="hidden" {...register("type", { required: true })} />
      </div>

      <Input
        label="Nom complet *"
        {...register("nom", { required: "Votre nom est requis" })}
        error={errors.nom?.message}
        autoComplete="name"
      />

      <Input
        label="Téléphone *"
        type="tel"
        {...register("telephone", {
          required: "Votre numéro est requis",
          pattern: { value: /^[+\d\s()-]{8,20}$/, message: "Numéro invalide" },
        })}
        error={errors.telephone?.message}
        autoComplete="tel"
      />

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full flex items-center justify-center gap-2 bg-gold hover:bg-gold-dark text-white font-medium text-sm tracking-[0.08em] uppercase py-4 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {isSubmitting ? <><Loader2 size={15} className="animate-spin" /> Envoi…</> : "Envoyer ma demande"}
      </button>
    </form>
  );
}
