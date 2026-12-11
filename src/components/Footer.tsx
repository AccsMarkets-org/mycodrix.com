import Link from "next/link";
import Image from "next/image";
import { company } from "@/content/company";
const cols: [string, [string, string][]][] = [
  ["Services", [["All services", "/services"], ["SEO", "/services/seo"], ["AI Search", "/services/generative-engine-optimization"], ["Pricing", "/pricing"]]],
  ["Company", [["Company profile", "/company"], ["Company verification", "/company/verification"], ["Contact", "/contact"]]],
  ["Legal", [["Legal centre (drafts)", "/legal"], ["Privacy", "/legal/privacy"], ["Cookies", "/legal/cookies"], ["Refunds", "/legal/refunds"]]],
];
export default function Footer() {
  return (
    <footer className="border-t border-ink py-14 text-sm">
      <div className="wrap grid gap-8 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div><Link href="/" className="flex items-center gap-2.5 font-extrabold tracking-[.2em]"><Image src="/symbol.svg" alt="" width={28} height={28} className="brightness-0" />CODRIX</Link>
          <p className="mt-3 max-w-xs">{company.tagline}</p></div>
        {cols.map(([h, ls]) => <div key={h}><h2 className="mb-2 font-bold">{h}</h2><ul>{ls.map(([n, p]) => <li key={p} className="py-0.5"><Link className="hover:underline" href={p}>{n}</Link></li>)}</ul></div>)}
      </div>
      <div className="wrap mt-9 border-t border-ink pt-5 text-[12.5px] text-mut">
        <p>{company.legalName} · Company number {company.registrationNumber} · Registered office: {company.registeredOffice.join(", ")}. The registered office is not a customer-facing office.</p>
        <p className="mt-2">Rankings, traffic, leads and revenue are never guaranteed. © {company.legalName}.</p>
      </div>
    </footer>
  );
}
