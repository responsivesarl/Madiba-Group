"use server";

import { revalidatePath } from "next/cache";
import { createAdminClient } from "@/lib/supabase";
import type { Project } from "@/lib/types";

type ProjectInput = Omit<Project, "id" | "created_at" | "updated_at">;

export async function upsertProjectAction(
  id: string | null,
  data: ProjectInput
): Promise<{ error?: string }> {
  try {
    const supabase = createAdminClient();
    const now = new Date().toISOString();

    if (id) {
      const { error } = await supabase
        .from("projects")
        .update({ ...data, updated_at: now })
        .eq("id", id);
      if (error) return { error: error.message };
    } else {
      const { error } = await supabase.from("projects").insert({
        ...data,
        id: crypto.randomUUID(),
        created_at: now,
        updated_at: now,
      });
      if (error) return { error: error.message };
    }

    revalidatePath("/admin/projets");
    revalidatePath("/projets");
    revalidatePath("/");
    return {};
  } catch (e) {
    return { error: String(e) };
  }
}

export async function deleteProjectAction(id: string): Promise<{ error?: string }> {
  try {
    const supabase = createAdminClient();
    const { error } = await supabase.from("projects").delete().eq("id", id);
    if (error) return { error: error.message };
    revalidatePath("/admin/projets");
    revalidatePath("/projets");
    revalidatePath("/");
    return {};
  } catch (e) {
    return { error: String(e) };
  }
}

export async function toggleFeaturedAction(
  id: string,
  current: boolean
): Promise<{ error?: string }> {
  try {
    const supabase = createAdminClient();
    const { error } = await supabase
      .from("projects")
      .update({ featured: !current })
      .eq("id", id);
    if (error) return { error: error.message };
    revalidatePath("/admin/projets");
    revalidatePath("/");
    return {};
  } catch (e) {
    return { error: String(e) };
  }
}
