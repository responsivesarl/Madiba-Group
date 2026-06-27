"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-hot-toast";
import { Send, Loader2, CheckCircle2 } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { submitLeadAction, type LeadFormData } from "../../_actions";

type FormData = {
  nom: string;
  prenom: string;
  telephone: string;
  email: string;
  objet: string;
  message: string;
};

type QuoteFormProps = {
  serviceTitle: string;
  serviceSlug: string;
};

export function QuoteForm({ serviceTitle, serviceSlug }: QuoteFormProps) {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    defaultValues: {
      objet: `Demande de devis — ${serviceTitle}`,
    },
  });

  const onSubmit = async (formData: FormData) => {
    try {
      const payload: LeadFormData = {
        nom: formData.nom,
        prenom: formData.prenom,
        telephone: formData.telephone,
        email: formData.email || undefined,
        objet: formData.objet,
        message: formData.message,
        service_interesse: serviceSlug,
      };
      await submitLeadAction(payload);
      setSubmitted(true);
      reset();
    } catch {
      toast.error("Une erreur s'est produite. Veuillez réessayer ou nous appeler directement.");
    }
  };

  if (submitted) {
    return (
      <div className="bg-cream border border-gold/20 p-10 text-center">
        <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-5">
          <CheckCircle2 className="text-gold" size={32} />
        </div>
        <h3 className="font-cormorant text-2xl font-bold text-navy mb-3">
          Demande envoyée avec succès !
        </h3>
        <p className="text-gray-500 text-sm leading-relaxed max-w-md mx-auto">
          Nous avons bien reçu votre demande de devis pour{" "}
          <span className="font-medium text-navy">{serviceTitle}</span>. Notre
          équipe vous contactera dans les 24h ouvrées.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="mt-6 text-gold text-sm font-medium hover:underline"
        >
          Envoyer une autre demande
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      {/* Nom + Prénom */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <Input
            label="Nom *"
            {...register("nom", { required: "Le nom est requis" })}
            error={errors.nom?.message}
            autoComplete="family-name"
          />
        </div>
        <div>
          <Input
            label="Prénom *"
            {...register("prenom", { required: "Le prénom est requis" })}
            error={errors.prenom?.message}
            autoComplete="given-name"
          />
        </div>
      </div>

      {/* Téléphone + Email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <Input
            label="Téléphone *"
            type="tel"
            {...register("telephone", {
              required: "Le numéro de téléphone est requis",
              pattern: {
                value: /^[+\d\s()-]{8,20}$/,
                message: "Numéro de téléphone invalide",
              },
            })}
            error={errors.telephone?.message}
            autoComplete="tel"
          />
        </div>
        <div>
          <Input
            label="Email (facultatif)"
            type="email"
            {...register("email", {
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Adresse email invalide",
              },
            })}
            error={errors.email?.message}
            autoComplete="email"
          />
        </div>
      </div>

      {/* Objet */}
      <Input
        label="Objet de la demande"
        {...register("objet")}
        error={errors.objet?.message}
      />

      {/* Message */}
      <Textarea
        label="Votre message *"
        rows={5}
        {...register("message", {
          required: "Veuillez décrire votre projet",
          minLength: { value: 20, message: "Le message doit faire au moins 20 caractères" },
        })}
        error={errors.message?.message}
      />

      <button
        type="submit"
        disabled={isSubmitting}
        className="group w-full flex items-center justify-center gap-3 bg-gold hover:bg-gold-dark text-white font-medium text-sm tracking-[0.08em] uppercase py-4 px-8 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {isSubmitting ? (
          <>
            <Loader2 size={16} className="animate-spin" />
            Envoi en cours…
          </>
        ) : (
          <>
            <Send size={16} />
            Envoyer ma demande
          </>
        )}
      </button>

      <p className="text-gray-400 text-xs text-center">
        Vos données sont traitées de manière confidentielle et ne seront jamais partagées.
      </p>
    </form>
  );
}
