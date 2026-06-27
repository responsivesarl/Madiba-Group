import { createAdminClient } from "@/lib/supabase";
import { LeadsClient } from "./_components/LeadsClient";
import type { Lead } from "@/lib/types";

export default async function AdminLeadsPage() {
  let leads: Lead[] = [];
  try {
    const supabase = createAdminClient();
    const { data } = await supabase
      .from("leads")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(200);
    leads = (data as Lead[]) ?? [];
  } catch {
    // DB not yet configured
  }

  return <LeadsClient initialLeads={leads} />;
}
