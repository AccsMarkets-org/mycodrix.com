import Link from "next/link";
import { notFound } from "next/navigation";
import { meta, breadcrumbLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { services, bySlug } from "@/content/services";
import { company } from "@/content/company";
export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const s = bySlug((await params).slug); if (!s) return {};
  return meta({ title: s.name, description: s.summary, path: `/services/${s.slug}`, draft: !s.published });
}
const List = ({ t, items }: { t: string; items?: string[] }) => items && (<section className="mt-12"><h2 className="h-serif mb-4 text-3xl">{t}</h2><ul className="border-t border-ink">{items.map((i) => <li key={i} className="border-b border-ink/40 py-3">{i}</li>)}</ul></section>);
export default async function Service({ params }: { params: Promise<{ slug: string }> }) {
  const s = bySlug((await params).slug); if (!s) notFound();
  const ld = { "@context": "https://schema.org", "@type": "Service", name: s.name, description: s.summary, serviceType: s.category, provider: { "@type": "Organization", name: company.brand, url: company.siteUrl } };
  return (<article className="wrap py-16">
    <JsonLd data={breadcrumbLd([["Home", "/"], ["Services", "/services"], [s.name, `/services/${s.slug}`]])} />{s.published && <JsonLd data={ld} />}
    <nav aria-label="Breadcrumb" className="mb-6 text-sm text-mut"><Link href="/">Home</Link> / <Link href="/services">Services</Link> / {s.name}</nav>
    <p className="kick">{s.category}</p><h1 className="h-serif mt-2 max-w-4xl text-5xl md:text-6xl">{s.name}</h1><p className="mt-5 max-w-2xl text-xl text-mut">{s.summary}</p>
    {!s.published ? (<div className="mt-10 max-w-xl border border-ink p-6"><p className="font-semibold">Detailed page in progress.</p><p className="mt-2 text-sm text-mut">We are writing this service page properly rather than publishing placeholder content. Tell us what you need and we will respond with a specific proposal.</p><Link href="/contact" className="btn btn-p mt-4">Request a proposal</Link></div>) : (<>
      <List t="Problems we help with" items={s.problems} /><List t="How we approach it" items={s.solutions} /><List t="Deliverables" items={s.deliverables} />
      <section className="mt-12"><h2 className="h-serif mb-4 text-3xl">Process</h2><ol className="grid gap-0 border-l border-t border-ink md:grid-cols-4">{s.process?.map(([a, b], i) => <li key={a} className="border-b border-r border-ink p-5"><b className="h-serif text-xl">{i + 1}. {a}</b><p className="mt-1 text-sm text-mut">{b}</p></li>)}</ol></section>
      <section className="mt-12"><h2 className="h-serif mb-4 text-3xl">Pricing</h2>{s.pricing === "plans" ? <p>Included in our SEO packages from <b>$500/month</b>. <Link className="underline" href="/pricing">Compare packages</Link>.</p> : <p>Quoted per project or account after a scoping conversation. <Link className="underline" href="/contact">Request a quote</Link>.</p>}</section>
      <section className="mt-12"><h2 className="h-serif mb-4 text-3xl">Frequently asked questions</h2>{s.faqs?.map(([q, a]) => <details key={q} className="border-t border-ink py-3"><summary className="cursor-pointer font-semibold">{q}</summary><p className="mt-2 text-mut">{a}</p></details>)}</section>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: s.faqs?.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }} />
      <section className="mt-12"><h2 className="h-serif mb-4 text-3xl">Related services</h2><ul className="flex flex-wrap gap-3">{s.related?.map((r) => { const x = bySlug(r); return x && <li key={r}><Link className="btn btn-s" href={`/services/${r}`}>{x.name}</Link></li>; })}</ul></section>
      <section className="mt-14 border border-ink bg-soft p-7"><h2 className="h-serif text-3xl">Talk to us about {s.name}</h2><p className="mt-2 text-mut">No outcome is guaranteed; we will scope work against your goals.</p><Link href="/contact" className="btn btn-p mt-4">Request a proposal</Link></section></>)}
  </article>);
}
