"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { categories, services } from "@/content/services";

const links = [["Pricing", "/pricing"], ["Free Tools", "/tools"], ["Resources", "/resources"], ["Company", "/company"], ["Contact", "/contact"]];

export default function Header() {
  const [mobile, setMobile] = useState(false);
  const [mega, setMega] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") { setMega(false); setMobile(false); } };
    const out = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setMega(false); };
    document.addEventListener("keydown", esc); document.addEventListener("mousedown", out);
    return () => { document.removeEventListener("keydown", esc); document.removeEventListener("mousedown", out); };
  }, []);
  const close = () => { setMega(false); setMobile(false); };
  return (
    <header className="sticky top-0 z-30 border-b border-ink bg-bg" ref={ref}>
      <div className="wrap flex h-[72px] items-center gap-8">
        <Link href="/" className="flex items-center gap-2.5 font-extrabold tracking-[.2em]" onClick={close}>
          <Image src="/symbol.svg" alt="" width={28} height={28} className="brightness-0" />CODRIX
        </Link>
        <nav id="primary-nav" aria-label="Primary" className={`${mobile ? "block" : "hidden"} whitespace-nowrap absolute left-0 right-0 top-[72px] border-b border-ink bg-bg px-5 py-4 lg:static lg:block lg:border-0 lg:p-0`}>
          <ul className="flex flex-col gap-4 text-sm lg:flex-row lg:items-center lg:gap-6">
            <li><button aria-expanded={mega} aria-controls="mega" onClick={() => setMega(!mega)} className="hover:underline underline-offset-8">Services ▾</button></li>
            <li><Link href="/industries" onClick={close} className="hover:underline underline-offset-8">Industries</Link></li>
            {links.map(([n, h]) => <li key={h}><Link href={h} onClick={close} className="hover:underline underline-offset-8">{n}</Link></li>)}
            <li className="flex flex-col gap-2 lg:hidden"><Link className="btn btn-s text-center" href="/login" onClick={close}>Client Login</Link><Link className="btn btn-p text-center" href="/free-seo-audit" onClick={close}>Get Free SEO Audit</Link></li>
          </ul>
        </nav>
        <span className="flex-1" />
        <Link href="/login" className="btn btn-s hidden !py-2 text-sm lg:inline-block">Client Login</Link>
        <Link href="/free-seo-audit" className="btn btn-s hidden !py-2 text-sm lg:inline-block">Get Free SEO Audit</Link>
        <Link href="/pricing" className="btn btn-p hidden !py-2 text-sm lg:inline-block">Get Started</Link>
        <button className="border border-ink px-3 py-2 text-sm lg:hidden" aria-expanded={mobile} aria-controls="primary-nav" onClick={() => setMobile(!mobile)}>Menu</button>
      </div>
      {mega && (
        <div id="mega" className="absolute left-0 right-0 top-[72px] hidden border-b border-ink bg-bg shadow-xl lg:block">
          <div className="wrap grid grid-cols-5 gap-8 py-8">
            {categories.map((c) => (
              <div key={c}><p className="kick mb-3">{c}</p>
                <ul className="space-y-1.5 text-sm">
                  {services.filter((s) => s.category === c && s.published).map((s) => <li key={s.slug}><Link className="hover:underline" href={`/services/${s.slug}`} onClick={close}>{s.name}</Link></li>)}
                </ul></div>))}
          </div>
          <div className="wrap pb-6 text-sm"><Link href="/services" onClick={close} className="font-semibold underline underline-offset-4">View all services →</Link></div>
        </div>)}
    </header>
  );
}
