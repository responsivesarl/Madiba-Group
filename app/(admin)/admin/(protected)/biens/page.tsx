import { createAdminClient } from "@/lib/supabase";
import { BiensClient } from "./_components/BiensClient";
import type { Property } from "@/lib/types";

export default async function AdminBiensPage() {
  let biens: Property[] = [];
  try {
    const supabase = createAdminClient();
    const { data } = await supabase
      .from("properties")
      .select("*")
      .order("order_index", { ascending: true });
    biens = (data as Property[]) ?? [];
  } catch {
    // DB not yet configured
  }

  return <BiensClient initialBiens={biens} />;
}
