import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { MarketingLayout } from "@/components/MarketingLayout";
import { CalendarDays, ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "المدونة — MDink for Digital Solutions" },
      { name: "description", content: "مقالات متخصصة في التسويق الطبي، السيو، إدارة السوشيال ميديا، وحملات الإعلانات للأطباء والعيادات." },
      { property: "og:title", content: "المدونة — MDink Solutions" },
      { property: "og:description", content: "رؤى وأدلة عملية في التسويق الطبي من فريق MDink." },
      { property: "og:url", content: "/blog" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/blog" }],
  }),
  component: BlogPage,
});

function BlogPage() {
  const { data: posts, isLoading } = useQuery({
    queryKey: ["public-blogs"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("blogs")
        .select("id,slug,title,excerpt,cover_image_url,category,published_at")
        .eq("status", "published")
        .order("published_at", { ascending: false });
      if (error) throw error;
      return data ?? [];
    },
  });

  return (
    <MarketingLayout>
      <header className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 -z-10 aurora-bg" />
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <div className="inline-flex items-center gap-2 rounded-full glass-card px-4 py-1.5 text-xs font-semibold text-brand">
            MDink Insights
          </div>
          <h1 className="mt-4 text-4xl font-extrabold sm:text-5xl">المدونة الطبية</h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">رؤى وأدلة عملية في التسويق الطبي، السيو، والمحتوى — مكتوبة من فريق MDink.</p>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        {isLoading ? (
          <div className="text-muted-foreground">جاري التحميل…</div>
        ) : !posts || posts.length === 0 ? (
          <div className="rounded-2xl glass-card p-10 text-center text-muted-foreground">
            لا توجد مقالات منشورة بعد.
          </div>
        ) : (
          <div className="grid auto-rows-[minmax(220px,auto)] gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((p, i) => (
              <Link
                key={p.id}
                to="/blog/$slug"
                params={{ slug: p.slug }}
                className={`group relative flex flex-col overflow-hidden rounded-2xl glass-card p-6 transition-all duration-300 hover:-translate-y-1.5 hover:glow-cyan ${
                  i === 0 ? "md:col-span-2 md:row-span-2 md:p-8" : ""
                }`}
              >
                {p.cover_image_url && (
                  <img
                    src={p.cover_image_url}
                    alt={p.title}
                    loading="lazy"
                    className="mb-5 h-44 w-full rounded-xl object-cover"
                  />
                )}
                {p.category && (
                  <span className="inline-flex w-fit rounded-full bg-brand/10 px-3 py-1 text-[11px] font-semibold text-brand">
                    {p.category}
                  </span>
                )}
                <h2 className={`mt-3 font-extrabold leading-tight ${i === 0 ? "text-2xl sm:text-3xl" : "text-lg"}`}>
                  {p.title}
                </h2>
                {p.excerpt && (
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{p.excerpt}</p>
                )}
                <div className="mt-auto flex items-center justify-between pt-5 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1">
                    <CalendarDays className="h-3.5 w-3.5" />
                    {p.published_at ? new Date(p.published_at).toLocaleDateString("ar-EG", { year: "numeric", month: "long" }) : ""}
                  </span>
                  <span className="inline-flex items-center gap-1 text-brand">
                    اقرأ المزيد <ArrowLeft className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </MarketingLayout>
  );
}
