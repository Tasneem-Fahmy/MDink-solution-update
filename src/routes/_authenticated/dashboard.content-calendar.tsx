import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { CalendarDays } from "lucide-react";

export const Route = createFileRoute("/_authenticated/dashboard/content-calendar")({
  component: ContentCalendarPage,
});

function ContentCalendarPage() {
  const { data: items = [], isLoading } = useQuery({
    queryKey: ["content-calendar"],
    queryFn: async () => {
      const { data: u } = await supabase.auth.getUser();
      if (!u.user) return [];
      const { data } = await supabase.from("content_calendar").select("*").eq("doctor_id", u.user.id).order("scheduled_date");
      return data ?? [];
    },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">تقويم محتوى السوشيال ميديا</h1>
        <p className="mt-1 text-muted-foreground">فريق MDink يضع خطتك الشهرية هنا — راجع، علّق، أو وافق.</p>
      </div>

      {isLoading ? (
        <div className="text-muted-foreground">جاري التحميل...</div>
      ) : items.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border bg-card p-12 text-center">
          <CalendarDays className="mx-auto h-12 w-12 text-muted-foreground" />
          <h3 className="mt-4 font-semibold">لا توجد بنود محتوى بعد</h3>
          <p className="mt-1 text-sm text-muted-foreground">فريق MDink سيضع تقويم محتواك الشهري قريبًا.</p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-card">
          <table className="w-full text-sm">
            <thead className="border-b border-border bg-muted/40 text-xs uppercase text-muted-foreground">
              <tr>
                <th className="px-4 py-3 text-right">التاريخ</th>
                <th className="px-4 py-3 text-right">المنصة</th>
                <th className="px-4 py-3 text-right">العنوان</th>
                <th className="px-4 py-3 text-right">الحالة</th>
              </tr>
            </thead>
            <tbody>
              {items.map((it) => (
                <tr key={it.id} className="border-b border-border last:border-0">
                  <td className="px-4 py-3">{it.scheduled_date}</td>
                  <td className="px-4 py-3">{it.platform}</td>
                  <td className="px-4 py-3 font-medium">{it.post_title}</td>
                  <td className="px-4 py-3"><span className="rounded-full bg-brand/10 px-2 py-0.5 text-xs text-brand">{it.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
