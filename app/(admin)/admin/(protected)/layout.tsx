import { redirect } from "next/navigation";
import { createServerClient } from "@/lib/supabase";
import { AdminNav } from "./_components/AdminNav";
import { LogoutButton } from "./_components/LogoutButton";

export default async function AdminProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/admin/login");

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* ── Sidebar ── */}
      <aside className="w-60 bg-[#0e1422] flex flex-col shrink-0">
        {/* Brand */}
        <div className="px-6 py-5 border-b border-white/8">
          <div className="font-bold text-lg tracking-widest">
            <span className="text-[#C9A84C]">MADIBA</span>
            <span className="text-white ml-1.5">GROUP</span>
          </div>
          <p className="text-white/30 text-[10px] tracking-[0.2em] uppercase mt-0.5">
            Administration
          </p>
        </div>

        {/* Navigation */}
        <AdminNav />

        {/* User + logout */}
        <div className="border-t border-white/8 p-4 shrink-0">
          <p className="text-white/30 text-xs truncate mb-3">{user.email}</p>
          <LogoutButton />
        </div>
      </aside>

      {/* ── Main area ── */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        {children}
      </div>
    </div>
  );
}
