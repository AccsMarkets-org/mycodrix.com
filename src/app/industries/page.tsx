import Link from "next/link";
import { meta } from "@/lib/seo";
import { industries } from "@/content/industries";
export const metadata = meta({ title: "Industries", description: "Industry landing pages for CODRIX services (in progress).", path: "/industries", draft: true });
export default function Industries() {
  return (<div className="wrap py-16"><p className="kick">Industries</p><h1 className="h-serif mt-2 text-5xl md:text-6xl">Industries</h1><p className="mt-4 max-w-xl text-mut">Industry pages are being written and are not yet published or indexed. We do not claim prior experience in any sector on this site.</p>
    <ul className="mt-10 grid border-l border-t border-ink sm:grid-cols-2 lg:grid-cols-4">{industries.map((i) => <li key={i.slug} className="border-b border-r border-ink p-5"><Link className="hover:underline" href={`/industries/${i.slug}`}>{i.name}</Link></li>)}</ul></div>);
}
