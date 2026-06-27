"use server";

import { revalidatePath } from "next/cache";
import { createAdminClient } from "@/lib/supabase";
import type { Article } from "@/lib/types";

type ArticleInput = Omit<Article, "id">;

export async function upsertArticleAction(
  id: string | null,
  data: ArticleInput
): Promise<{ error?: string }> {
  try {
    const supabase = createAdminClient();

    if (id) {
      const { error } = await supabase.from("articles").update(data).eq("id", id);
      if (error) return { error: error.message };
    } else {
      const { error } = await supabase
        .from("articles")
        .insert({ ...data, id: crypto.randomUUID() });
      if (error) return { error: error.message };
    }

    revalidatePath("/admin/actualites");
    revalidatePath("/actualites");
    return {};
  } catch (e) {
    return { error: String(e) };
  }
}

export async function deleteArticleAction(id: string): Promise<{ error?: string }> {
  try {
    const supabase = createAdminClient();
    const { error } = await supabase.from("articles").delete().eq("id", id);
    if (error) return { error: error.message };
    revalidatePath("/admin/actualites");
    revalidatePath("/actualites");
    return {};
  } catch (e) {
    return { error: String(e) };
  }
}

export async function togglePublishedAction(
  id: string,
  current: boolean
): Promise<{ error?: string }> {
  try {
    const supabase = createAdminClient();
    const now = new Date().toISOString();
    const { error } = await supabase
      .from("articles")
      .update({ published: !current, published_at: !current ? now : null })
      .eq("id", id);
    if (error) return { error: error.message };
    revalidatePath("/admin/actualites");
    revalidatePath("/actualites");
    return {};
  } catch (e) {
    return { error: String(e) };
  }
}
