import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Eye, MessageSquare, CalendarDays, Globe2, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/_authenticated/dashboard/")({
  component: DashboardHome,
});

function DashboardHome() {
  const { data: profile } = useQuery({
    queryKey: ["my-profile"],
    queryFn: async () => {
      const { data: u } = await supabase.auth.getUser();
      if (!u.user) return null;
      const { data } = await supabase.from("profiles").select("*").eq("id", u.user.id).maybeSingle();
      return data;
    },
  });

  const stats = [
    { icon: Eye, label: "زوار اليوم", value: "—" },
    { icon: MessageSquare, label: "رسائل جديدة", value: "0" },
    { icon: CalendarDays, label: "مهام محتوى", value: "0" },
    { icon: Globe2, label: "حالة الموقع", value: profile?.is_published ? "منشور" : "غير منشور" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">أهلًا، {profile?.full_name ?? "د."} 👋</h1>
        <p className="mt-1 text-muted-foreground">ملخّص سريع عن حضورك الرقمي.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl border border-border bg-card p-5 shadow-card">
            <s.icon className="h-5 w-5 text-brand" />
            <div className="mt-3 text-2xl font-bold">{s.value}</div>
            <div className="text-xs text-muted-foreground">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-border bg-card p-6 shadow-card lg:col-span-2">
          <h2 className="text-lg font-bold">رابط موقعك العام</h2>
          {profile?.username && (
            <div className="mt-3 flex items-center justify-between rounded-xl bg-muted p-4">
              <code className="text-sm">/dr/{profile.username}</code>
              <Button asChild variant="outline" size="sm">
                <Link to="/dr/$username" params={{ username: profile.username }}>فتح</Link>
              </Button>
            </div>
          )}
          {!profile?.is_published && (
            <p className="mt-4 text-sm text-muted-foreground">
              موقعك غير منشور حاليًا. أكمل بياناتك ثم انشر الصفحة من قسم <Link to="/dashboard/profile" className="text-brand hover:underline">بيانات الموقع</Link>.
            </p>
          )}
        </div>

        <div className="rounded-2xl border border-border bg-card p-6 shadow-card">
          <h2 className="text-lg font-bold">خطوات سريعة</h2>
          <div className="mt-3 space-y-2">
            <Link to="/dashboard/profile" className="flex items-center justify-between rounded-lg p-2 text-sm hover:bg-accent">أكمل ملفك الشخصي <ArrowLeft className="h-4 w-4" /></Link>
            <Link to="/dashboard/services" className="flex items-center justify-between rounded-lg p-2 text-sm hover:bg-accent">أضف خدماتك <ArrowLeft className="h-4 w-4" /></Link>
            <Link to="/dashboard/content-calendar" className="flex items-center justify-between rounded-lg p-2 text-sm hover:bg-accent">شاهد تقويم المحتوى <ArrowLeft className="h-4 w-4" /></Link>
          </div>
        </div>
      </div>
    </div>
  );
}
