import { createFileRoute, redirect } from "@tanstack/react-router";
import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { z } from "zod";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Plus, Trash2, Save, Eye, EyeOff } from "lucide-react";

async function requireAdmin() {
  const { data: u } = await supabase.auth.getUser();
  if (!u.user) throw redirect({ to: "/auth" });
  const { data: roles } = await supabase.from("user_roles").select("role").eq("user_id", u.user.id);
  if (!roles?.some((r) => ["super_admin", "admin", "moderator"].includes(r.role))) {
    throw redirect({ to: "/dashboard" });
  }
}

export const Route = createFileRoute("/_authenticated/admin/blogs")({
  beforeLoad: requireAdmin,
  component: AdminBlogs,
});

const blogSchema = z.object({
  title: z.string().trim().min(3).max(200),
  slug: z.string().trim().regex(/^[a-z0-9-]+$/i, "Only letters, numbers, hyphens").max(120),
  excerpt: z.string().trim().max(400).optional().or(z.literal("")),
  content: z.string().trim().max(20000),
  cover_image_url: z.string().trim().url().max(500).optional().or(z.literal("")),
  category: z.string().trim().max(60).optional().or(z.literal("")),
  status: z.enum(["draft", "published"]),
});

type FormState = z.infer<typeof blogSchema>;
const EMPTY: FormState = { title: "", slug: "", excerpt: "", content: "", cover_image_url: "", category: "", status: "draft" };

function AdminBlogs() {
  const qc = useQueryClient();
  const { data: blogs, isLoading } = useQuery({
    queryKey: ["admin-blogs"],
    queryFn: async () => {
      const { data, error } = await supabase.from("blogs").select("*").order("created_at", { ascending: false });
      if (error) throw error;
      return data ?? [];
    },
  });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>(EMPTY);
  const [saving, setSaving] = useState(false);

  function startNew() { setEditingId(null); setForm(EMPTY); }
  function startEdit(b: typeof blogs extends (infer T)[] | undefined ? T : never) {
    setEditingId(b.id);
    setForm({
      title: b.title, slug: b.slug, excerpt: b.excerpt ?? "", content: b.content ?? "",
      cover_image_url: b.cover_image_url ?? "", category: b.category ?? "", status: (b.status as "draft" | "published") ?? "draft",
    });
  }

  async function save() {
    const parsed = blogSchema.safeParse(form);
    if (!parsed.success) { toast.error(parsed.error.issues[0]?.message ?? "بيانات غير صحيحة"); return; }
    setSaving(true);
    const payload = {
      ...parsed.data,
      excerpt: parsed.data.excerpt || null,
      cover_image_url: parsed.data.cover_image_url || null,
      category: parsed.data.category || null,
      published_at: parsed.data.status === "published" ? new Date().toISOString() : null,
    };
    const { error } = editingId
      ? await supabase.from("blogs").update(payload).eq("id", editingId)
      : await supabase.from("blogs").insert(payload);
    setSaving(false);
    if (error) { toast.error(error.message); return; }
    toast.success("تم الحفظ");
    qc.invalidateQueries({ queryKey: ["admin-blogs"] });
    qc.invalidateQueries({ queryKey: ["public-blogs"] });
    startNew();
  }

  async function remove(id: string) {
    if (!confirm("حذف هذا المقال نهائيًا؟")) return;
    const { error } = await supabase.from("blogs").delete().eq("id", id);
    if (error) { toast.error(error.message); return; }
    qc.invalidateQueries({ queryKey: ["admin-blogs"] });
    toast.success("تم الحذف");
  }

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold">إدارة المدونة</h1>
        <p className="mt-1 text-muted-foreground">أضف، عدّل، أو احذف المقالات. ينعكس فورًا على الموقع العام.</p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
        <div className="rounded-2xl glass-card p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold">{editingId ? "تعديل مقال" : "مقال جديد"}</h2>
            {editingId && <Button size="sm" variant="ghost" onClick={startNew}><Plus className="ml-1 h-4 w-4" /> مقال جديد</Button>}
          </div>
          <div className="mt-4 grid gap-3">
            <div><Label>العنوان</Label><Input value={form.title} maxLength={200} onChange={(e) => setForm({ ...form, title: e.target.value })} /></div>
            <div><Label>Slug (الرابط)</Label><Input value={form.slug} maxLength={120} onChange={(e) => setForm({ ...form, slug: e.target.value })} placeholder="my-article-slug" /></div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div><Label>التصنيف</Label><Input value={form.category} maxLength={60} onChange={(e) => setForm({ ...form, category: e.target.value })} /></div>
              <div>
                <Label>الحالة</Label>
                <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as "draft" | "published" })}
                  className="mt-2 h-9 w-full rounded-md border border-input bg-background px-3 text-sm">
                  <option value="draft">مسودة</option>
                  <option value="published">منشور</option>
                </select>
              </div>
            </div>
            <div><Label>رابط صورة الغلاف</Label><Input type="url" maxLength={500} value={form.cover_image_url} onChange={(e) => setForm({ ...form, cover_image_url: e.target.value })} /></div>
            <div><Label>المقتطف</Label><Textarea rows={2} maxLength={400} value={form.excerpt} onChange={(e) => setForm({ ...form, excerpt: e.target.value })} /></div>
            <div><Label>المحتوى</Label><Textarea rows={10} maxLength={20000} value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} /></div>
            <Button onClick={save} disabled={saving} className="gradient-hero text-brand-foreground">
              <Save className="ml-1 h-4 w-4" /> {saving ? "جاري الحفظ…" : "حفظ المقال"}
            </Button>
          </div>
        </div>

        <div className="rounded-2xl glass-card p-6">
          <h2 className="text-lg font-bold">المقالات ({blogs?.length ?? 0})</h2>
          {isLoading ? <div className="mt-3 text-sm text-muted-foreground">جاري التحميل…</div> : (
            <ul className="mt-4 space-y-3">
              {blogs?.map((b) => (
                <li key={b.id} className="flex items-start justify-between gap-3 rounded-xl border border-border bg-background/40 p-3">
                  <button onClick={() => startEdit(b)} className="min-w-0 flex-1 text-right">
                    <div className="truncate font-semibold">{b.title}</div>
                    <div className="mt-1 flex items-center gap-2 text-[11px] text-muted-foreground">
                      {b.status === "published" ? <Eye className="h-3 w-3 text-emerald-500" /> : <EyeOff className="h-3 w-3" />}
                      <span>{b.status === "published" ? "منشور" : "مسودة"}</span>
                      {b.category && <span>· {b.category}</span>}
                    </div>
                  </button>
                  <Button size="icon" variant="ghost" onClick={() => remove(b.id)} aria-label="حذف"><Trash2 className="h-4 w-4 text-destructive" /></Button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}