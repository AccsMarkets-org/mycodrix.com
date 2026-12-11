import Link from "next/link";
import { meta } from "@/lib/seo";
import { categories, services } from "@/content/services";
export const metadata = meta({ title: "Services", description: "SEO, AI search optimization, paid advertising, digital marketing, and design and development services.", path: "/services" });
export default function Services() {
  return (<div className="wrap py-16"><p className="kick">Services</p><h1 className="h-serif mt-2 text-5xl md:text-6xl">What we do</h1>
    {categories.map((c) => (<section key={c} className="mt-14"><h2 className="h-serif mb-4 text-3xl">{c}</h2>
      <ul className="grid border-l border-t border-ink sm:grid-cols-2 lg:grid-cols-3">{services.filter((s) => s.category === c).map((s) => (
        <li key={s.slug} className="border-b border-r border-ink p-5"><Link href={`/services/${s.slug}`} className="font-semibold underline-offset-4 hover:underline">{s.name}</Link>
          <p className="mt-1 text-sm text-mut">{s.summary}</p>{!s.published && <p className="mt-2 text-xs uppercase tracking-widest text-mut">Page in progress</p>}</li>))}</ul></section>))}
  </div>);
}
