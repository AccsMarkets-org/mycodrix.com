import Link from "next/link";
import { notFound } from "next/navigation";
import { meta } from "@/lib/seo";
import { industries } from "@/content/industries";
export const generateStaticParams = () => industries.map((i) => ({ slug: i.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug; const i = industries.find((x) => x.slug === slug); if (!i) return {};
  return meta({ title: `${i.name} SEO and digital marketing`, description: `Digital marketing for ${i.name.toLowerCase()} (page in progress).`, path: `/industries/${i.slug}`, draft: true });
}
export default async function Industry({ params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug; const i = industries.find((x) => x.slug === slug); if (!i) notFound();
  return (<div className="wrap py-16"><p className="kick">Industry</p><h1 className="h-serif mt-2 text-5xl md:text-6xl">{i.name}</h1><p className="mt-5 max-w-xl text-mut">This industry page is in progress and not indexed. General services are available now.</p><Link href="/contact" className="btn btn-p mt-6">Request a proposal</Link></div>);
}
