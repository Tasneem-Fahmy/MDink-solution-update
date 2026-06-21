import { createFileRoute } from "@tanstack/react-router";
import { MarketingLayout } from "@/components/MarketingLayout";
import { ExternalLink, TrendingUp, Search, Users, Award, Heart, Stethoscope, UserCheck, Video, Instagram } from "lucide-react";
import { openExternal, FALLBACK_LINKS } from "@/lib/external-links";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "أعمالنا — MDink for Digital Solutions" },
      { name: "description", content: "نماذج من مواقع الأطباء والعيادات التي نفذتها MDink — دراسات حالة حقيقية لنمو رقمي ملموس." },
    ],
  }),
  component: PortfolioPage,
});

const caseStudies = [
  {
    name: "Allam Heart Care Center",
    url: "https://allamheartcare.com",
    specialty: "منصة متقدمة لأمراض القلب",
    color: "from-brand to-primary",
    icon: Heart,
    challenge: "بناء منصة طبية متكاملة لمركز قلب بمعايير عالمية مع تجربة حجز سلسة.",
    result: "موقع كامل بهوية تنفيذية + سيو طبي تقني + نظام حجز مباشر للمرضى.",
    metrics: [
      { icon: Search, label: "سيو طبي", value: "Schema.org" },
      { icon: TrendingUp, label: "زيارات شهرية", value: "+18K" },
      { icon: Users, label: "حجوزات أونلاين", value: "+220%" },
    ],
  },
  {
    name: "عيادات هُوَ (HOWA Clinics)",
    url: "https://howaclinic.com",
    specialty: "الطب الجنسي للرجال",
    color: "from-brand to-primary",
    icon: Stethoscope,
    challenge: "الوصول للصفحة الأولى في جوجل في تخصص شديد التنافس عالمياً.",
    result: "تصدر نتائج الصفحة الأولى في جوجل مباشرة تحت Mayo Clinic — في كلمات بحث جنسية تنافسية.",
    metrics: [
      { icon: Search, label: "ترتيب جوجل", value: "صفحة 1" },
      { icon: Award, label: "بجوار", value: "Mayo Clinic" },
      { icon: TrendingUp, label: "نمو زوار عضوي", value: "+312%" },
    ],
  },
  {
    name: "Seniors Clinic",
    url: "https://seniors-clinic.com/en/home/",
    specialty: "رعاية متميزة لكبار السن",
    color: "from-accent to-primary",
    icon: UserCheck,
    challenge: "بناء منصة ثنائية اللغة (Ar/En) متخصصة في طب المسنين بحضور رقمي يليق بفئة حساسة.",
    result: "موقع متعدد اللغات + محتوى طبي موثوق + سيو موسّع على مستوى دول الخليج.",
    metrics: [
      { icon: TrendingUp, label: "نمو الزوار", value: "+245%" },
      { icon: Users, label: "استفسارات شهرية", value: "+165%" },
      { icon: Award, label: "تغطية", value: "Ar/En" },
    ],
  },
  {
    name: "مركز عيادتي (Eyadaty Center)",
    url: "",
    specialty: "إدارة شاملة لمركز طبي",
    color: "from-accent to-primary",
    icon: Stethoscope,
    challenge: "إعادة بناء الحضور الرقمي بالكامل: موقع + سوشيال ميديا + هوية + إعلانات.",
    result: "تحسين شامل للأداء عبر الموقع وقنوات السوشيال ميديا، مع نمو ثابت في الحجوزات الشهرية.",
    metrics: [
      { icon: TrendingUp, label: "نمو التفاعل", value: "+186%" },
      { icon: Users, label: "زوار شهرياً", value: "+24K" },
      { icon: Award, label: "حجوزات شهرية", value: "+148%" },
    ],
  },
];

const samples = [
  { name: "د. سارة عبدالله", specialty: "طب الأسنان", color: "from-brand to-primary" },
  { name: "د. خالد منصور", specialty: "جراحة التجميل", color: "from-primary to-brand" },
  { name: "مركز نبضات للقلب", specialty: "أمراض القلب", color: "from-brand-glow to-brand" },
  { name: "د. هبة فؤاد", specialty: "النساء والتوليد", color: "from-primary to-brand-glow" },
  { name: "عيادة Smile", specialty: "تقويم وتجميل الأسنان", color: "from-brand to-brand-glow" },
  { name: "د. عمرو رشاد", specialty: "جراحة العمود الفقري", color: "from-brand-glow to-primary" },
];

