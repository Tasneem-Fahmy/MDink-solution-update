import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable/index";
import { Mail, Lock, User as UserIcon } from "lucide-react";
import logoAsset from "@/assets/mdink-logo.png.asset.json";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

export const Route = createFileRoute("/auth")({
  head: () => ({ meta: [{ title: "دخول / تسجيل — MDink Solutions" }, { name: "robots", content: "noindex" }] }),
  component: AuthPage,
});

const signInSchema = z.object({
  email: z.string().trim().email("بريد غير صحيح").max(160),
  password: z.string().min(6, "كلمة المرور قصيرة").max(72),
});
const signUpSchema = signInSchema.extend({
  fullName: z.string().trim().min(2, "الاسم قصير").max(80),
});

function AuthPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) navigate({ to: "/dashboard" });
    });
  }, [navigate]);

  async function handleEmail(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const raw = Object.fromEntries(form.entries());
    setLoading(true);
    try {
      if (mode === "signup") {
        const parsed = signUpSchema.safeParse(raw);
        if (!parsed.success) { toast.error(parsed.error.issues[0].message); return; }
        const { error } = await supabase.auth.signUp({
          email: parsed.data.email,
          password: parsed.data.password,
          options: {
            data: { full_name: parsed.data.fullName },
            emailRedirectTo: typeof window !== "undefined" ? window.location.origin : undefined,
          },
        });
        if (error) { toast.error(error.message); return; }
        toast.success("تم إنشاء الحساب! تحقق من بريدك لتأكيد التسجيل.");
        navigate({ to: "/dashboard" });
      } else {
        const parsed = signInSchema.safeParse(raw);
        if (!parsed.success) { toast.error(parsed.error.issues[0].message); return; }
        const { error } = await supabase.auth.signInWithPassword(parsed.data);
        if (error) { toast.error(error.message); return; }
        toast.success("مرحبًا بك!");
        navigate({ to: "/dashboard" });
      }
    } finally { setLoading(false); }
  }

  async function handleGoogle() {
    setLoading(true);
    const result = await lovable.auth.signInWithOAuth("google", {
      redirect_uri: typeof window !== "undefined" ? window.location.origin : "",
    });
    if (result.error) { toast.error("تعذّر تسجيل الدخول بجوجل"); setLoading(false); return; }
    if (result.redirected) return;
    navigate({ to: "/dashboard" });
  }

  return (
    <div className="flex min-h-screen items-center justify-center gradient-soft px-4 py-12">
      <div className="w-full max-w-md">
        <Link to="/" className="mb-6 flex items-center justify-center gap-2">
          <img src={logoAsset.url} alt="MDink Solutions" className="h-11 w-11 rounded-xl object-contain" />
          <span className="text-xl font-bold">MDink Solutions</span>
        </Link>

        <div className="rounded-2xl border border-border bg-card p-8 shadow-brand">
          <div className="mb-6 flex rounded-xl bg-muted p-1">
            <button onClick={() => setMode("signin")} className={`flex-1 rounded-lg py-2 text-sm font-medium transition-all ${mode === "signin" ? "bg-card shadow-sm" : "text-muted-foreground"}`}>دخول</button>
            <button onClick={() => setMode("signup")} className={`flex-1 rounded-lg py-2 text-sm font-medium transition-all ${mode === "signup" ? "bg-card shadow-sm" : "text-muted-foreground"}`}>تسجيل جديد</button>
          </div>

          <h1 className="text-2xl font-bold">{mode === "signin" ? "أهلًا من جديد" : "أنشئ حسابك"}</h1>
          <p className="mt-1 text-sm text-muted-foreground">{mode === "signin" ? "ادخل إلى لوحة تحكم موقعك." : "احصل على موقعك الطبي خلال دقائق."}</p>

          <form onSubmit={handleEmail} className="mt-6 space-y-4">
            {mode === "signup" && (
              <div>
                <Label htmlFor="fullName">الاسم الكامل</Label>
                <div className="relative mt-1.5">
                  <UserIcon className="absolute right-3 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input id="fullName" name="fullName" required maxLength={80} className="pr-9" placeholder="د. أحمد محمد" />
                </div>
              </div>
            )}
            <div>
              <Label htmlFor="email">البريد الإلكتروني</Label>
              <div className="relative mt-1.5">
                <Mail className="absolute right-3 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input id="email" name="email" type="email" required maxLength={160} className="pr-9" placeholder="you@example.com" />
              </div>
            </div>
            <div>
              <Label htmlFor="password">كلمة المرور</Label>
              <div className="relative mt-1.5">
                <Lock className="absolute right-3 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input id="password" name="password" type="password" required minLength={6} maxLength={72} className="pr-9" />
              </div>
            </div>
            <Button type="submit" disabled={loading} className="w-full gradient-hero text-brand-foreground shadow-brand">
              {loading ? "..." : mode === "signin" ? "تسجيل الدخول" : "إنشاء الحساب"}
            </Button>
          </form>

          <div className="my-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-border" />
            <span className="text-xs text-muted-foreground">أو</span>
            <div className="h-px flex-1 bg-border" />
          </div>

          <Button onClick={handleGoogle} disabled={loading} variant="outline" className="w-full">
            <svg className="ml-2 h-4 w-4" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
            متابعة بحساب جوجل
          </Button>
        </div>

        <p className="mt-6 text-center text-xs text-muted-foreground">
          بإنشائك الحساب، أنت توافق على <Link to="/about" className="text-brand hover:underline">شروط الاستخدام</Link> الخاصة بـ MDink.
        </p>
      </div>
      <FloatingWhatsApp />
    </div>
  );
}
