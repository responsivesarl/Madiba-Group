import { createAdminClient } from "@/lib/supabase";
import { ActualitesClient } from "./_components/ActualitesClient";
import type { Article } from "@/lib/types";

export default async function AdminActualitesPage() {
  let articles: Article[] = [];
  try {
    const supabase = createAdminClient();
    const { data } = await supabase
      .from("articles")
      .select("*")
      .order("published_at", { ascending: false });
    articles = (data as Article[]) ?? [];
  } catch {
    // DB not yet configured
  }

  return <ActualitesClient initialArticles={articles} />;
}