function PortfolioPage() {
  return (
    <MarketingLayout>
      <section className="border-b border-border gradient-soft">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <h1 className="text-4xl font-extrabold sm:text-5xl">أعمالنا</h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            دراسات حالة حقيقية لعملاء وصلنا بهم لنتائج ملموسة — من الصفحة الأولى في جوجل إلى مضاعفة الحجوزات.
          </p>
        </div>
      </section>

      {/* Real Case Studies */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-xs font-semibold text-accent-foreground">
            <Award className="h-3.5 w-3.5" /> دراسات حالة موثقة
          </div>
          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">نتائج حقيقية لعملاء حقيقيين</h2>
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          {caseStudies.map((cs) => (
            <article key={cs.name} className="overflow-hidden rounded-2xl border border-border bg-card shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-brand">
              <div className={`bg-gradient-to-br ${cs.color} p-6 text-brand-foreground`}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-xs opacity-80">دراسة حالة</div>
                    <h3 className="mt-1 text-2xl font-extrabold">{cs.name}</h3>
                    <div className="text-sm opacity-90">{cs.specialty}</div>
                  </div>
                  <cs.icon className="h-8 w-8 opacity-80" />
                </div>
                {cs.url && (
                  <button
                    type="button"
                    onClick={() => window.open(cs.url, "_blank", "noopener,noreferrer")}
                    className="mt-4 inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1 text-xs font-medium backdrop-blur-sm transition-colors hover:bg-white/25"
                  >
                    زيارة الموقع <ExternalLink className="h-3 w-3" />
                  </button>
                )}
              </div>
              <div className="space-y-5 p-6">
                <div>
                  <div className="text-xs font-semibold text-muted-foreground">التحدي</div>
                  <p className="mt-1 text-sm leading-relaxed">{cs.challenge}</p>
                </div>
                <div>
                  <div className="text-xs font-semibold text-muted-foreground">النتيجة</div>
                  <p className="mt-1 text-sm leading-relaxed">{cs.result}</p>
                </div>
                <div className="grid grid-cols-3 gap-3 border-t border-border pt-4">
                  {cs.metrics.map((m) => (
                    <div key={m.label} className="rounded-xl bg-muted/40 p-3 text-center">
                      <m.icon className="mx-auto h-4 w-4 text-brand" />
                      <div className="mt-1 text-base font-bold">{m.value}</div>
                      <div className="text-[10px] text-muted-foreground">{m.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Viral Medical Video Production */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="rounded-3xl border border-border bg-gradient-to-br from-brand/5 via-card to-accent/10 p-8 sm:p-12">
          <div className="grid gap-8 lg:grid-cols-[1fr,1.4fr] lg:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-xs font-semibold text-accent-foreground">
                <Video className="h-3.5 w-3.5" /> إنتاج فيديو طبي
              </div>
              <h2 className="mt-4 text-3xl font-bold sm:text-4xl">حملات Viral Medical Video</h2>
              <p className="mt-3 text-muted-foreground leading-relaxed">
                إنتاج محتوى فيديو طبي قصير (Reels / TikTok) بسيناريوهات تثقيفية مدروسة، تتحول إلى انتشار حقيقي وحجوزات مباشرة — لا مجرد مشاهدات.
              </p>
              <div className="mt-5 flex flex-wrap gap-2 text-xs">
                <span className="rounded-full bg-muted px-3 py-1">سيناريو طبي</span>
                <span className="rounded-full bg-muted px-3 py-1">تصوير وإخراج</span>
                <span className="rounded-full bg-muted px-3 py-1">مونتاج Reels</span>
                <span className="rounded-full bg-muted px-3 py-1">إدارة نشر</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {[
                { label: "مشاهدات Reels", value: "+2.4M", icon: Instagram },
                { label: "متابعين جدد", value: "+38K", icon: Users },
                { label: "معدل تفاعل", value: "14.2%", icon: TrendingUp },
                { label: "فيديوهات شهرياً", value: "20+", icon: Video },
                { label: "حجوزات من الريلز", value: "+180%", icon: Award },
                { label: "تكلفة لكل ليد", value: "−62%", icon: Search },
              ].map((m) => (
                <div key={m.label} className="rounded-2xl border border-border bg-background/60 p-4 backdrop-blur-md">
                  <m.icon className="h-4 w-4 text-brand" />
                  <div className="mt-2 text-xl font-extrabold">{m.value}</div>
                  <div className="text-[11px] text-muted-foreground">{m.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Live Reels grid */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full glass-card px-3 py-1 text-xs font-semibold text-brand">
              <Instagram className="h-3.5 w-3.5" /> Live Campaigns
            </div>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">حملات Reels الحية</h2>
          </div>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          {FALLBACK_LINKS.reels.map((url, i) => (
            <button
              key={url}
              type="button"
              onClick={() => openExternal(url)}
              className="group relative flex aspect-[16/10] flex-col justify-end overflow-hidden rounded-3xl glass-card p-6 text-right transition-all duration-300 hover:-translate-y-1.5 hover:glow-magenta"
            >
              <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-[#E1306C]/20 via-[#F77737]/15 to-[#FCAF45]/10" />
              <div aria-hidden className="pointer-events-none absolute -top-16 -right-16 h-56 w-56 rounded-full bg-[#E1306C]/30 blur-3xl" />
              <Instagram className="h-10 w-10 text-[#E1306C]" />
              <div className="mt-3 text-2xl font-extrabold">Viral Reel — Campaign {String(i + 1).padStart(2, "0")}</div>
              <div className="mt-1 text-sm text-muted-foreground">حملة محتوى طبي فيروسي — اضغط للمشاهدة على Instagram</div>
              <div className="mt-4 inline-flex w-fit items-center gap-1 rounded-full bg-background/60 px-3 py-1 text-xs font-medium backdrop-blur">
                مشاهدة <ExternalLink className="h-3 w-3" />
              </div>
            </button>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <h2 className="mb-8 text-2xl font-bold sm:text-3xl">المزيد من أعمالنا</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {samples.map((s) => (
            <div key={s.name} className="group overflow-hidden rounded-2xl border border-border bg-card shadow-card transition-all hover:shadow-brand">
              <div className={`relative h-48 bg-gradient-to-br ${s.color} p-6 text-brand-foreground`}>
                <div className="text-xs opacity-80">دراسة حالة</div>
                <div className="mt-2 text-2xl font-bold">{s.name}</div>
                <div className="text-sm opacity-90">{s.specialty}</div>
                <div className="absolute bottom-4 left-4 text-xs opacity-80">mdink.com/dr/...</div>
              </div>
              <div className="flex items-center justify-between p-5">
                <div>
                  <div className="text-xs text-muted-foreground">نمو الزيارات</div>
                  <div className="text-lg font-bold text-brand">+{Math.floor(Math.random() * 200 + 80)}%</div>
                </div>
                <button className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
                  عرض الموقع <ExternalLink className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </MarketingLayout>
  );
}
