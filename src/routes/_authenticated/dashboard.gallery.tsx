import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_authenticated/dashboard/gallery")({
  component: () => (
    <div className="space-y-3">
      <h1 className="text-3xl font-bold">معرض الصور</h1>
      <p className="text-muted-foreground">قريبًا: ارفع صور العيادة وصور قبل/بعد للحالات.</p>
    </div>
  ),
});
