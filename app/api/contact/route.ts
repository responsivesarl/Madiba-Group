import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase";
import type { Lead } from "@/lib/types";

const OBJET_TO_TYPE: Record<string, Lead["type"]> = {
  "Question générale": "contact",
  "Demande de devis": "devis",
  "Réservation de visite": "visite",
  "Demande de rappel": "rappel",
  "Autre": "contact",
};

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      nom?: string;
      prenom?: string;
      telephone?: string;
      email?: string;
      objet?: string;
      message?: string;
    };

    const { nom, prenom, telephone, email, objet, message } = body;

    if (!nom || !telephone || !message) {
      return NextResponse.json(
        { success: false, error: "Champs obligatoires manquants (nom, téléphone, message)." },
        { status: 400 }
      );
    }

    const type: Lead["type"] = OBJET_TO_TYPE[objet ?? ""] ?? "contact";

    const supabase = createAdminClient();
    const { error: dbError } = await supabase.from("leads").insert({
      type,
      nom,
      prenom: prenom || null,
      telephone,
      email: email || null,
      objet: objet || "Question générale",
      message,
      property_id: null,
      project_id: null,
      service_interesse: null,
      statut: "nouveau",
      source: "website",
      notes: null,
      created_at: new Date().toISOString(),
    });

    if (dbError) {
      console.error("[contact/route] Supabase insert error:", dbError.message);
      // Non-blocking: proceed even if DB insert fails (log the lead server-side)
    }

    // Optional: email notification via Resend
    // Install with: npm install resend
    // Then set RESEND_API_KEY in .env.local
    if (process.env.RESEND_API_KEY) {
      try {
        // `resend` package is optional — install with: npm install resend
        type ResendModule = {
          Resend: new (key: string) => {
            emails: { send: (o: Record<string, unknown>) => Promise<unknown> };
          };
        };
        // @ts-expect-error — optional peer dependency; install with: npm install resend
        const { Resend } = (await import("resend")) as unknown as ResendModule;
        const resend = new Resend(process.env.RESEND_API_KEY);
        await resend.emails.send({
          from: "Madiba Group <noreply@madiba-group.com>",
          to: ["contact@madiba-group.com"],
          replyTo: email || undefined,
          subject: `[Contact Site] ${objet ?? "Nouveau message"} — ${nom}`,
          html: `
            <h2>Nouveau message depuis le site Madiba Group</h2>
            <table>
              <tr><td><strong>Nom</strong></td><td>${nom} ${prenom ?? ""}</td></tr>
              <tr><td><strong>Téléphone</strong></td><td>${telephone}</td></tr>
              <tr><td><strong>Email</strong></td><td>${email ?? "Non renseigné"}</td></tr>
              <tr><td><strong>Objet</strong></td><td>${objet ?? "—"}</td></tr>
            </table>
            <hr/>
            <p><strong>Message :</strong></p>
            <p>${message.replace(/\n/g, "<br/>")}</p>
          `,
        });
      } catch {
        // resend not installed or send failed — non-blocking
      }
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { success: false, error: "Erreur serveur. Veuillez réessayer ou nous appeler directement." },
      { status: 500 }
    );
  }
}
