import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { MarketingLayout } from "@/components/MarketingLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, Phone, MessageCircle, Facebook } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useSiteConfig, whatsappUrlFrom } from "@/lib/use-site-config";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "تواصل معنا — MDink for Digital Solutions" },
      { name: "description", content: "تواصل مع فريق MDink عبر واتساب، البريد الإلكتروني، أو نموذج التواصل لاستشارة مجانية." },
      { property: "og:title", content: "تواصل معنا — MDink Solutions" },
      { property: "og:description", content: "احجز استشارة مجانية مع فريق MDink: مواقع طبية، سوشيال ميديا، سيو، وحملات إعلانية." },
      { property: "og:url", content: "/contact" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

const schema = z.object({
  name: z.string().trim().min(2, "الاسم قصير جدًا").max(80),
  email: z.string().trim().email("البريد غير صحيح").max(160),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  specialty: z.string().trim().max(100).optional().or(z.literal("")),
  message: z.string().trim().min(10, "اكتب رسالة أوضح").max(2000),
});

function ContactPage() {
  const [loading, setLoading] = useState(false);
  const cfg = useSiteConfig();

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const raw = Object.fromEntries(form.entries());
    const parsed = schema.safeParse(raw);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "بيانات غير صحيحة");
      return;
    }
    setLoading(true);
    const { error } = await supabase.from("leads").insert({
      name: parsed.data.name,
      email: parsed.data.email,
      phone: parsed.data.phone || null,
      specialty: parsed.data.specialty || null,
      message: parsed.data.message,
      user_agent: typeof navigator !== "undefined" ? navigator.userAgent.slice(0, 500) : null,
    });
    setLoading(false);
    if (error) {
      toast.error("تعذّر إرسال الرسالة، حاول مجددًا");
      return;
    }
    toast.success("تم استلام طلبك! سنتواصل معك خلال 24 ساعة.");
    (e.target as HTMLFormElement).reset();
  }

  return (
    <MarketingLayout>
      <header className="border-b border-border gradient-soft">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <h1 className="text-4xl font-extrabold sm:text-5xl">تواصل معنا</h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">جاهزون نسمع منك ونساعدك تختار الحل المناسب لعيادتك أو مركزك الطبي.</p>
        </div>
      </header>

      <main className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-5">
        <div className="lg:col-span-2 space-y-4">
          <GlassChannel
            onClick={() => window.open(whatsappUrlFrom(cfg.whatsapp_number), "_blank", "noopener,noreferrer")}
            icon={MessageCircle}
            title="واتساب مباشر"
            subtitle={cfg.contact_phone}
            tint="rgba(37,211,102,0.55)"
            iconClass="bg-[#25D366]/15 text-[#25D366]"
          />
          <GlassChannel
            onClick={() => window.open(cfg.facebook_url, "_blank", "noopener,noreferrer")}
            icon={Facebook}
            title="فيسبوك"
            subtitle="MDink for Digital Solutions"
            tint="rgba(24,119,242,0.5)"
            iconClass="bg-[#1877F2]/15 text-[#1877F2]"
          />
          <GlassChannel
            onClick={() => window.open(`mailto:${cfg.contact_email}`, "_self")}
            icon={Mail}
            title="البريد الإلكتروني"
            subtitle={cfg.contact_email}
            tint="color-mix(in oklab, var(--brand) 55%, transparent)"
            iconClass="bg-brand/15 text-brand"
          />
          <GlassChannel
            onClick={() => window.open(`tel:${cfg.contact_phone.replace(/\s/g, "")}`, "_self")}
            icon={Phone}
            title="اتصال مباشر"
            subtitle={cfg.contact_phone}
            tint="color-mix(in oklab, var(--primary) 55%, transparent)"
            iconClass="bg-primary/15 text-primary"
          />
        </div>

        <form onSubmit={onSubmit} className="lg:col-span-3 space-y-5 rounded-2xl border border-border bg-card p-8 shadow-card">
          <h2 className="text-2xl font-bold">احجز استشارة مجانية</h2>
          <p className="text-sm text-muted-foreground">أخبرنا قليلًا عن عيادتك وسنرد عليك خلال 24 ساعة.</p>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="name">الاسم الكامل *</Label>
              <Input id="name" name="name" required maxLength={80} className="mt-1.5" />
            </div>
            <div>
              <Label htmlFor="email">البريد الإلكتروني *</Label>
              <Input id="email" name="email" type="email" required maxLength={160} className="mt-1.5" />
            </div>
            <div>
              <Label htmlFor="phone">رقم الهاتف</Label>
              <Input id="phone" name="phone" maxLength={40} className="mt-1.5" />
            </div>
            <div>
              <Label htmlFor="specialty">التخصص الطبي</Label>
              <Input id="specialty" name="specialty" maxLength={100} className="mt-1.5" placeholder="مثلاً: طب أسنان" />
            </div>
          </div>
          <div>
            <Label htmlFor="message">رسالتك *</Label>
            <Textarea id="message" name="message" required maxLength={2000} rows={5} className="mt-1.5" placeholder="ما الخدمة التي تحتاجها؟" />
          </div>
          <Button type="submit" size="lg" disabled={loading} className="w-full gradient-hero text-brand-foreground shadow-brand">
            {loading ? "جاري الإرسال..." : "إرسال الطلب"}
          </Button>
        </form>
      </main>
    </MarketingLayout>
  );
}

function GlassChannel({
  onClick,
  icon: Icon,
  title,
  subtitle,
  tint,
  iconClass,
}: {
  onClick: () => void;
  icon: typeof Mail;
  title: string;
  subtitle: string;
  tint: string;
  iconClass: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group relative flex w-full items-start gap-4 overflow-hidden rounded-2xl border border-white/10 bg-[hsl(222_47%_8%/0.7)] p-5 text-right backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.015] hover:border-white/20"
      style={{ ["--tint" as never]: tint }}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: "radial-gradient(120% 80% at 50% 0%, var(--tint), transparent 60%)" }}
      />
      <div className={`relative flex h-11 w-11 items-center justify-center rounded-xl ${iconClass}`}>
        <Icon className="h-5 w-5" />
      </div>
      <div className="relative">
        <div className="font-semibold text-foreground">{title}</div>
        <div className="text-sm text-muted-foreground">{subtitle}</div>
      </div>
    </button>
  );
}
