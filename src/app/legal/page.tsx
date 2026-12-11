import Link from "next/link";
import { meta } from "@/lib/seo";
export const legalDocs = ["terms","terms-of-service","privacy","cookies","refunds","cancellation","billing","service-delivery","acceptable-use","seo-disclaimer","dpa","ip","complaints","accessibility","security"];
export const metadata = meta({ title: "Legal centre", description: "CODRIX legal policies (drafts pending review).", path: "/legal", draft: true });
export default function Legal() {
  return (<div className="wrap py-16"><p className="kick">Legal centre</p><h1 className="h-serif mt-2 text-5xl md:text-6xl">Policies</h1>
    <p className="mt-4 max-w-xl text-mut">All policies are drafts pending owner and qualified legal review and are not in force.</p>
    <ul className="mt-8 grid border-l border-t border-ink sm:grid-cols-3">{legalDocs.map((d) => <li key={d} className="border-b border-r border-ink p-4 capitalize"><Link className="hover:underline" href={`/legal/${d}`}>{d.replace(/-/g, " ")}</Link></li>)}</ul></div>);
}
