import { createFileRoute, Link } from "@tanstack/react-router";
import { MarketingLayout } from "@/components/MarketingLayout";
import { Button } from "@/components/ui/button";
import {
  Stethoscope,
  Globe,
  TrendingUp,
  Megaphone,
  ShieldCheck,
  Sparkles,
  ArrowLeft,
  CheckCircle2,
  Users,
  LayoutDashboard,
  CalendarCheck,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MDink — موقعك الطبي الاحترافي + تسويق متكامل" },
      { name: "description", content: "MDink تمنح كل طبيب موقعًا احترافيًا مملوكًا له بالكامل، مع إدارة شاملة للسوشيال ميديا وحملات السيو والإعلانات الطبية." },
    ],
  }),
  component: HomePage,
});

const services = [
  { icon: Globe, title: "تصميم مواقع طبية", desc: "موقع احترافي خاص بكل طبيب مهيأ للسيو والموبايل." },
  { icon: TrendingUp, title: "سيو طبي متقدم", desc: "Schema.org + صفحات تخصصات تجذب بحث المرضى من جوجل." },
  { icon: Megaphone, title: "إعلانات PPC", desc: "حملات Meta و Google Ads بأعلى عائد استثمار." },
  { icon: Sparkles, title: "إدارة سوشيال ميديا", desc: "تقويم محتوى شهري كامل + تصميم + جدولة + متابعة." },
  { icon: ShieldCheck, title: "هوية بصرية", desc: "لوجو + هوية كاملة تناسب تخصص الطبيب." },
  { icon: LayoutDashboard, title: "لوحة تحكم خاصة بك", desc: "تحكم كامل بالموقع، الخدمات، الصور، والمحتوى." },
];

const stats = [
  { value: "+50", label: "طبيب وعيادة" },
  { value: "+120", label: "حملة إعلانية" },
  { value: "+10", label: "تخصصات طبية" },
  { value: "98%", label: "رضا العملاء" },
];

const advantages = [
  "موقع مملوك للطبيب — ليس مجرد خدمة تسويقية مؤقتة",
  "لوحة تحكم سهلة تحرر محتواك بنفسك بدون مبرمج",
  "تقارير أداء مباشرة من اللوحة بدل انتظار الوكالة",
  "تصميم بصري مخصص لكل تخصص — لا قوالب عامة",
  "ربط مباشر بواتساب وحجز فوري لتحويل الزائر لعميل",
];

