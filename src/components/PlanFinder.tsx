"use client";
import { useState } from "react";
import Link from "next/link";
const qs = [
  ["How large is your website?", ["Under 25 pages", "25–150 pages", "150+ pages"]],
  ["How competitive is your market?", ["Local / niche", "Regional", "National or international"]],
  ["Do you publish content regularly?", ["Not yet", "Occasionally", "Frequently"]],
] as const;
// Transparent rule-based recommendation: sum of answer indexes -> plan. Not a guarantee of outcome.
const plan = (s: number) => (s <= 1 ? "essential" : s <= 3 ? "growth" : s <= 5 ? "scale" : "authority");
export default function PlanFinder() {
  const [a, setA] = useState<number[]>([]);
  const done = a.length === qs.length;
  const rec = done ? plan(a.reduce((x, y) => x + y, 0)) : null;
  return (
    <div className="border border-ink p-6" aria-live="polite">
      {!done ? (<>
        <p className="kick mb-1">Question {a.length + 1} of {qs.length}</p>
        <h3 className="h-serif mb-4 text-2xl">{qs[a.length][0]}</h3>
        <div className="flex flex-wrap gap-2">{qs[a.length][1].map((o, i) => <button key={o} className="btn btn-s" onClick={() => setA([...a, i])}>{o}</button>)}</div>
      </>) : (<>
        <p className="kick mb-1">Suggested starting point</p>
        <h3 className="h-serif mb-2 text-3xl capitalize">{rec}</h3>
        <p className="mb-4 text-sm text-mut">A starting suggestion based on your answers only; we confirm scope after an audit. It is not a prediction of results.</p>
        <Link className="btn btn-p mr-2" href={`/pricing#${rec}`}>See {rec}</Link><button className="btn btn-s" onClick={() => setA([])}>Start over</button>
      </>)}
    </div>
  );
}
