import { meta } from "@/lib/seo";
import { company } from "@/content/company";
export const metadata = meta({ title: "Contact", description: "Contact CODRIX about SEO, digital marketing and proposals.", path: "/contact" });
export default function Contact() {
  return (<div className="wrap py-16"><p className="kick">Contact</p><h1 className="h-serif mt-2 text-5xl md:text-6xl">Talk to CODRIX</h1>
    <p className="mt-5 max-w-xl text-lg text-mut">The online enquiry form is not connected yet (Phase 3). For now, contact us by phone.</p>
    <p className="mt-6 text-2xl">{company.contactPhone && <a className="h-serif underline" href={`tel:${company.contactPhone}`}>{company.contactPhone}</a>}</p>
    <p className="mt-6 max-w-xl text-sm text-mut">Our registered office ({company.registeredOffice.join(", ")}) is for legal notices and is not a walk-in office.</p></div>);
}
