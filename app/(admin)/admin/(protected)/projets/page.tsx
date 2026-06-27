import { createAdminClient } from "@/lib/supabase";
import { ProjetsClient } from "./_components/ProjetsClient";
import type { Project } from "@/lib/types";

export default async function AdminProjetsPage() {
  let projects: Project[] = [];
  try {
    const supabase = createAdminClient();
    const { data } = await supabase
      .from("projects")
      .select("*")
      .order("order_index", { ascending: true });
    projects = (data as Project[]) ?? [];
  } catch {
    // DB not yet configured
  }

  return <ProjetsClient initialProjects={projects} />;
}
