import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_authenticated/dashboard/services")({
  component: () => (
    <div className="space-y-3">
      <h1 className="text-3xl font-bold">إدارة الخدمات</h1>
      <p className="text-muted-foreground">قريبًا: أضف ورتّب خدمات عيادتك مع أسعارها.</p>
    </div>
  ),
});
