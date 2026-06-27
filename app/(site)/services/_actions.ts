"use server";

import { createAdminClient } from "@/lib/supabase";

export type LeadFormData = {
  nom: string;
  prenom: string;
  telephone: string;
  email?: string;
  objet: string;
  message: string;
  service_interesse?: string;
};

export async function submitLeadAction(data: LeadFormData): Promise<void> {
  const supabase = createAdminClient();

  const { error } = await supabase.from("leads").insert({
    type: "devis",
    nom: data.nom,
    prenom: data.prenom,
    telephone: data.telephone,
    email: data.email ?? null,
    objet: data.objet,
    message: data.message,
    service_interesse: data.service_interesse ?? null,
    property_id: null,
    project_id: null,
    statut: "nouveau",
    source: "website",
    notes: null,
    created_at: new Date().toISOString(),
  });

  if (error) {
    throw new Error("Impossible d'enregistrer votre demande. Veuillez réessayer.");
  }
}
