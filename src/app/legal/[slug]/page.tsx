import { notFound } from "next/navigation";
import { meta } from "@/lib/seo";
import { legalDocs } from "../page";
export const generateStaticParams = () => legalDocs.map((slug) => ({ slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { const s = (await params).slug; return meta({ title: `${s.replace(/-/g, " ")} (draft)`, description: "Draft policy pending legal review.", path: `/legal/${s}`, draft: true }); }
export default async function Doc({ params }: { params: Promise<{ slug: string }> }) {
  const s = (await params).slug; if (!legalDocs.includes(s)) notFound();
  return (<div className="wrap py-16"><p className="kick">Draft — not in force</p><h1 className="h-serif mt-2 text-5xl capitalize">{s.replace(/-/g, " ")}</h1>
    <p className="mt-5 max-w-xl text-mut">This policy has not been written or reviewed yet. It will be drafted from UK sources (GOV.UK, ICO) and must be approved by the owner and a qualified legal reviewer before publication. Live checkout stays disabled until then.</p></div>);
}
