"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-hot-toast";
import { Send, Loader2, CheckCircle2 } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";

const OBJET_OPTIONS = [
  "Question générale",
  "Demande de devis",
  "Réservation de visite",
  "Demande de rappel",
  "Autre",
] as const;

type FormData = {
  nom: string;
  prenom: string;
  telephone: string;
  email: string;
  objet: string;
  message: string;
};

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    defaultValues: { objet: "Question générale" },
  });

  const onSubmit = async (data: FormData) => {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const result = (await response.json()) as { success: boolean; error?: string };
    if (!result.success) {
      toast.error(result.error ?? "Une erreur s'est produite. Veuillez réessayer.");
      return;
    }

    setSubmitted(true);
    reset();
  };

  if (submitted) {
    return (
      <div className="text-center py-14">
        <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-5">
          <CheckCircle2 className="text-gold" size={32} />
        </div>
        <h3 className="font-cormorant text-2xl font-bold text-navy mb-3">
          Message envoyé avec succès !
        </h3>
        <p className="text-gray-500 text-sm leading-relaxed max-w-sm mx-auto mb-6">
          Merci pour votre message. Notre équipe vous répondra dans les 24h ouvrables.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="text-gold text-sm font-medium hover:underline"
        >
          Envoyer un autre message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      {/* Nom + Prénom */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Nom *"
          {...register("nom", { required: "Le nom est requis" })}
          error={errors.nom?.message}
          autoComplete="family-name"
        />
        <Input
          label="Prénom"
          {...register("prenom")}
          error={errors.prenom?.message}
          autoComplete="given-name"
        />
      </div>

      {/* Téléphone + Email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Téléphone *"
          type="tel"
          {...register("telephone", {
            required: "Le téléphone est requis",
            pattern: { value: /^[+\d\s()-]{8,20}$/, message: "Numéro invalide" },
          })}
          error={errors.telephone?.message}
          autoComplete="tel"
        />
        <Input
          label="Email"
          type="email"
          {...register("email", {
            pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Email invalide" },
          })}
          error={errors.email?.message}
          autoComplete="email"
        />
      </div>

      {/* Objet select */}
      <div className="relative">
        <label className="block text-xs text-gray-500 mb-1.5 tracking-wide">
          Objet de votre message
        </label>
        <select
          {...register("objet")}
          className="w-full px-4 py-3.5 border border-gray-200 bg-white text-sm text-navy focus:outline-none focus:border-gold transition-colors appearance-none"
        >
          {OBJET_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
        <div className="pointer-events-none absolute right-4 top-[calc(1.5rem+14px)] -translate-y-1/2">
          <svg
            className="w-4 h-4 text-gray-400"
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
              clipRule="evenodd"
            />
          </svg>
        </div>
      </div>

      {/* Message */}
      <Textarea
        label="Votre message *"
        rows={5}
        {...register("message", {
          required: "Veuillez saisir votre message",
          minLength: { value: 10, message: "Le message doit faire au moins 10 caractères" },
        })}
        error={errors.message?.message}
      />

      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-2.5 bg-gold hover:bg-gold-dark text-white font-medium text-sm tracking-[0.08em] uppercase px-8 py-4 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <><Loader2 size={15} className="animate-spin" /> Envoi en cours…</>
          ) : (
            <><Send size={15} /> Envoyer le message</>
          )}
        </button>
        <p className="text-gray-400 text-xs">
          Réponse garantie dans les 24h ouvrables.
        </p>
      </div>
    </form>
  );
}
