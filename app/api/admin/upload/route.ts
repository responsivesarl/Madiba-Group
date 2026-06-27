import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase";

const BUCKET = "madiba-media";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;

    if (!file || file.size === 0) {
      return NextResponse.json({ error: "Aucun fichier reçu." }, { status: 400 });
    }

    const ext = file.name.split(".").pop() ?? "jpg";
    const path = (formData.get("path") as string) || `uploads/${Date.now()}.${ext}`;

    const supabase = createAdminClient();

    const { error: uploadError } = await supabase.storage
      .from(BUCKET)
      .upload(path, file, { contentType: file.type, upsert: true });

    if (uploadError) throw new Error(uploadError.message);

    const { data } = supabase.storage.from(BUCKET).getPublicUrl(path);

    return NextResponse.json({ url: data.publicUrl, path });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}
