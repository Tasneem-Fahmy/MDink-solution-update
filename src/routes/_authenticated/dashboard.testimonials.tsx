import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_authenticated/dashboard/testimonials")({
  component: () => (
    <div className="space-y-3">
      <h1 className="text-3xl font-bold">آراء المرضى</h1>
      <p className="text-muted-foreground">قريبًا: أضف وراجع آراء المرضى التي تظهر في موقعك.</p>
    </div>
  ),
});
