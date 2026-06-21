import { MessageCircle, Facebook } from "lucide-react";
import { useSiteConfig, whatsappUrlFrom } from "@/lib/use-site-config";

export function FloatingWhatsApp() {
  const cfg = useSiteConfig();
  const openWhatsApp = () =>
    window.open(whatsappUrlFrom(cfg.whatsapp_number), "_blank", "noopener,noreferrer");
  const openFacebook = () =>
    window.open(cfg.facebook_url, "_blank", "noopener,noreferrer");
  return (
    <div className="fixed bottom-6 left-6 z-50 flex flex-col gap-3">
      <button
        type="button"
        onClick={openFacebook}
        aria-label="تابعنا على فيسبوك"
        className="relative flex h-12 w-12 items-center justify-center rounded-full bg-[#1877F2] text-white shadow-brand transition-transform hover:scale-110 active:scale-95"
      >
        <Facebook className="h-6 w-6" />
      </button>
      <button
        type="button"
        onClick={openWhatsApp}
        aria-label="تواصل عبر واتساب"
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-brand transition-transform hover:scale-110 active:scale-95"
      >
        <MessageCircle className="h-7 w-7" />
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-30" />
      </button>
    </div>
  );
}
