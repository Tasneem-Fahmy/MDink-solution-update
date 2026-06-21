import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { MarketingLayout } from "@/components/MarketingLayout";
import { ArrowRight, CalendarDays } from "lucide-react";

export const Route = createFileRoute("/blog/$slug")({
  head: ({ params }) => ({
    meta: [
      { title: `${decodeURIComponent(params.slug)} — مدونة MDink` },
      { name: "description", content: "مقال من مدونة MDink for Digital Solutions." },
      { property: "og:title", content: `${decodeURIComponent(params.slug)} — مدونة MDink` },
      { property: "og:url", content: `/blog/${params.slug}` },
      { property: "og:type", content: "article" },
    ],
    links: [{ rel: "canonical", href: `/blog/${params.slug}` }],
  }),
  component: BlogDetail,
  notFoundComponent: () => (
    <MarketingLayout>
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="text-3xl font-bold">المقال غير موجود</h1>
        <Link to="/blog" className="mt-6 inline-block text-brand">العودة للمدونة</Link>
      </div>
    </MarketingLayout>
  ),
  errorComponent: ({ error }) => (
    <MarketingLayout>
      <div className="mx-auto max-w-3xl px-4 py-24 text-center text-muted-foreground">
        تعذّر تحميل المقال — {error.message}
      </div>
    </MarketingLayout>
  ),
});

function BlogDetail() {
  const { slug } = Route.useParams();
  const { data: post, isLoading } = useQuery({
    queryKey: ["blog", slug],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("blogs")
        .select("title,excerpt,content,cover_image_url,category,published_at")
        .eq("slug", slug)
        .eq("status", "published")
        .maybeSingle();
      if (error) throw error;
      if (!data) throw notFound();
      return data;
    },
  });

  return (
    <MarketingLayout>
      <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <Link to="/blog" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
          <ArrowRight className="h-4 w-4" /> العودة للمدونة
        </Link>
        {isLoading || !post ? (
          <div className="mt-10 text-muted-foreground">جاري التحميل…</div>
        ) : (
          <>
            {post.category && (
              <span className="mt-6 inline-block rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold text-brand">
                {post.category}
              </span>
            )}
            <h1 className="mt-4 text-4xl font-extrabold leading-tight sm:text-5xl">{post.title}</h1>
            {post.published_at && (
              <div className="mt-3 inline-flex items-center gap-1 text-sm text-muted-foreground">
                <CalendarDays className="h-4 w-4" />
                {new Date(post.published_at).toLocaleDateString("ar-EG", { dateStyle: "long" })}
              </div>
            )}
            {post.cover_image_url && (
              <img src={post.cover_image_url} alt={post.title} className="mt-8 w-full rounded-2xl object-cover" />
            )}
            {post.excerpt && (
              <p className="mt-8 text-lg leading-relaxed text-muted-foreground">{post.excerpt}</p>
            )}
            <div className="prose prose-lg dark:prose-invert mt-8 max-w-none whitespace-pre-wrap leading-loose text-foreground">
              {post.content}
            </div>
          </>
        )}
      </article>
    </MarketingLayout>
  );
}