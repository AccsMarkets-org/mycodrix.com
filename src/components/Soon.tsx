import Link from "next/link";
export default function Soon({ title, text }: { title: string; text: string }) {
  return (<section className="wrap py-24"><p className="kick">Coming soon</p><h1 className="h-serif mt-3 max-w-3xl text-5xl md:text-6xl">{title}</h1>
    <p className="mt-6 max-w-xl text-lg text-mut">{text}</p><div className="mt-8 flex gap-3"><Link className="btn btn-p" href="/contact">Contact us</Link><Link className="btn btn-s" href="/">Home</Link></div></section>);
}
