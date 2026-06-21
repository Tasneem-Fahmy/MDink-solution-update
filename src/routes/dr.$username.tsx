import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { MapPin, Phone, MessageCircle, Calendar, Award, Stethoscope, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/dr/$username")({
  loader: async ({ params }) => {
    const { data: profile, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("username", params.username)
      .eq("is_published", true)
      .maybeSingle();
    if (error || !profile) throw notFound();
    return { profile };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.profile.full_name ?? "الطبيب"} — ${loaderData?.profile.specialty ?? ""} | MDink` },
      { name: "description", content: loaderData?.profile.bio?.slice(0, 160) ?? "" },
      { property: "og:title", content: loaderData?.profile.full_name ?? "" },
      { property: "og:description", content: loaderData?.profile.bio?.slice(0, 160) ?? "" },
      ...(loaderData?.profile.cover_url ? [{ property: "og:image", content: loaderData.profile.cover_url }] : []),
    ],
  }),
  component: DoctorPublicPage,
  notFoundComponent: () => (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 text-center">
      <div>
        <h1 className="text-3xl font-bold">الصفحة غير موجودة</h1>
        <p className="mt-2 text-muted-foreground">لا يوجد طبيب بهذا الرابط أو لم يتم نشر صفحته بعد.</p>
        <Link to="/" className="mt-4 inline-block text-brand hover:underline">العودة للرئيسية</Link>
      </div>
    </div>
  ),
});

function DoctorPublicPage() {
  const { profile } = Route.useLoaderData();

  const { data: services = [] } = useQuery({
    queryKey: ["services", profile.id],
    queryFn: async () => (await supabase.from("services").select("*").eq("doctor_id", profile.id).order("display_order")).data ?? [],
  });
  const { data: clinics = [] } = useQuery({
    queryKey: ["clinics", profile.id],
    queryFn: async () => (await supabase.from("clinics").select("*").eq("doctor_id", profile.id)).data ?? [],
  });
  const { data: testimonials = [] } = useQuery({
    queryKey: ["testimonials", profile.id],
    queryFn: async () => (await supabase.from("testimonials").select("*").eq("doctor_id", profile.id).eq("is_approved", true)).data ?? [],
  });

  const whatsapp = profile.whatsapp ? `https://wa.me/${profile.whatsapp.replace(/\D/g, "")}` : null;

  return (
    <div className="min-h-screen bg-background">
      {/* Cover */}
      <section className="relative h-64 gradient-hero sm:h-80">
        {profile.cover_url && <img src={profile.cover_url} alt="" className="absolute inset-0 h-full w-full object-cover opacity-40" />}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
      </section>

      <div className="mx-auto -mt-20 max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col items-center gap-5 rounded-2xl border border-border bg-card p-6 shadow-brand sm:flex-row sm:items-end sm:gap-8">
          <div className="relative h-28 w-28 flex-shrink-0 overflow-hidden rounded-2xl border-4 border-card bg-muted shadow-card">
            {profile.avatar_url ? (
              <img src={profile.avatar_url} alt={profile.full_name} className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full w-full items-center justify-center gradient-hero text-brand-foreground">
                <Stethoscope className="h-12 w-12" />
              </div>
            )}
          </div>
          <div className="flex-1 text-center sm:text-right">
            <h1 className="text-3xl font-extrabold">{profile.full_name}</h1>
            {profile.specialty && <div className="mt-1 text-brand">{profile.specialty}</div>}
            {profile.experience_years != null && (
              <div className="mt-2 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                <Award className="h-3.5 w-3.5" /> خبرة {profile.experience_years} سنة
              </div>
            )}
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            {whatsapp && (
              <Button
                type="button"
                onClick={() => window.open(whatsapp, "_blank", "noopener,noreferrer")}
                className="bg-[#25D366] text-white hover:bg-[#1ebe57]"
              >
                <MessageCircle className="ml-1.5 h-4 w-4" /> واتساب
              </Button>
            )}
            {profile.phone && (
              <Button asChild variant="outline"><a href={`tel:${profile.phone}`}><Phone className="ml-1.5 h-4 w-4" /> اتصال</a></Button>
            )}
            <Button className="gradient-hero text-brand-foreground"><Calendar className="ml-1.5 h-4 w-4" /> حجز موعد</Button>
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-8">
            {profile.bio && (
              <section className="rounded-2xl border border-border bg-card p-6 shadow-card">
                <h2 className="text-xl font-bold">نبذة عن الطبيب</h2>
                <p className="mt-3 whitespace-pre-line leading-relaxed text-muted-foreground">{profile.bio}</p>
                {profile.qualifications && (
                  <>
                    <h3 className="mt-6 text-sm font-bold text-foreground">المؤهلات</h3>
                    <p className="mt-2 whitespace-pre-line text-sm text-muted-foreground">{profile.qualifications}</p>
                  </>
                )}
              </section>
            )}

            {services.length > 0 && (
              <section className="rounded-2xl border border-border bg-card p-6 shadow-card">
                <h2 className="text-xl font-bold">الخدمات</h2>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {services.map((s) => (
                    <div key={s.id} className="rounded-xl border border-border bg-background p-4">
                      <div className="flex items-start justify-between gap-2">
                        <div className="font-semibold">{s.name}</div>
                        {s.price != null && <div className="text-sm font-bold text-brand">{s.price} ج.م</div>}
                      </div>
                      {s.description && <p className="mt-1 text-xs text-muted-foreground">{s.description}</p>}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {testimonials.length > 0 && (
              <section className="rounded-2xl border border-border bg-card p-6 shadow-card">
                <h2 className="text-xl font-bold">آراء المرضى</h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {testimonials.map((t) => (
                    <div key={t.id} className="rounded-xl border border-border bg-background p-4">
                      <div className="flex items-center gap-1">
                        {Array.from({ length: t.rating ?? 5 }).map((_, i) => (
                          <Star key={i} className="h-3.5 w-3.5 fill-brand text-brand" />
                        ))}
                      </div>
                      <p className="mt-2 text-sm">"{t.message}"</p>
                      <div className="mt-3 text-xs text-muted-foreground">— {t.patient_name}</div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          <aside className="space-y-6">
            {clinics.map((c) => (
              <div key={c.id} className="rounded-2xl border border-border bg-card p-6 shadow-card">
                <h3 className="text-base font-bold">{c.name}</h3>
                {c.address && (
                  <div className="mt-3 flex items-start gap-2 text-sm text-muted-foreground">
                    <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand" />
                    <span>{c.address}{c.city ? `، ${c.city}` : ""}</span>
                  </div>
                )}
                {c.google_maps_url && (
                  <a href={c.google_maps_url} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm text-brand hover:underline">
                    فتح في خرائط جوجل ←
                  </a>
                )}
              </div>
            ))}
          </aside>
        </div>

        <div className="mt-12 border-t border-border py-6 text-center text-xs text-muted-foreground">
          صُمم بواسطة <Link to="/" className="font-medium text-brand hover:underline">MDink for Digital Solutions</Link>
        </div>
      </div>
      <FloatingWhatsApp />
    </div>
  );
}
