import { createFileRoute, redirect } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

async function requireAdmin() {
  const { data: u } = await supabase.auth.getUser();
  if (!u.user) throw redirect({ to: "/auth" });
  const { data: roles } = await supabase.from("user_roles").select("role").eq("user_id", u.user.id);
  if (!roles?.some((r) => ["super_admin", "admin", "moderator"].includes(r.role))) {
    throw redirect({ to: "/dashboard" });
  }
}

export const Route = createFileRoute("/_authenticated/admin/leads")({
  beforeLoad: requireAdmin,
  component: LeadsPage,
});

function LeadsPage() {
  const { data: leads = [] } = useQuery({
    queryKey: ["admin-leads"],
    queryFn: async () => (await supabase.from("leads").select("*").order("created_at", { ascending: false })).data ?? [],
  });

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">طلبات التواصل (Leads)</h1>
      <div className="space-y-3">
        {leads.map((l) => (
          <div key={l.id} className="rounded-2xl border border-border bg-card p-5 shadow-card">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="font-semibold">{l.name}</div>
                <div className="text-xs text-muted-foreground" dir="ltr">{l.email}{l.phone ? ` · ${l.phone}` : ""}</div>
              </div>
              <div className="text-xs text-muted-foreground">{new Date(l.created_at).toLocaleString("ar-EG")}</div>
            </div>
            {l.specialty && <div className="mt-2 text-xs text-brand">التخصص: {l.specialty}</div>}
            <p className="mt-3 text-sm whitespace-pre-line">{l.message}</p>
          </div>
        ))}
        {leads.length === 0 && <div className="rounded-2xl border border-dashed border-border bg-card p-12 text-center text-muted-foreground">لا توجد طلبات بعد.</div>}
      </div>
    </div>
  );
}
