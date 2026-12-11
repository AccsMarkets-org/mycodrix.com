// Admin-configurable in Phase 3. Anything not confirmed by the owner is null and is never rendered as fact.
export const company = {
  brand: "CODRIX",
  legalName: "CODRIX LTD",
  domain: "mycodrix.com",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://mycodrix.com",
  tagline: "Engineered for Digital Growth.",
  registrationNumber: "17415775",
  registrationVerified: true, // confirmed from the certificate of incorporation supplied by the owner (file copy)
  incorporationDate: "24 August 2026",
  jurisdiction: "England and Wales",
  companyType: "Private company limited by shares",
  registeredOffice: ["Office 1667", "85 Dunstall Hill", "Wolverhampton", "United Kingdom", "WV6 0SR"],
  sicCodes: [
    { code: "62012", label: "Business and domestic software development" },
    { code: "62020", label: "Information technology consultancy activities" },
  ],
  registryUrl: "https://find-and-update.company-information.service.gov.uk/company/17415775",
  filingHistoryUrl: "https://find-and-update.company-information.service.gov.uk/company/17415775/filing-history",
  contactEmail: null as string | null,
  contactPhone: "+971544145836" as string | null, // supplied by owner
  ownerName: "Mehak Mehak" as string | null, // director name as filed (public register). Home address and date of birth must never be published.
  privacyContact: null as string | null,
  vatNumber: null as string | null,
  announcement: null as string | null,
};
export const indexable = process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true"; // stays false until launch approval
