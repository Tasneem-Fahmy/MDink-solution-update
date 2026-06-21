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

export const Route = createFileRoute("/_authenticated/admin/clients")({
  beforeLoad: requireAdmin,
  component: ClientsPage,
});

function ClientsPage() {
  const { data: clients = [] } = useQuery({
    queryKey: ["admin-clients"],
    queryFn: async () => (await supabase.from("profiles").select("*").order("created_at", { ascending: false })).data ?? [],
  });

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">العملاء (الأطباء)</h1>
      <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-card">
        <table className="w-full text-sm">
          <thead className="border-b border-border bg-muted/40 text-xs uppercase text-muted-foreground">
            <tr>
              <th className="px-4 py-3 text-right">الاسم</th>
              <th className="px-4 py-3 text-right">Username</th>
              <th className="px-4 py-3 text-right">التخصص</th>
              <th className="px-4 py-3 text-right">الحالة</th>
              <th className="px-4 py-3 text-right">تاريخ التسجيل</th>
            </tr>
          </thead>
          <tbody>
            {clients.map((c) => (
              <tr key={c.id} className="border-b border-border last:border-0">
                <td className="px-4 py-3 font-medium">{c.full_name}</td>
                <td className="px-4 py-3" dir="ltr">/dr/{c.username}</td>
                <td className="px-4 py-3">{c.specialty ?? "—"}</td>
                <td className="px-4 py-3">{c.is_published ? <span className="text-brand">منشور</span> : <span className="text-muted-foreground">مسودة</span>}</td>
                <td className="px-4 py-3 text-xs text-muted-foreground">{new Date(c.created_at).toLocaleDateString("ar-EG")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
