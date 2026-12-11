// Proposed defaults from the owner's brief. All values are editable in the Phase 3 admin and remain DRAFT until approved.
export type Plan = {
  id: string; name: string; monthly: number | null; blurb: string;
  keywords: number | null; pages: number | null; articles: number; reporting: string;
  features: string[]; featured?: boolean;
};
export const currency = "USD";
export const plans: Plan[] = [
  { id: "essential", name: "Essential", monthly: 500, blurb: "For small and local businesses starting structured SEO.", keywords: 25, pages: 5, articles: 0, reporting: "Monthly",
    features: ["SEO audit", "Up to 25 tracked keywords", "Up to 5 pages optimized monthly", "Basic technical SEO", "Basic local SEO", "Two competitor reviews", "Monthly performance report", "Client dashboard", "Shared support"] },
  { id: "growth", name: "Growth", monthly: 999, blurb: "For businesses ready to add content and AI-search work.", keywords: 75, pages: 10, articles: 2, reporting: "Monthly", featured: true,
    features: ["Everything applicable from Essential", "Up to 75 tracked keywords", "Up to 10 pages optimized monthly", "Two SEO articles monthly", "Advanced technical SEO", "Local SEO", "Three competitor reviews", "Basic AI search optimization", "Monthly reporting"] },
  { id: "scale", name: "Scale", monthly: 1999, blurb: "For competitive markets needing deeper coverage.", keywords: 150, pages: 20, articles: 4, reporting: "Biweekly",
    features: ["Up to 150 tracked keywords", "Up to 20 pages optimized monthly", "Four SEO articles monthly", "Advanced technical SEO", "Five competitor reviews", "Advanced AI search optimization", "Biweekly reporting", "Dedicated account manager"] },
  { id: "authority", name: "Authority", monthly: 3499, blurb: "For large sites and multi-market programmes.", keywords: 300, pages: 40, articles: 8, reporting: "Weekly",
    features: ["Up to 300 tracked keywords", "Up to 40 pages optimized monthly", "Eight SEO articles monthly", "Comprehensive technical SEO", "Ten competitor reviews", "Advanced AI search optimization", "Weekly reporting", "Dedicated account manager"] },
  { id: "enterprise", name: "Enterprise", monthly: null, blurb: "Custom scope, governance and reporting.", keywords: null, pages: null, articles: 0, reporting: "Custom",
    features: ["Scope defined with you", "Custom quote", "Contract terms agreed in writing"] },
];
export const pricingTerms = [
  "Prices are proposed defaults in USD, exclusive of taxes (VAT or sales tax is calculated at checkout where applicable).",
  "Third-party costs (tools, ad spend, licences, stock assets, development work) are not included unless stated.",
  "Deliverable limits are monthly maximums; unused allowances do not carry over unless agreed.",
  "Implementation on your website depends on access and approvals from you or your developers.",
  "No guarantee of rankings, traffic, leads, sales, revenue or inclusion in AI-generated answers.",
  "Quarterly and annual billing, discounts, setup fees and cancellation terms are not yet defined and are not offered.",
];
