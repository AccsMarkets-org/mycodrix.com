import Link from "next/link";
import { plans, currency, pricingTerms } from "@/content/pricing";
const fmt = (n: number) => new Intl.NumberFormat("en-US", { style: "currency", currency, maximumFractionDigits: 0 }).format(n);

export function PricingCards({ compact = false }: { compact?: boolean }) {
  const list = compact ? plans.filter((p) => p.id !== "enterprise") : plans;
  return (
    <div className={`grid border border-ink ${compact ? "md:grid-cols-4" : "md:grid-cols-2 lg:grid-cols-5"}`}>
      {list.map((p) => (
        <div key={p.id} className={`flex flex-col border-b border-ink p-7 md:border-r last:border-r-0 ${p.featured ? "bg-ink text-white" : ""}`}>
          <h3 className="kick">{p.name}</h3>
          <p className="h-serif my-3 text-5xl">{p.monthly ? fmt(p.monthly) : "Custom"}{p.monthly && <small className="font-sans text-sm opacity-60">/mo</small>}</p>
          <p className="text-sm opacity-80">{p.blurb}</p>
          <ul className="my-5 flex-1 text-sm">{(compact ? p.features.slice(0, 4) : p.features).map((f) => <li key={f} className="border-t border-current/30 py-1.5">{f}</li>)}</ul>
          <Link href={p.monthly ? `/pricing#${p.id}` : "/contact"} className={`btn text-center ${p.featured ? "bg-white text-ink" : "btn-s"}`}>{p.monthly ? `Choose ${p.name}` : "Request a quote"}</Link>
        </div>))}
    </div>
  );
}
export function PricingTerms() {
  return <ul className="list-disc space-y-1 pl-5 text-sm text-mut">{pricingTerms.map((t) => <li key={t}>{t}</li>)}</ul>;
}
export function ComparisonTable() {
  const rows: [string, (p: (typeof plans)[number]) => string][] = [
    ["Monthly price", (p) => (p.monthly ? fmt(p.monthly) : "Custom quote")],
    ["Tracked keywords", (p) => (p.keywords ? `Up to ${p.keywords}` : "Custom")],
    ["Pages optimized / month", (p) => (p.pages ? `Up to ${p.pages}` : "Custom")],
    ["SEO articles / month", (p) => (p.monthly ? (p.articles ? String(p.articles) : "—") : "Custom")],
    ["Reporting", (p) => p.reporting],
  ];
  return (
    <div className="overflow-x-auto border border-ink">
      <table className="w-full min-w-[640px] text-left text-sm">
        <caption className="sr-only">Package comparison</caption>
        <thead><tr className="border-b border-ink"><th scope="col" className="p-3">Feature</th>{plans.map((p) => <th scope="col" key={p.id} className="p-3">{p.name}</th>)}</tr></thead>
        <tbody>{rows.map(([l, f]) => <tr key={l} className="border-b border-ink/30"><th scope="row" className="p-3 font-semibold">{l}</th>{plans.map((p) => <td key={p.id} className="p-3">{f(p)}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}
