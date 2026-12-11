import { meta } from "@/lib/seo";
import { company } from "@/content/company";
export const metadata = meta({ title: "Company verification", description: "How to verify CODRIX LTD on the official UK company register.", path: "/company/verification" });
export default function Verify() {
  return (<div className="wrap py-16"><p className="kick">Company verification</p><h1 className="h-serif mt-2 max-w-3xl text-5xl md:text-6xl">Verify us independently.</h1>
    <p className="mt-5 max-w-2xl text-lg text-mut">Don&apos;t take our word for it: the UK public register is the authority for company details. Compare what is shown here with the official record.</p>
    <dl className="mt-10 border-t border-ink">{[["Legal name", company.legalName], ["Company number", company.registrationNumber], ["Incorporated", `${company.incorporationDate} (${company.jurisdiction})`], ["Registered office", company.registeredOffice.join(", ")]].map(([k, v]) => <div key={k} className="grid gap-1 border-b border-ink/40 py-3 md:grid-cols-[240px_1fr]"><dt className="font-semibold">{k}</dt><dd>{v}</dd></div>)}</dl>
    <ul className="mt-8 space-y-2"><li><a className="underline" href={company.registryUrl} rel="noopener noreferrer">Official company record (Companies House)</a></li><li><a className="underline" href={company.filingHistoryUrl} rel="noopener noreferrer">Filing history</a></li></ul>
    <p className="mt-8 max-w-2xl text-sm text-mut">Status: {company.registrationVerified ? "details match the certificate of incorporation held by the company. You can independently confirm them on the official register using the links above." : "details are awaiting confirmation against the official register by the company owner."} Companies House registration is not an endorsement by the UK Government.</p></div>);
}
