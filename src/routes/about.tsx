import { createFileRoute } from "@tanstack/react-router";
import { MarketingLayout } from "@/components/MarketingLayout";
import { Target, Heart, Sparkles } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "من نحن — MDink for Digital Solutions" },
      { name: "description", content: "MDink شركة حلول رقمية متخصصة في القطاع الطبي — نجمع بين تطوير المواقع وإدارة التسويق في منتج واحد متكامل." },
      { property: "og:title", content: "من نحن — MDink Solutions" },
      { property: "og:description", content: "فريق كله دكاترة بخبرة ديجيتال ماركتنج — رؤيتنا ورسالتنا وقيمنا في خدمة الأطباء." },
      { property: "og:url", content: "/about" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <MarketingLayout>
      <header className="border-b border-border gradient-soft">
        <div className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6">
          <h1 className="text-4xl font-extrabold sm:text-5xl">من نحن</h1>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            MDink for Digital Solutions شركة حلول رقمية متخصصة بالكامل في خدمة القطاع الطبي.
            نقدّم لكل طبيب أو عيادة أو مركز طبي موقعًا احترافيًا مملوكًا له بالكامل، مع لوحة تحكم سهلة وإدارة شاملة لحضوره الرقمي على السوشيال ميديا وحملات التسويق.
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { icon: Target, title: "رؤيتنا", text: "أن نكون المنصة الرقمية الأولى لأطباء مصر والشرق الأوسط — كل طبيب يملك حضوره الرقمي بشكل احترافي ومستقل.", tint: "rgba(34,211,238,0.45)" },
            { icon: Heart, title: "رسالتنا", text: "تحرير الطبيب من تعقيد التكنولوجيا، وتزويده بأدوات بسيطة تحوّل خبرته الطبية إلى نمو حقيقي في عيادته.", tint: "rgba(244,114,182,0.4)" },
            { icon: Sparkles, title: "قيمنا", text: "الجودة، الشفافية، الالتزام بأخلاقيات المهنة، والابتكار المستمر في كل ما نقدمه لعملائنا.", tint: "rgba(132,204,22,0.4)" },
          ].map((c) => (
            <article
              key={c.title}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[hsl(222_47%_8%/0.7)] p-8 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-white/20"
              style={{ ["--tint" as never]: c.tint }}
            >
              <span aria-hidden className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ background: "radial-gradient(120% 80% at 50% 0%, var(--tint), transparent 60%)" }} />
              <div className="relative flex h-12 w-12 items-center justify-center rounded-xl gradient-hero text-brand-foreground shadow-brand">
                <c.icon className="h-6 w-6" />
              </div>
              <h2 className="relative mt-4 text-xl font-bold">{c.title}</h2>
              <p className="relative mt-3 text-sm leading-relaxed text-muted-foreground">{c.text}</p>
            </article>
          ))}
        </div>
      </main>
    </MarketingLayout>
  );
}
