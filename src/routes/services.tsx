import { createFileRoute } from "@tanstack/react-router";
import { MarketingLayout } from "@/components/MarketingLayout";
import { Globe, TrendingUp, Megaphone, Sparkles, ShieldCheck, Camera, Users2, LayoutDashboard, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "خدماتنا — MDink for Digital Solutions" },
      { name: "description", content: "تصميم مواقع طبية، سيو طبي، إعلانات PPC، إدارة سوشيال ميديا، هوية بصرية، تصوير عيادات، وأنظمة CRM لكل طبيب وعيادة." },
    ],
  }),
  component: ServicesPage,
});

const services = [
  { icon: Globe, title: "تصميم وتطوير المواقع", points: ["موقع احترافي مخصص لكل تخصص", "متجاوب كامل مع الموبايل", "بنية SEO من اليوم الأول", "تكامل مع واتساب وحجز فوري"] },
  { icon: TrendingUp, title: "السيو الطبي (Medical SEO)", points: ["بحث كلمات مفتاحية للتخصصات", "Schema.org طبي متقدم", "صفحات مدوّنة وتخصصات", "تحسين Core Web Vitals"] },
  { icon: Megaphone, title: "إعلانات PPC", points: ["حملات Meta Ads", "حملات Google Ads", "Retargeting ذكي", "تقارير أداء أسبوعية"] },
  { icon: Sparkles, title: "إدارة السوشيال ميديا", points: ["تقويم محتوى شهري", "تصميم بوستات وكاروسيل", "إدارة الردود والرسائل", "إنستاجرام، تيك توك، فيسبوك"] },
  { icon: ShieldCheck, title: "الهوية البصرية", points: ["لوجو احترافي", "نظام ألوان وخطوط", "قوالب بوستات", "Brand guidelines كامل"] },
  { icon: Camera, title: "تصوير العيادات", points: ["جلسات تصوير احترافية", "فيديوهات Reels قصيرة", "Before / After للتخصصات التجميلية", "مونتاج جاهز للنشر"] },
  { icon: Users2, title: "إدارة العملاء (CRM)", points: ["تتبع الـ Leads", "متابعة المواعيد", "رسائل تذكير تلقائية", "تقارير شهرية"] },
  { icon: LayoutDashboard, title: "لوحة تحكم خاصة بك", points: ["تعديل المحتوى بنفسك", "إدارة الخدمات والصور", "موافقة على تقويم المحتوى", "تقارير زيارات الموقع"] },
];

function ServicesPage() {
  return (
    <MarketingLayout>
      <section className="border-b border-border gradient-soft">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <h1 className="text-4xl font-extrabold sm:text-5xl">خدماتنا</h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            خدمات متكاملة تغطي كل ما يحتاجه الطبيب أو العيادة لبناء حضور رقمي قوي يولّد عملاء حقيقيين.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-6 md:grid-cols-2">
          {services.map((s) => (
            <div key={s.title} className="rounded-2xl border border-border bg-card p-8 shadow-card transition-all hover:border-brand/40 hover:shadow-brand">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl gradient-hero text-brand-foreground">
                <s.icon className="h-7 w-7" />
              </div>
              <h2 className="mt-5 text-2xl font-bold">{s.title}</h2>
              <ul className="mt-4 space-y-2">
                {s.points.map((p) => (
                  <li key={p} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand" /> {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </MarketingLayout>
  );
}
