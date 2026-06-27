"use server";

import { createAdminClient } from "@/lib/supabase";

export type PropertyLeadData = {
  nom: string;
  telephone: string;
  type: "visite" | "devis";
  property_id: string;
  property_title: string;
  message?: string;
  date_souhaitee?: string;
};

export async function submitPropertyLead(data: PropertyLeadData): Promise<void> {
  const supabase = createAdminClient();

  const objet =
    data.type === "visite"
      ? `Demande de visite — ${data.property_title}`
      : `Demande de devis — ${data.property_title}`;

  const message =
    data.type === "visite" && data.date_souhaitee
      ? `Date souhaitée : ${data.date_souhaitee}${data.message ? `\n\n${data.message}` : ""}`
      : (data.message ?? null);

  const { error } = await supabase.from("leads").insert({
    type: data.type,
    nom: data.nom,
    prenom: null,
    telephone: data.telephone,
    email: null,
    objet,
    message,
    property_id: data.property_id,
    project_id: null,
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
