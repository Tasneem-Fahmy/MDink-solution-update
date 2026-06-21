import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { z } from "zod";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

export const Route = createFileRoute("/_authenticated/dashboard/profile")({
  component: ProfileEditPage,
});

const schema = z.object({
  full_name: z.string().trim().min(2).max(120),
  username: z.string().trim().min(3).max(40).regex(/^[a-z0-9_-]+$/i, "أحرف لاتينية وأرقام فقط"),
  specialty: z.string().trim().max(100).optional().or(z.literal("")),
  bio: z.string().trim().max(2000).optional().or(z.literal("")),
  qualifications: z.string().trim().max(1000).optional().or(z.literal("")),
  experience_years: z.coerce.number().int().min(0).max(80).optional(),
  whatsapp: z.string().trim().max(40).optional().or(z.literal("")),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  avatar_url: z.string().trim().url().optional().or(z.literal("")),
  cover_url: z.string().trim().url().optional().or(z.literal("")),
});

function ProfileEditPage() {
  const qc = useQueryClient();
  const [saving, setSaving] = useState(false);
  const [published, setPublished] = useState(false);

  const { data: profile, isLoading } = useQuery({
    queryKey: ["my-profile-edit"],
    queryFn: async () => {
      const { data: u } = await supabase.auth.getUser();
      if (!u.user) return null;
      const { data } = await supabase.from("profiles").select("*").eq("id", u.user.id).maybeSingle();
      return data;
    },
  });

  useEffect(() => { if (profile) setPublished(profile.is_published); }, [profile]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const raw = Object.fromEntries(new FormData(e.currentTarget).entries());
    const parsed = schema.safeParse(raw);
    if (!parsed.success) { toast.error(parsed.error.issues[0].message); return; }
    setSaving(true);
    const { data: u } = await supabase.auth.getUser();
    if (!u.user) return;
    const { error } = await supabase.from("profiles").update({
      full_name: parsed.data.full_name,
      username: parsed.data.username,
      specialty: parsed.data.specialty || null,
      bio: parsed.data.bio || null,
      qualifications: parsed.data.qualifications || null,
      experience_years: parsed.data.experience_years ?? null,
      whatsapp: parsed.data.whatsapp || null,
      phone: parsed.data.phone || null,
      avatar_url: parsed.data.avatar_url || null,
      cover_url: parsed.data.cover_url || null,
      is_published: published,
    }).eq("id", u.user.id);
    setSaving(false);
    if (error) { toast.error(error.message); return; }
    toast.success("تم حفظ البيانات");
    qc.invalidateQueries({ queryKey: ["my-profile"] });
    qc.invalidateQueries({ queryKey: ["my-profile-edit"] });
  }

  if (isLoading) return <div className="text-muted-foreground">جاري التحميل...</div>;

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold">بيانات الموقع</h1>
        <p className="mt-1 text-muted-foreground">عدّل بياناتك التي تظهر في صفحتك العامة.</p>
      </div>

      <form onSubmit={onSubmit} className="space-y-5 rounded-2xl border border-border bg-card p-6 shadow-card">
        <div className="flex items-center justify-between rounded-xl border border-brand/30 bg-brand/5 p-4">
          <div>
            <div className="font-semibold">نشر الصفحة العامة</div>
            <div className="text-xs text-muted-foreground">عند التفعيل، يظهر موقعك للزوار على الرابط /dr/username</div>
          </div>
          <Switch checked={published} onCheckedChange={setPublished} />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="الاسم الكامل *" name="full_name" defaultValue={profile?.full_name ?? ""} required />
          <Field label="الرابط الفريد (username) *" name="username" defaultValue={profile?.username ?? ""} required dir="ltr" />
          <Field label="التخصص" name="specialty" defaultValue={profile?.specialty ?? ""} />
          <Field label="سنوات الخبرة" name="experience_years" type="number" defaultValue={profile?.experience_years?.toString() ?? ""} />
          <Field label="رقم الواتساب (مع كود الدولة)" name="whatsapp" defaultValue={profile?.whatsapp ?? ""} dir="ltr" placeholder="201xxxxxxxxx" />
          <Field label="رقم الهاتف" name="phone" defaultValue={profile?.phone ?? ""} dir="ltr" />
          <Field label="رابط الصورة الشخصية" name="avatar_url" defaultValue={profile?.avatar_url ?? ""} dir="ltr" />
          <Field label="رابط صورة الغلاف" name="cover_url" defaultValue={profile?.cover_url ?? ""} dir="ltr" />
        </div>

        <div>
          <Label htmlFor="bio">نبذة عنك</Label>
          <Textarea id="bio" name="bio" rows={5} maxLength={2000} defaultValue={profile?.bio ?? ""} className="mt-1.5" />
        </div>
        <div>
          <Label htmlFor="qualifications">المؤهلات</Label>
          <Textarea id="qualifications" name="qualifications" rows={4} maxLength={1000} defaultValue={profile?.qualifications ?? ""} className="mt-1.5" />
        </div>

        <Button type="submit" disabled={saving} className="gradient-hero text-brand-foreground shadow-brand">
          {saving ? "جاري الحفظ..." : "حفظ التغييرات"}
        </Button>
      </form>
    </div>
  );
}

function Field({ label, name, defaultValue, type = "text", required, dir, placeholder }: { label: string; name: string; defaultValue?: string; type?: string; required?: boolean; dir?: string; placeholder?: string }) {
  return (
    <div>
      <Label htmlFor={name}>{label}</Label>
      <Input id={name} name={name} type={type} defaultValue={defaultValue} required={required} dir={dir} placeholder={placeholder} className="mt-1.5" />
    </div>
  );
}
