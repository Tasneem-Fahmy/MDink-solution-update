import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_authenticated/dashboard/settings")({
  component: () => (
    <div className="space-y-3">
      <h1 className="text-3xl font-bold">الإعدادات</h1>
      <p className="text-muted-foreground">إعدادات الحساب والأمان — قريبًا.</p>
    </div>
  ),
});
