"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-hot-toast";
import { CalendarDays, FileText, Loader2, CheckCircle2 } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { submitPropertyLead, type PropertyLeadData } from "../../_actions";

type VisitData = { nom: string; telephone: string; date_souhaitee: string };
type QuoteData = { nom: string; telephone: string; message: string };

type FormCardProps = { title: string; icon: React.ReactNode; children: React.ReactNode };

function FormCard({ title, icon, children }: FormCardProps) {
  return (
    <div className="border border-gray-100 p-7 flex flex-col h-full">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 bg-gold/10 flex items-center justify-center text-gold shrink-0">
          {icon}
        </div>
        <h3 className="font-cormorant text-2xl font-bold text-navy">{title}</h3>
      </div>
      <div className="h-0.5 w-8 bg-gold mb-6" />
      {children}
    </div>
  );
}

// ─── Visit form ────────────────────────────────────────────────────────────────

function VisitForm({ propertyId, propertyTitle }: { propertyId: string; propertyTitle: string }) {
  const [done, setDone] = useState(false);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<VisitData>();

  const onSubmit = async (data: VisitData) => {
    try {
      const payload: PropertyLeadData = {
        nom: data.nom,
        telephone: data.telephone,
        type: "visite",
        property_id: propertyId,
        property_title: propertyTitle,
        date_souhaitee: data.date_souhaitee,
      };
      await submitPropertyLead(payload);
      setDone(true);
      reset();
    } catch {
      toast.error("Erreur d'envoi. Veuillez nous appeler directement.");
    }
  };

  if (done) {
    return (
      <div className="text-center py-6 flex-1 flex flex-col items-center justify-center">
        <CheckCircle2 className="text-gold mb-3" size={36} />
        <p className="font-cormorant text-xl font-bold text-navy mb-1">Demande envoyée !</p>
        <p className="text-gray-500 text-sm mb-4">Nous vous recontacterons pour confirmer la visite.</p>
        <button onClick={() => setDone(false)} className="text-gold text-sm hover:underline">
          Nouvelle demande
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4 flex-1 flex flex-col">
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
      <Input
        label="Date souhaitée"
        type="date"
        {...register("date_souhaitee")}
        error={errors.date_souhaitee?.message}
      />
      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-auto w-full flex items-center justify-center gap-2 bg-gold hover:bg-gold-dark text-white font-medium text-sm tracking-[0.08em] uppercase py-3.5 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {isSubmitting ? <><Loader2 size={14} className="animate-spin" /> Envoi…</> : "Demander une visite"}
      </button>
    </form>
  );
}

// ─── Quote form ────────────────────────────────────────────────────────────────

function QuoteForm({ propertyId, propertyTitle }: { propertyId: string; propertyTitle: string }) {
  const [done, setDone] = useState(false);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<QuoteData>();

  const onSubmit = async (data: QuoteData) => {
    try {
      const payload: PropertyLeadData = {
        nom: data.nom,
        telephone: data.telephone,
        type: "devis",
        property_id: propertyId,
        property_title: propertyTitle,
        message: data.message,
      };
      await submitPropertyLead(payload);
      setDone(true);
      reset();
    } catch {
      toast.error("Erreur d'envoi. Veuillez nous appeler directement.");
    }
  };

  if (done) {
    return (
      <div className="text-center py-6 flex-1 flex flex-col items-center justify-center">
        <CheckCircle2 className="text-gold mb-3" size={36} />
        <p className="font-cormorant text-xl font-bold text-navy mb-1">Demande envoyée !</p>
        <p className="text-gray-500 text-sm mb-4">Nous préparerons votre devis et vous recontacterons sous 24h.</p>
        <button onClick={() => setDone(false)} className="text-gold text-sm hover:underline">
          Nouvelle demande
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4 flex-1 flex flex-col">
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
      <Textarea
        label="Votre message"
        rows={4}
        {...register("message")}
        error={errors.message?.message}
      />
      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-auto w-full flex items-center justify-center gap-2 border border-gold text-gold hover:bg-gold hover:text-white font-medium text-sm tracking-[0.08em] uppercase py-3.5 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {isSubmitting ? <><Loader2 size={14} className="animate-spin" /> Envoi…</> : "Demander un devis"}
      </button>
    </form>
  );
}

// ─── Exported compound ─────────────────────────────────────────────────────────

type Props = { propertyId: string; propertyTitle: string };

export function PropertyForms({ propertyId, propertyTitle }: Props) {
  return (
    <div id="formulaires" className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <FormCard title="Demander une visite" icon={<CalendarDays size={18} />}>
        <VisitForm propertyId={propertyId} propertyTitle={propertyTitle} />
      </FormCard>
      <FormCard title="Demander un devis" icon={<FileText size={18} />}>
        <QuoteForm propertyId={propertyId} propertyTitle={propertyTitle} />
      </FormCard>
    </div>
  );
}
