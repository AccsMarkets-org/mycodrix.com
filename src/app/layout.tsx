import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { company, indexable } from "@/content/company";

export const metadata: Metadata = {
  metadataBase: new URL(company.siteUrl),
  title: { default: "CODRIX — SEO, digital marketing and growth", template: "%s | CODRIX" },
  description: "Data-driven SEO, digital marketing and intelligent growth strategies, with transparent pricing from $500/month.",
  robots: indexable ? { index: true, follow: true } : { index: false, follow: false },
};
const org = { "@context": "https://schema.org", "@type": "Organization", name: company.brand, legalName: company.legalName, url: company.siteUrl,
  address: { "@type": "PostalAddress", streetAddress: "Office 1667, 85 Dunstall Hill", addressLocality: "Wolverhampton", postalCode: "WV6 0SR", addressCountry: "GB" } };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        <a href="#main" className="absolute -left-[999px] focus:left-2 focus:top-2 focus:z-50 focus:bg-white focus:p-2">Skip to content</a>
        {company.announcement && <div className="bg-ink py-2 text-center text-[13px] text-white">{company.announcement}</div>}
        <Header />
        <main id="main" className="flex-1">{children}</main>
        <Footer />
        <JsonLd data={org} />
      </body>
    </html>
  );
}
