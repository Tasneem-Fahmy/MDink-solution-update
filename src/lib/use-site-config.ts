import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { SITE } from "./site-config";

export type SiteConfigMap = Record<string, string>;

const FALLBACK: SiteConfigMap = {
  contact_phone: SITE.phone,
  contact_email: SITE.email,
  whatsapp_number: SITE.whatsappNumber,
  facebook_url: SITE.social.facebook,
  instagram_url: SITE.social.instagram,
  linkedin_url: SITE.social.linkedin,
  twitter_url: SITE.social.twitter,
  tiktok_url: SITE.social.tiktok,
  footer_about_text:
    "شريكك الرقمي المتخصص في القطاع الطبي: مواقع احترافية مملوكة للطبيب، إدارة سوشيال ميديا، سيو طبي، وحملات إعلانية تجذب المرضى الحقيقيين.",
  meta_title_suffix: SITE.name,
};

export function useSiteConfig() {
  const { data } = useQuery({
    queryKey: ["site_config"],
    staleTime: 5 * 60 * 1000,
    queryFn: async (): Promise<SiteConfigMap> => {
      const { data, error } = await supabase.from("site_config").select("key,value");
      if (error || !data) return FALLBACK;
      const map: SiteConfigMap = { ...FALLBACK };
      for (const row of data) map[row.key] = row.value ?? "";
      return map;
    },
  });
  return data ?? FALLBACK;
}

export function whatsappUrlFrom(number: string) {
  const clean = (number || "").replace(/[^\d]/g, "");
  return `https://wa.me/${clean}`;
}