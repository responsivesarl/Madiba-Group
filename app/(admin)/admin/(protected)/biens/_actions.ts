"use server";

import { revalidatePath } from "next/cache";
import { createAdminClient } from "@/lib/supabase";
import type { Property } from "@/lib/types";

type PropertyInput = Omit<Property, "id">;

export async function upsertBienAction(
  id: string | null,
  data: PropertyInput
): Promise<{ error?: string }> {
  try {
    const supabase = createAdminClient();

    if (id) {
      const { error } = await supabase.from("properties").update(data).eq("id", id);
      if (error) return { error: error.message };
    } else {
      const { error } = await supabase
        .from("properties")
        .insert({ ...data, id: crypto.randomUUID() });
      if (error) return { error: error.message };
    }

    revalidatePath("/admin/biens");
    revalidatePath("/opportunites");
    revalidatePath("/");
    return {};
  } catch (e) {
    return { error: String(e) };
  }
}

export async function deleteBienAction(id: string): Promise<{ error?: string }> {
  try {
    const supabase = createAdminClient();
    const { error } = await supabase.from("properties").delete().eq("id", id);
    if (error) return { error: error.message };
    revalidatePath("/admin/biens");
    revalidatePath("/opportunites");
    return {};
  } catch (e) {
    return { error: String(e) };
  }
}
