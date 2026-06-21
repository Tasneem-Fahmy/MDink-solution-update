import { createFileRoute, redirect } from "@tanstack/react-router";
import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { z } from "zod";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Shield, Trash2, UserPlus } from "lucide-react";

async function requireSuperAdmin() {
  const { data: u } = await supabase.auth.getUser();
  if (!u.user) throw redirect({ to: "/auth" });
  const { data: roles } = await supabase.from("user_roles").select("role").eq("user_id", u.user.id);
  if (!roles?.some((r) => ["super_admin", "admin"].includes(r.role))) {
    throw redirect({ to: "/dashboard" });
  }
}

export const Route = createFileRoute("/_authenticated/admin/team")({
  beforeLoad: requireSuperAdmin,
  component: AdminTeam,
});

const addSchema = z.object({
  email: z.string().trim().email().max(160),
  role: z.enum(["super_admin", "admin", "moderator"]),
});

type Row = { id: string; user_id: string; role: string; email: string | null; full_name: string | null };

function AdminTeam() {
  const qc = useQueryClient();
  const { data: rows, isLoading } = useQuery<Row[]>({
    queryKey: ["admin-team"],
    queryFn: async () => {
      const { data: roles, error } = await supabase
        .from("user_roles")
        .select("id,user_id,role")
        .in("role", ["super_admin", "admin", "moderator"]);
      if (error) throw error;
      if (!roles?.length) return [];
      const ids = Array.from(new Set(roles.map((r) => r.user_id)));
      const { data: profs } = await supabase.from("profiles").select("id,email,full_name").in("id", ids);
      const map = new Map((profs ?? []).map((p) => [p.id, p]));
      return roles.map((r) => ({
        id: r.id, user_id: r.user_id, role: r.role,
        email: map.get(r.user_id)?.email ?? null,
        full_name: map.get(r.user_id)?.full_name ?? null,
      }));
    },
  });

  const [email, setEmail] = useState("");
  const [role, setRole] = useState<"super_admin" | "admin" | "moderator">("admin");

  async function add() {
    const parsed = addSchema.safeParse({ email, role });
    if (!parsed.success) { toast.error("بريد غير صحيح"); return; }
    const { data: prof, error: pErr } = await supabase
      .from("profiles").select("id").eq("email", parsed.data.email).maybeSingle();
    if (pErr) { toast.error(pErr.message); return; }
    if (!prof) { toast.error("لا يوجد حساب مسجل بهذا البريد. اطلب من المستخدم التسجيل أولاً."); return; }
    const { error } = await supabase.from("user_roles").insert({ user_id: prof.id, role: parsed.data.role });
    if (error) { toast.error(error.message); return; }
    toast.success("تمت إضافة الصلاحية");
    setEmail("");
    qc.invalidateQueries({ queryKey: ["admin-team"] });
  }

  async function removeRole(rowId: string, currentRole: string) {
    const superAdmins = rows?.filter((r) => r.role === "super_admin") ?? [];
    if (currentRole === "super_admin" && superAdmins.length <= 1) {
      toast.error("لا يمكن حذف آخر Super Admin");
      return;
    }
    if (!confirm("إزالة هذه الصلاحية؟")) return;
    const { error } = await supabase.from("user_roles").delete().eq("id", rowId);
    if (error) toast.error(error.message);
    else { qc.invalidateQueries({ queryKey: ["admin-team"] }); toast.success("تمت الإزالة"); }
  }

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold">فريق الإدارة</h1>
        <p className="mt-1 text-muted-foreground">يمكن لأكثر من أدمن إدارة المنصة — حتى لا تُفقد السيطرة بفقدان حساب واحد.</p>
      </header>

      <div className="rounded-2xl glass-card p-6">
        <h2 className="text-lg font-bold">إضافة أدمن جديد</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto_auto]">
          <div>
            <Label>البريد الإلكتروني (لحساب مسجّل)</Label>
            <Input type="email" maxLength={160} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="user@example.com" />
          </div>
          <div>
            <Label>الصلاحية</Label>
            <select value={role} onChange={(e) => setRole(e.target.value as typeof role)} className="mt-2 h-9 rounded-md border border-input bg-background px-3 text-sm">
              <option value="super_admin">Super Admin</option>
              <option value="admin">Admin</option>
              <option value="moderator">Moderator</option>
            </select>
          </div>
          <Button onClick={add} className="mt-auto gradient-hero text-brand-foreground"><UserPlus className="ml-1 h-4 w-4" /> إضافة</Button>
        </div>
      </div>

      <div className="rounded-2xl glass-card p-6">
        <h2 className="text-lg font-bold">الأدمنز الحاليون ({rows?.length ?? 0})</h2>
        {isLoading ? <div className="mt-3 text-sm text-muted-foreground">جاري التحميل…</div> : (
          <ul className="mt-4 space-y-3">
            {rows?.map((r) => (
              <li key={r.id} className="flex items-center gap-3 rounded-xl border border-border bg-background/40 p-3">
                <Shield className="h-5 w-5 text-brand" />
                <div className="min-w-0 flex-1">
                  <div className="truncate font-semibold">{r.full_name ?? r.email ?? r.user_id}</div>
                  <div className="truncate text-[11px] text-muted-foreground">{r.email}</div>
                </div>
                <span className="rounded-full bg-brand/10 px-2 py-0.5 text-[10px] font-semibold text-brand">{r.role}</span>
                <Button size="icon" variant="ghost" onClick={() => removeRole(r.id, r.role)} aria-label="حذف"><Trash2 className="h-4 w-4 text-destructive" /></Button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}