function HomePage() {
  return (
    <MarketingLayout>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 gradient-soft" />
        <div className="absolute -top-32 right-0 -z-10 h-96 w-96 rounded-full bg-brand/20 blur-3xl" />
        <div className="absolute -bottom-32 left-0 -z-10 h-96 w-96 rounded-full bg-primary/15 blur-3xl" />
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand/5 px-4 py-1.5 text-xs font-medium text-brand">
                <Sparkles className="h-3.5 w-3.5" />
                فريق كله دكاترة بخبرة في الديجيتال ماركتنج
              </div>
              <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                السوشيال ميديا مكان مستأجر..
                <span className="block bg-gradient-to-l from-brand to-primary bg-clip-text text-transparent">
                  لكن موقعك هو عيادتك الافتراضية المملوكة لك بالكامل
                </span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
                MDink Solutions — وكالة بفريق كله دكاترة بخبرة في الديجيتال ماركتنج. نبني لك موقعك الطبي المملوك لك، ندير سوشيال ميديا، نطلق حملات إعلانية، وندربك مجاناً على كتابة المحتوى الطبي لتسيطر على نتائج جوجل.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild size="lg" className="gradient-hero text-brand-foreground shadow-brand">
                  <Link to="/contact">ابدأ موقعك الآن <ArrowLeft className="mr-2 h-4 w-4" /></Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link to="/services">شاهد خدماتنا</Link>
                </Button>
              </div>
              <div className="mt-8 flex items-center gap-6 text-xs text-muted-foreground">
                <div className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-brand" /> تسليم في 25 يوم</div>
                <div className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-brand" /> دعم متواصل</div>
                <div className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-brand" /> ضمان الجودة</div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 -z-10 rounded-3xl gradient-hero opacity-20 blur-2xl" />
              <div className="rounded-3xl border border-border bg-card p-6 shadow-brand">
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl gradient-hero text-brand-foreground">
                      <Stethoscope className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold">د. أحمد محمد</div>
                      <div className="text-xs text-muted-foreground">استشاري جراحة التجميل</div>
                    </div>
                  </div>
                  <span className="rounded-full bg-brand/10 px-2.5 py-1 text-[10px] font-medium text-brand">منشور</span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { icon: Users, label: "زوار الموقع", value: "12,438" },
                    { icon: CalendarCheck, label: "حجوزات الشهر", value: "287" },
                    { icon: TrendingUp, label: "نمو التفاعل", value: "+42%" },
                    { icon: Megaphone, label: "حملات نشطة", value: "3" },
                  ].map((s) => (
                    <div key={s.label} className="rounded-xl border border-border bg-background p-4">
                      <s.icon className="h-4 w-4 text-brand" />
                      <div className="mt-2 text-xl font-bold">{s.value}</div>
                      <div className="text-xs text-muted-foreground">{s.label}</div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 rounded-xl border border-dashed border-brand/40 bg-brand/5 p-4 text-xs">
                  <div className="font-medium text-brand">معاينة موقع الطبيب</div>
                  <div className="mt-1 text-muted-foreground">mdink.com/dr/ahmed-mohamed</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-border bg-card">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-10 sm:px-6 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-3xl font-extrabold text-brand sm:text-4xl">{s.value}</div>
              <div className="mt-1 text-sm text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">خدمات MDink الكاملة</h2>
          <p className="mt-3 text-muted-foreground">كل ما يحتاجه طبيبك للوصول للريادة الرقمية في مكان واحد.</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div key={s.title} className="group rounded-2xl border border-border bg-card p-6 shadow-card transition-all hover:border-brand/40 hover:shadow-brand">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand transition-colors group-hover:gradient-hero group-hover:text-brand-foreground">
                <s.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Advantage */}
      <section className="border-y border-border bg-card">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-20 sm:px-6 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold sm:text-4xl">لماذا MDink بالتحديد؟</h2>
            <p className="mt-3 text-muted-foreground">
              في سوق مزدحم بالوكالات، نقدّم تركيبة فريدة لا يقدّمها أي منافس: منتج مملوك للطبيب + خدمة تسويقية متكاملة.
            </p>
            <ul className="mt-6 space-y-3">
              {advantages.map((a) => (
                <li key={a} className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand">
                    <CheckCircle2 className="h-4 w-4" />
                  </div>
                  <span className="text-sm">{a}</span>
                </li>
              ))}
            </ul>
            <Button asChild size="lg" className="mt-8 gradient-hero text-brand-foreground shadow-brand">
              <Link to="/contact">تحدّث معنا الآن</Link>
            </Button>
          </div>
          <div className="relative overflow-hidden rounded-3xl border border-border bg-background p-8 shadow-card transition-all duration-300 hover:-translate-y-1.5">
            <div aria-hidden className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-brand/20 blur-3xl" />
            <div className="text-sm font-semibold text-brand">منظومة متكاملة</div>
            <div className="mt-2 text-2xl font-extrabold leading-tight">منصة طبية مملوكة لك بالكامل</div>
            <div className="mt-1 text-sm text-muted-foreground">موقع، لوحات تحكم، وتقويم محتوى — جاهزة للإطلاق.</div>
            <div className="my-6 h-px bg-border" />
            <ul className="space-y-2 text-sm">
              <li className="flex gap-2"><CheckCircle2 className="h-4 w-4 text-brand" /> موقع شركة MDink الرئيسي</li>
              <li className="flex gap-2"><CheckCircle2 className="h-4 w-4 text-brand" /> موقع شخصي لكل طبيب</li>
              <li className="flex gap-2"><CheckCircle2 className="h-4 w-4 text-brand" /> لوحة تحكم الطبيب</li>
              <li className="flex gap-2"><CheckCircle2 className="h-4 w-4 text-brand" /> لوحة أدمن مركزية</li>
              <li className="flex gap-2"><CheckCircle2 className="h-4 w-4 text-brand" /> تقويم محتوى السوشيال ميديا</li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="overflow-hidden rounded-3xl gradient-hero p-10 text-center text-brand-foreground shadow-brand sm:p-16">
          <h2 className="text-3xl font-bold sm:text-4xl">جاهز تبني موقعك الطبي الاحترافي؟</h2>
          <p className="mx-auto mt-3 max-w-2xl opacity-90">احجز استشارة مجانية الآن وابدأ رحلتك للريادة الرقمية في تخصصك.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg" variant="secondary"><Link to="/contact">احجز استشارة مجانية</Link></Button>
            <Button asChild size="lg" variant="outline" className="border-white/40 bg-transparent text-brand-foreground hover:bg-white/10">
              <Link to="/services">اعرف أكثر</Link>
            </Button>
          </div>
        </div>
      </section>
    </MarketingLayout>
  );
}
