"use server";

import { revalidatePath } from "next/cache";
import { createAdminClient } from "@/lib/supabase";

export type SiteSettings = {
  company_name: string;
  tagline: string;
  description: string;
  phone_1: string;
  phone_2: string;
  phone_3: string;
  email: string;
  address: string;
  whatsapp: string;
  rccm: string;
  niu: string;
  capital: string;
  hours_weekday: string;
  hours_saturday: string;
  facebook: string;
  instagram: string;
  linkedin: string;
  youtube: string;
  stats_projets: number;
  stats_clients: number;
  stats_annees: number;
  stats_satisfaction: number;
};

export async function getSettingsAction(): Promise<Partial<SiteSettings>> {
  try {
    const supabase = createAdminClient();
    const { data } = await supabase
      .from("site_settings")
      .select("*")
      .limit(1)
      .single();
    return data ?? {};
  } catch {
    return {};
  }
}

export async function saveSettingsAction(
  settings: Partial<SiteSettings>
): Promise<{ error?: string }> {
  try {
    const supabase = createAdminClient();

    // Try upsert with id=1 (single settings row)
    const { error } = await supabase.from("site_settings").upsert({
      id: 1,
      ...settings,
      updated_at: new Date().toISOString(),
    });

    if (error) return { error: error.message };

    revalidatePath("/");
    revalidatePath("/contact");
    revalidatePath("/a-propos");
    return {};
  } catch (e) {
    return { error: String(e) };
  }
}
