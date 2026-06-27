"use server";

import { revalidatePath } from "next/cache";
import { createAdminClient } from "@/lib/supabase";
import type { Lead } from "@/lib/types";

export async function updateLeadStatusAction(
  id: string,
  statut: Lead["statut"]
): Promise<{ error?: string }> {
  try {
    const supabase = createAdminClient();
    const { error } = await supabase.from("leads").update({ statut }).eq("id", id);
    if (error) return { error: error.message };
    revalidatePath("/admin/leads");
    revalidatePath("/admin/dashboard");
    return {};
  } catch (e) {
    return { error: String(e) };
  }
}

export async function updateLeadNotesAction(
  id: string,
  notes: string
): Promise<{ error?: string }> {
  try {
    const supabase = createAdminClient();
    const { error } = await supabase.from("leads").update({ notes }).eq("id", id);
    if (error) return { error: error.message };
    revalidatePath("/admin/leads");
    return {};
  } catch (e) {
    return { error: String(e) };
  }
}

export async function deleteLeadAction(id: string): Promise<{ error?: string }> {
  try {
    const supabase = createAdminClient();
    const { error } = await supabase.from("leads").delete().eq("id", id);
    if (error) return { error: error.message };
    revalidatePath("/admin/leads");
    revalidatePath("/admin/dashboard");
    return {};
  } catch (e) {
    return { error: String(e) };
  }
}
