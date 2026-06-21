import { createFileRoute, redirect } from "@tanstack/react-router";
import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { z } from "zod";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Save, Trash2, Plus, ToggleLeft, ToggleRight } from "lucide-react";

async function requireAdmin() {
  const { data: u } = await supabase.auth.getUser();
  if (!u.user) throw redirect({ to: "/auth" });
  const { data: roles } = await supabase.from("user_roles").select("role").eq("user_id", u.user.id);
  if (!roles?.some((r) => ["super_admin", "admin", "moderator"].includes(r.role))) {
    throw redirect({ to: "/dashboard" });
  }
}

export const Route = createFileRoute("/_authenticated/admin/links")({
  beforeLoad: requireAdmin,
  component: AdminLinks,
});

const schema = z.object({
  title: z.string().trim().min(2).max(120),
  subtitle: z.string().trim().max(200).optional().or(z.literal("")),
  url: z.string().trim().url().max(500),
  platform_type: z.enum(["web", "instagram", "facebook", "linkedin", "youtube", "tiktok", "other"]),
  accent_color: z.string().trim().regex(/^#?[0-9a-fA-F]{3,8}$/).max(9).optional().or(z.literal("")),
  sort_order: z.coerce.number().int().min(0).max(9999),
});

type FormState = z.infer<typeof schema>;
const EMPTY: FormState = { title: "", subtitle: "", url: "", platform_type: "web", accent_color: "", sort_order: 0 };

function AdminLinks() {
  const qc = useQueryClient();
  const { data: links, isLoading } = useQuery({
    queryKey: ["admin-links"],
    queryFn: async () => {
      const { data, error } = await supabase.from("dynamic_links").select("*").order("sort_order");
      if (error) throw error;
      return data ?? [];
    },
  });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>(EMPTY);

  async function save() {
    const parsed = schema.safeParse(form);
    if (!parsed.success) { toast.error(parsed.error.issues[0]?.message ?? "بيانات غير صحيحة"); return; }
    const payload = {
      ...parsed.data,
      subtitle: parsed.data.subtitle || null,
      accent_color: parsed.data.accent_color
        ? (parsed.data.accent_color.startsWith("#") ? parsed.data.accent_color : `#${parsed.data.accent_color}`)
        : null,
    };
    const { error } = editingId
      ? await supabase.from("dynamic_links").update(payload).eq("id", editingId)
      : await supabase.from("dynamic_links").insert(payload);
    if (error) { toast.error(error.message); return; }
    toast.success("تم الحفظ");
    qc.invalidateQueries({ queryKey: ["admin-links"] });
    qc.invalidateQueries({ queryKey: ["public-dynamic-links"] });
    setEditingId(null); setForm(EMPTY);
  }

  async function toggle(id: string, current: boolean) {
    const { error } = await supabase.from("dynamic_links").update({ is_active: !current }).eq("id", id);
    if (error) toast.error(error.message);
    else { qc.invalidateQueries({ queryKey: ["admin-links"] }); qc.invalidateQueries({ queryKey: ["public-dynamic-links"] }); }
  }

  async function remove(id: string) {
    if (!confirm("حذف الرابط؟")) return;
    const { error } = await supabase.from("dynamic_links").delete().eq("id", id);
    if (error) toast.error(error.message);
    else { qc.invalidateQueries({ queryKey: ["admin-links"] }); toast.success("تم الحذف"); }
  }

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold">إدارة الروابط الديناميكية</h1>
        <p className="mt-1 text-muted-foreground">روابط تظهر في صفحة /links وكصناديق زرقاء قابلة للنقر.</p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <div className="rounded-2xl glass-card p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold">{editingId ? "تعديل رابط" : "رابط جديد"}</h2>
            {editingId && <Button size="sm" variant="ghost" onClick={() => { setEditingId(null); setForm(EMPTY); }}><Plus className="ml-1 h-4 w-4" /> جديد</Button>}
          </div>
          <div className="mt-4 grid gap-3">
            <div><Label>العنوان</Label><Input value={form.title} maxLength={120} onChange={(e) => setForm({ ...form, title: e.target.value })} /></div>
            <div><Label>الوصف الفرعي</Label><Input value={form.subtitle} maxLength={200} onChange={(e) => setForm({ ...form, subtitle: e.target.value })} /></div>
            <div><Label>الرابط</Label><Input type="url" value={form.url} maxLength={500} onChange={(e) => setForm({ ...form, url: e.target.value })} /></div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <Label>المنصة</Label>
                <select value={form.platform_type} onChange={(e) => setForm({ ...form, platform_type: e.target.value as FormState["platform_type"] })}
                  className="mt-2 h-9 w-full rounded-md border border-input bg-background px-3 text-sm">
                  <option value="web">موقع</option><option value="instagram">Instagram</option>
                  <option value="facebook">Facebook</option><option value="linkedin">LinkedIn</option>
                  <option value="youtube">YouTube</option><option value="tiktok">TikTok</option>
                  <option value="other">أخرى</option>
                </select>
              </div>
              <div><Label>اللون (#hex)</Label><Input value={form.accent_color} placeholder="#0077B6" maxLength={9} onChange={(e) => setForm({ ...form, accent_color: e.target.value })} /></div>
            </div>
            <div><Label>الترتيب</Label><Input type="number" value={form.sort_order} onChange={(e) => setForm({ ...form, sort_order: Number(e.target.value) })} /></div>
            <Button onClick={save} className="gradient-hero text-brand-foreground"><Save className="ml-1 h-4 w-4" /> حفظ</Button>
          </div>
        </div>

        <div className="rounded-2xl glass-card p-6">
          <h2 className="text-lg font-bold">الروابط ({links?.length ?? 0})</h2>
          {isLoading ? <div className="mt-3 text-sm text-muted-foreground">جاري التحميل…</div> : (
            <ul className="mt-4 space-y-3">
              {links?.map((l) => (
                <li key={l.id} className="flex items-center gap-3 rounded-xl border border-border bg-background/40 p-3">
                  <div className="h-8 w-8 rounded-lg" style={{ background: l.accent_color ?? "#0077B6" }} />
                  <button onClick={() => { setEditingId(l.id); setForm({ title: l.title, subtitle: l.subtitle ?? "", url: l.url, platform_type: (l.platform_type as FormState["platform_type"]) ?? "web", accent_color: l.accent_color ?? "", sort_order: l.sort_order }); }} className="min-w-0 flex-1 text-right">
                    <div className="truncate text-sm font-semibold">{l.title}</div>
                    <div className="truncate text-[11px] text-muted-foreground">{l.url}</div>
                  </button>
                  <Button size="icon" variant="ghost" onClick={() => toggle(l.id, l.is_active)} aria-label="تفعيل/إيقاف">
                    {l.is_active ? <ToggleRight className="h-5 w-5 text-emerald-500" /> : <ToggleLeft className="h-5 w-5 text-muted-foreground" />}
                  </Button>
                  <Button size="icon" variant="ghost" onClick={() => remove(l.id)} aria-label="حذف"><Trash2 className="h-4 w-4 text-destructive" /></Button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}