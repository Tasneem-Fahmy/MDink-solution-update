import { createFileRoute, redirect } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { z } from "zod";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Save } from "lucide-react";

async function requireAdmin() {
  const { data: u } = await supabase.auth.getUser();
  if (!u.user) throw redirect({ to: "/auth" });
  const { data: roles } = await supabase.from("user_roles").select("role").eq("user_id", u.user.id);
  if (!roles?.some((r) => ["super_admin", "admin", "moderator"].includes(r.role))) {
    throw redirect({ to: "/dashboard" });
  }
}

export const Route = createFileRoute("/_authenticated/admin/settings")({
  beforeLoad: requireAdmin,
  component: AdminSettings,
});

type Field = {
  key: string;
  label: string;
  help: string;
  type?: "text" | "url" | "tel" | "email" | "textarea";
  schema: z.ZodTypeAny;
};

const FIELDS: Field[] = [
  { key: "contact_phone",     label: "رقم الهاتف",        help: "يظهر في صفحة التواصل والفوتر", type: "tel",   schema: z.string().trim().min(5).max(40) },
  { key: "contact_email",     label: "البريد الإلكتروني", help: "للتواصل العام",                  type: "email", schema: z.string().trim().email().max(160) },
  { key: "whatsapp_number",   label: "رقم واتساب (دولي بدون +)", help: "مثال: 201020658409",       type: "text",  schema: z.string().trim().regex(/^\d{8,15}$/, "أرقام فقط، 8-15 رقم") },
  { key: "facebook_url",      label: "رابط فيسبوك",       help: "URL كامل",                       type: "url",   schema: z.string().trim().url().max(300) },
  { key: "instagram_url",     label: "رابط إنستجرام",     help: "URL كامل",                       type: "url",   schema: z.string().trim().url().max(300) },
  { key: "linkedin_url",      label: "رابط لينكدإن",      help: "URL كامل",                       type: "url",   schema: z.string().trim().url().max(300) },
  { key: "twitter_url",       label: "رابط X / تويتر",    help: "URL كامل",                       type: "url",   schema: z.string().trim().url().max(300) },
  { key: "tiktok_url",        label: "رابط تيك توك",       help: "URL كامل",                       type: "url",   schema: z.string().trim().url().max(300) },
  { key: "meta_title_suffix", label: "لاحقة عنوان الصفحة", help: "تظهر في تبويب المتصفح",        type: "text",  schema: z.string().trim().min(2).max(80) },
  { key: "footer_about_text", label: "نص الفوتر التعريفي", help: "حتى 500 حرف",                  type: "textarea", schema: z.string().trim().min(10).max(500) },
];

function sanitize(v: string) {
  // strip control chars + <script> style payloads — defense in depth on top of RLS
  return v.replace(/[\u0000-\u001F\u007F]/g, "").replace(/<\s*\/?\s*script[^>]*>/gi, "");
}

function AdminSettings() {
  const qc = useQueryClient();
  const { data, isLoading } = useQuery({
    queryKey: ["admin-site-config"],
    queryFn: async () => {
      const { data, error } = await supabase.from("site_config").select("key,value,description");
      if (error) throw error;
      return data;
    },
  });

  const [form, setForm] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState<string | null>(null);

  useEffect(() => {
    if (!data) return;
    const next: Record<string, string> = {};
    for (const r of data) next[r.key] = r.value ?? "";
    setForm(next);
  }, [data]);

  async function save(field: Field) {
    const raw = sanitize(form[field.key] ?? "");
    const parsed = field.schema.safeParse(raw);
    if (!parsed.success) {
      toast.error(`${field.label}: ${parsed.error.issues[0]?.message ?? "قيمة غير صحيحة"}`);
      return;
    }
    setSaving(field.key);
    const { error } = await supabase
      .from("site_config")
      .upsert({ key: field.key, value: String(parsed.data) }, { onConflict: "key" });
    setSaving(null);
    if (error) {
      toast.error("تعذّر الحفظ: " + error.message);
      return;
    }
    toast.success(`${field.label} تم تحديثه`);
    qc.invalidateQueries({ queryKey: ["site_config"] });
    qc.invalidateQueries({ queryKey: ["admin-site-config"] });
  }

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold">إعدادات الموقع</h1>
        <p className="mt-1 text-muted-foreground">يتم تحديث المحتوى مباشرة على كل صفحات الموقع بعد الحفظ.</p>
      </header>

      {isLoading ? (
        <div className="text-muted-foreground">جاري التحميل…</div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {FIELDS.map((f) => (
            <div key={f.key} className="rounded-2xl border border-white/10 bg-[hsl(222_47%_8%/0.6)] p-5 backdrop-blur-xl shadow-card">
              <Label htmlFor={f.key} className="text-sm font-semibold">{f.label}</Label>
              <p className="mt-1 text-xs text-muted-foreground">{f.help}</p>
              {f.type === "textarea" ? (
                <Textarea
                  id={f.key}
                  rows={4}
                  maxLength={500}
                  className="mt-3"
                  value={form[f.key] ?? ""}
                  onChange={(e) => setForm((s) => ({ ...s, [f.key]: e.target.value }))}
                />
              ) : (
                <Input
                  id={f.key}
                  type={f.type ?? "text"}
                  maxLength={300}
                  className="mt-3"
                  value={form[f.key] ?? ""}
                  onChange={(e) => setForm((s) => ({ ...s, [f.key]: e.target.value }))}
                />
              )}
              <Button
                size="sm"
                onClick={() => save(f)}
                disabled={saving === f.key}
                className="mt-4 gradient-hero text-brand-foreground"
              >
                <Save className="ml-1 h-4 w-4" /> {saving === f.key ? "جاري الحفظ…" : "حفظ"}
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}