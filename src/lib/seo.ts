import type { Metadata } from "next";
import { company, indexable } from "@/content/company";
export function meta(o: { title: string; description: string; path: string; draft?: boolean }): Metadata {
  const url = company.siteUrl + o.path;
  const noindex = o.draft || !indexable; // global switch keeps staging/preview out of search until launch approval
  return { title: o.title, description: o.description, alternates: { canonical: url },
    robots: noindex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: { title: o.title, description: o.description, url, siteName: company.brand, type: "website" },
    twitter: { card: "summary_large_image", title: o.title, description: o.description } };
}
export const breadcrumbLd = (items: [string, string][]) => ({ "@context": "https://schema.org", "@type": "BreadcrumbList",
  itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: company.siteUrl + path })) });
