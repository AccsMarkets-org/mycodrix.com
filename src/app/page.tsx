import Link from "next/link";
import { meta } from "@/lib/seo";
import { PricingCards, PricingTerms } from "@/components/Pricing";
import { services } from "@/content/services";
export const metadata = meta({ title: "SEO, digital marketing and growth — transparent pricing from $500/month", description: "Data-driven SEO, digital marketing and intelligent growth strategies built to help ambitious businesses reach their next level.", path: "/" });
const bars = [12, 15, 14, 19, 24, 23, 31, 38, 36, 47, 55, 62];
const feat = services.filter((s) => s.published).slice(0, 4);
export default function Home() {
  return (<>
    <section className="border-b border-ink pt-16">
      <div className="wrap">
        <p className="kick">Engineered for Digital Growth</p>
        <h1 className="h-serif my-5 max-w-[12ch] text-[clamp(44px,9vw,128px)] !leading-[.95]">Turn Search Visibility Into <i className="text-acc">Business Growth.</i></h1>
        <div className="grid items-end gap-14 pb-16 md:grid-cols-2">
          <div>
            <p className="max-w-lg text-xl text-mut">Data-driven SEO, digital marketing and intelligent growth strategies built to help ambitious businesses reach their next level.</p>
            <div className="my-7 flex flex-wrap gap-3"><Link className="btn btn-p" href="/free-seo-audit">Get Your Free SEO Audit</Link><Link className="btn btn-s" href="/pricing">Explore Pricing</Link></div>
            <p className="text-sm text-mut">Transparent pricing from <b className="h-serif text-2xl font-normal text-ink">$500/month</b></p>
          </div>
          <figure className="border border-ink bg-soft p-5" aria-label="Illustrative bar chart of rising organic visibility. Not real client data.">
            <figcaption className="mb-3 flex justify-between text-xs uppercase tracking-widest"><span>Organic visibility, 12 mo</span><span className="bg-ink px-2 text-white">Illustrative</span></figcaption>
            <div className="flex h-56 items-end gap-2" aria-hidden>{bars.map((v, i) => <i key={i} className={`bar-grow flex-1 ${i === 11 ? "bg-acc" : "bg-ink"}`} style={{ height: `${(v / 62) * 100}%`, animationDelay: `${i * 60}ms` }} />)}</div>
            <p className="mt-2 text-xs text-mut">Demonstration graphic only — not a client result or forecast.</p>
          </figure>
        </div>
      </div>
    </section>
    <section className="border-b border-ink py-24"><div className="wrap"><p className="kick">Services</p><h2 className="h-serif mt-2 max-w-[16ch] text-5xl md:text-6xl">Four disciplines. One accountable team.</h2>
      <ul className="mt-12 border-t border-ink">
        {[["01", "Search Engine Optimization", "Technical, local and on-page SEO with transparent reporting.", "/services/seo"], ["02", "AI Search Optimization", "GEO and AEO work to improve how answer engines understand your brand. No guaranteed citations.", "/services/generative-engine-optimization"], ["03", "Paid Advertising", "Google, Meta, Microsoft, TikTok and LinkedIn, tied to tracked conversions.", "/services/google-ads"], ["04", "Design & Development", "Fast, accessible websites and landing pages built to convert.", "/services/website-design"]].map(([n, t, p, h]) => (
          <li key={n} className="border-b border-ink"><Link href={h} className="grid gap-2 py-6 transition-colors hover:bg-soft md:grid-cols-[80px_1.1fr_2fr_40px] md:gap-6 md:px-2"><span className="h-serif text-mut">{n}</span><span className="h-serif text-3xl">{t}</span><span className="text-mut">{p}</span><span className="hidden md:block">→</span></Link></li>))}
      </ul>
      <p className="mt-6 text-sm text-mut">{feat.length} of {services.length} service pages are published; the rest are being written and are not indexed. <Link className="underline" href="/services">View all services</Link></p></div></section>
    <section className="border-b border-ink py-24"><div className="wrap"><p className="kick">SEO packages</p><h2 className="h-serif mt-2 mb-12 max-w-[14ch] text-5xl md:text-6xl">Pricing you can read.</h2>
      <PricingCards compact /><div className="mt-6"><PricingTerms /></div><p className="mt-6"><Link className="btn btn-s" href="/pricing">Compare packages</Link></p></div></section>
  </>);
}
