import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";
import { useSiteConfig, whatsappUrlFrom } from "@/lib/use-site-config";
import logoAsset from "@/assets/mdink-logo.png.asset.json";

export function SiteFooter() {
  const cfg = useSiteConfig();
  return (
    <footer className="mt-24 border-t border-border bg-card" role="contentinfo">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2">
            <img src={logoAsset.url} alt="MDink Solutions" className="h-10 w-10 rounded-xl object-contain" />
            <span className="text-lg font-bold">MDink Solutions</span>
          </div>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
            {cfg.footer_about_text}
          </p>
          <div className="mt-5 flex gap-3">
            <button type="button" onClick={() => window.open(cfg.facebook_url, "_blank", "noopener,noreferrer")} aria-label="Facebook" className="rounded-full border border-border p-2 transition-colors hover:bg-accent"><Facebook className="h-4 w-4" /></button>
            <button type="button" onClick={() => window.open(cfg.instagram_url, "_blank", "noopener,noreferrer")} aria-label="Instagram" className="rounded-full border border-border p-2 transition-colors hover:bg-accent"><Instagram className="h-4 w-4" /></button>
            <button type="button" onClick={() => window.open(cfg.linkedin_url, "_blank", "noopener,noreferrer")} aria-label="LinkedIn" className="rounded-full border border-border p-2 transition-colors hover:bg-accent"><Linkedin className="h-4 w-4" /></button>
            <button type="button" onClick={() => window.open(cfg.twitter_url, "_blank", "noopener,noreferrer")} aria-label="Twitter" className="rounded-full border border-border p-2 transition-colors hover:bg-accent"><Twitter className="h-4 w-4" /></button>
          </div>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-bold">روابط سريعة</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/services" className="hover:text-foreground">خدماتنا</Link></li>
            <li><Link to="/portfolio" className="hover:text-foreground">أعمالنا</Link></li>
            <li><Link to="/about" className="hover:text-foreground">من نحن</Link></li>
            <li><Link to="/contact" className="hover:text-foreground">تواصل معنا</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-bold">تواصل</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><button type="button" onClick={() => window.open(whatsappUrlFrom(cfg.whatsapp_number), "_blank", "noopener,noreferrer")} className="hover:text-foreground">واتساب: {cfg.contact_phone}</button></li>
            <li><a href={`mailto:${cfg.contact_email}`} className="hover:text-foreground">{cfg.contact_email}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border py-5 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} MDink Solutions — جميع الحقوق محفوظة
      </div>
    </footer>
  );
}
