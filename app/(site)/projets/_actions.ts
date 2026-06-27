"use server";

import { createAdminClient } from "@/lib/supabase";

export type InterestFormData = {
  nom: string;
  telephone: string;
  type: "visite" | "devis" | "contact";
  project_id: string;
  project_title: string;
};

const OBJET_MAP: Record<InterestFormData["type"], string> = {
  visite: "Demande de visite",
  devis: "Demande de devis",
  contact: "Demande d'information",
};

export async function submitInterest(data: InterestFormData): Promise<void> {
  const supabase = createAdminClient();

  const { error } = await supabase.from("leads").insert({
    type: data.type,
    nom: data.nom,
    prenom: null,
    telephone: data.telephone,
    email: null,
    objet: `${OBJET_MAP[data.type]} — ${data.project_title}`,
    message: null,
    project_id: data.project_id,
    property_id: null,
    service_interesse: null,
    statut: "nouveau",
    source: "website",
    notes: null,
    created_at: new Date().toISOString(),
  });

  if (error) {
    throw new Error("Impossible d'enregistrer votre demande. Veuillez réessayer.");
  }
}
