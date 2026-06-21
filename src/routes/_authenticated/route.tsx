import { createFileRoute, Outlet, redirect, Link, useNavigate } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import { LayoutDashboard, User, Briefcase, Image, MessageSquare, CalendarDays, Settings, Shield, LogOut, Users, SlidersHorizontal, Newspaper, Link2, UserCog } from "lucide-react";
import logoAsset from "@/assets/mdink-logo.png.asset.json";
import { useEffect, useState } from "react";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { useQueryClient } from "@tanstack/react-query";

export const Route = createFileRoute("/_authenticated")({
  ssr: false,
  beforeLoad: async () => {
    const { data, error } = await supabase.auth.getUser();
    if (error || !data.user) throw redirect({ to: "/auth" });
    return { user: data.user };
  },
  component: AuthenticatedLayout,
});

function AuthenticatedLayout() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    supabase.auth.getUser().then(async ({ data }) => {
      if (!data.user) return;
      const { data: roles } = await supabase.from("user_roles").select("role").eq("user_id", data.user.id);
      setIsAdmin(!!roles?.some((r) => ["super_admin", "admin", "moderator"].includes(r.role)));
    });
  }, []);

  async function signOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    navigate({ to: "/auth", replace: true });
  }

  return (
    <div className="flex min-h-screen bg-muted/30">
      <aside className="fixed inset-y-0 right-0 hidden w-64 border-l border-border bg-card lg:block">
        <div className="flex h-16 items-center gap-2 border-b border-border px-6">
          <img src={logoAsset.url} alt="MDink Solutions" className="h-9 w-9 rounded-xl object-contain" />
          <span className="font-bold">MDink Solutions</span>
        </div>
        <nav className="space-y-1 p-4">
          <SideLink to="/dashboard" icon={LayoutDashboard}>الرئيسية</SideLink>
          <SideLink to="/dashboard/profile" icon={User}>بيانات الموقع</SideLink>
          <SideLink to="/dashboard/services" icon={Briefcase}>الخدمات</SideLink>
          <SideLink to="/dashboard/gallery" icon={Image}>الصور</SideLink>
          <SideLink to="/dashboard/testimonials" icon={MessageSquare}>آراء المرضى</SideLink>
          <SideLink to="/dashboard/content-calendar" icon={CalendarDays}>تقويم المحتوى</SideLink>
          <SideLink to="/dashboard/settings" icon={Settings}>الإعدادات</SideLink>
          {isAdmin && (
            <>
              <div className="mt-6 px-3 text-xs font-semibold text-muted-foreground">إدارة MDink</div>
              <SideLink to="/admin" icon={Shield}>لوحة الأدمن</SideLink>
              <SideLink to="/admin/clients" icon={Users}>العملاء</SideLink>
              <SideLink to="/admin/leads" icon={MessageSquare}>طلبات التواصل</SideLink>
              <SideLink to="/admin/blogs" icon={Newspaper}>المدونة</SideLink>
              <SideLink to="/admin/links" icon={Link2}>الروابط الديناميكية</SideLink>
              <SideLink to="/admin/team" icon={UserCog}>فريق الإدارة</SideLink>
              <SideLink to="/admin/settings" icon={SlidersHorizontal}>إعدادات الموقع</SideLink>
            </>
          )}
        </nav>
        <div className="absolute inset-x-0 bottom-0 border-t border-border p-4">
          <button onClick={signOut} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-accent hover:text-foreground">
            <LogOut className="h-4 w-4" /> تسجيل الخروج
          </button>
        </div>
      </aside>

      <div className="flex-1 lg:mr-64">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-background/80 px-4 backdrop-blur-lg sm:px-6">
          <div className="lg:hidden flex items-center gap-2">
            <img src={logoAsset.url} alt="MDink Solutions" className="h-8 w-8 rounded-lg object-contain" />
            <span className="font-bold">MDink Solutions</span>
          </div>
          <Link to="/" className="text-sm text-muted-foreground hover:text-foreground">عرض الموقع العام ←</Link>
          <button onClick={signOut} className="lg:hidden text-sm text-muted-foreground"><LogOut className="h-4 w-4" /></button>
        </header>
        <main className="p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
      <FloatingWhatsApp />
    </div>
  );
}

function SideLink({ to, icon: Icon, children }: { to: string; icon: typeof LayoutDashboard; children: React.ReactNode }) {
  return (
    <Link
      to={to as never}
      className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
      activeProps={{ className: "bg-brand/10 text-brand" }}
      activeOptions={{ exact: true }}
    >
      <Icon className="h-4 w-4" /> {children}
    </Link>
  );
}
