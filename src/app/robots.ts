import type { MetadataRoute } from "next";
import { company, indexable } from "@/content/company";
export default function robots(): MetadataRoute.Robots {
  if (!indexable) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/app", "/api", "/checkout", "/login"] }, sitemap: `${company.siteUrl}/sitemap.xml` };
}
