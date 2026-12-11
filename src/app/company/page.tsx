import Link from "next/link";
import { meta } from "@/lib/seo";
import { company } from "@/content/company";
export const metadata = meta({ title: "Company profile", description: "CODRIX LTD company information, registered office and contact details.", path: "/company" });
export default function Company() {
  const rows: [string, React.ReactNode][] = [
    ["Legal name", company.legalName], ["Brand", company.brand], ["Company number", company.registrationNumber],
    ["Company type", `${company.companyType} — registered in ${company.jurisdiction}`], ["Incorporation date", company.incorporationDate],
    ["Registered office", <address key="a" className="not-italic">{company.registeredOffice.map((l) => <span key={l} className="block">{l}</span>)}</address>],
    ["SIC codes", <ul key="s">{company.sicCodes.map((c) => <li key={c.code}>{c.code} — {c.label}</li>)}</ul>],
    ...(company.ownerName ? [["Director", company.ownerName] as [string, string]] : []),
  ];
  return (<div className="wrap py-16"><p className="kick">Company</p><h1 className="h-serif mt-2 max-w-3xl text-5xl md:text-6xl">CODRIX LTD</h1>
    <p className="mt-5 max-w-2xl text-xl text-mut">{company.tagline} CODRIX is a technology-driven SEO and digital marketing business.</p>
    <h2 className="h-serif mb-4 mt-14 text-3xl">Company information</h2>
    <dl className="border-t border-ink">{rows.map(([k, v]) => <div key={k} className="grid gap-1 border-b border-ink/40 py-3 md:grid-cols-[240px_1fr]"><dt className="font-semibold">{k}</dt><dd>{v}</dd></div>)}</dl>
    <p className="mt-4 max-w-2xl text-sm text-mut">The registered office is the company&apos;s official address for legal notices. It is not a customer-facing office. This page does not imply government endorsement.</p>
    <h2 className="h-serif mb-4 mt-14 text-3xl">Contact</h2>
    <dl className="border-t border-ink"><div className="grid gap-1 border-b border-ink/40 py-3 md:grid-cols-[240px_1fr]"><dt className="font-semibold">Telephone</dt><dd>{company.contactPhone ? <a className="underline" href={`tel:${company.contactPhone}`}>{company.contactPhone}</a> : "To be confirmed"}</dd></div>
      <div className="grid gap-1 border-b border-ink/40 py-3 md:grid-cols-[240px_1fr]"><dt className="font-semibold">Email</dt><dd>{company.contactEmail ?? "To be confirmed"}</dd></div></dl>
    <p className="mt-8 flex flex-wrap gap-3"><Link className="btn btn-p" href="/company/verification">Company verification</Link><Link className="btn btn-s" href="/contact">Corporate enquiries</Link></p>
  </div>);
}
