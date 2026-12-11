import type { MetadataRoute } from "next";
import { company } from "@/content/company";
import { services } from "@/content/services";
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/services", "/pricing", "/company", "/company/verification", "/contact", ...services.filter((s) => s.published).map((s) => `/services/${s.slug}`)];
  return paths.map((p) => ({ url: company.siteUrl + p }));
}
