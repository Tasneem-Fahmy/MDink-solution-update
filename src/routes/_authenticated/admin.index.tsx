import { createFileRoute, redirect } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Users, MessageSquare, Globe2 } from "lucide-react";

async function requireAdmin() {
  const { data: u } = await supabase.auth.getUser();
  if (!u.user) throw redirect({ to: "/auth" });
  const { data: roles } = await supabase.from("user_roles").select("role").eq("user_id", u.user.id);
  if (!roles?.some((r) => ["super_admin", "admin", "moderator"].includes(r.role))) {
    throw redirect({ to: "/dashboard" });
  }
}

export const Route = createFileRoute("/_authenticated/admin/")({
  beforeLoad: requireAdmin,
  component: AdminHome,
});

function AdminHome() {
  const { data: counts } = useQuery({
    queryKey: ["admin-counts"],
    queryFn: async () => {
      const [doctors, leads, published] = await Promise.all([
        supabase.from("profiles").select("*", { count: "exact", head: true }),
        supabase.from("leads").select("*", { count: "exact", head: true }).eq("status", "new"),
        supabase.from("profiles").select("*", { count: "exact", head: true }).eq("is_published", true),
      ]);
      return { doctors: doctors.count ?? 0, leads: leads.count ?? 0, published: published.count ?? 0 };
    },
  });

  const cards = [
    { icon: Users, label: "إجمالي الأطباء", value: counts?.doctors ?? "—" },
    { icon: Globe2, label: "مواقع منشورة", value: counts?.published ?? "—" },
    { icon: MessageSquare, label: "Leads جديدة", value: counts?.leads ?? "—" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">لوحة الأدمن</h1>
        <p className="mt-1 text-muted-foreground">نظرة شاملة على كل عملاء MDink.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        {cards.map((c) => (
          <div key={c.label} className="rounded-2xl border border-border bg-card p-6 shadow-card">
            <c.icon className="h-5 w-5 text-brand" />
            <div className="mt-3 text-3xl font-bold">{c.value}</div>
            <div className="text-xs text-muted-foreground">{c.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
