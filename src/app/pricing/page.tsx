import { meta } from "@/lib/seo";
import { PricingCards, PricingTerms, ComparisonTable } from "@/components/Pricing";
import PlanFinder from "@/components/PlanFinder";
export const metadata = meta({ title: "SEO pricing and packages", description: "Transparent SEO packages from $500/month with clear limits, exclusions and terms.", path: "/pricing" });
export default function Pricing() {
  return (<div className="wrap py-16">
    <p className="kick">Pricing</p><h1 className="h-serif mt-2 max-w-3xl text-5xl md:text-6xl">Clear packages, clear limits.</h1>
    <p className="mt-4 max-w-2xl text-lg text-mut">Proposed default packages. Checkout is not yet active; choose a package to start a conversation or request a proposal.</p>
    <div className="mt-10"><PricingCards /></div>
    <h2 className="h-serif mb-4 mt-16 text-3xl">Compare packages</h2><ComparisonTable />
    <h2 className="h-serif mb-4 mt-16 text-3xl">Which package fits?</h2><div className="max-w-xl"><PlanFinder /></div>
    <h2 className="h-serif mb-4 mt-16 text-3xl">Terms that apply to all packages</h2><PricingTerms />
  </div>);
}
