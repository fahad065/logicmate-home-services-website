import Link from "next/link";
import { Check, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { CityPicker } from "@/components/city-picker";
import { branchOf, countryOf, defaultBranch, money, plans, planTerms } from "@/data/home";
import { one } from "@/lib";

export const metadata = { title: "Maintenance plans — Sparkwell Home Services" };

export default async function PlansPage({ searchParams }: PageProps<"/maintenance-plans">) {
  const sp = await searchParams;
  const b = branchOf(one(sp.city)) ?? defaultBranch;
  return (
    <div>
      <PageHero icon={ShieldCheck} eyebrow="Maintenance plans" title="One yearly plan, no surprises" subtitle="Regular servicing, free call-outs and priority booking for apartments, villas and houses." />
      <section className="mx-auto max-w-5xl px-5 py-10 sm:px-8">
        <CityPicker current={b} basePath="/maintenance-plans" />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {plans.map((p, i) => (
            <article key={p.slug} className={`flex flex-col rounded-2xl p-7 ${i === 1 ? "bg-ink text-white" : "border border-black/5 bg-white"}`}>
              <h2 className="font-display text-2xl font-bold">{p.name}</h2>
              <p className={`mt-2 text-3xl font-bold ${i === 1 ? "text-gold" : "text-ink"}`}>{money(p.price[b.country]!, b.country)}<span className={`text-sm font-normal ${i === 1 ? "text-white/60" : "text-foreground/55"}`}> / year</span></p>
              <ul className={`mt-5 space-y-2 text-sm ${i === 1 ? "text-white/85" : "text-foreground/75"}`}>{p.includes.map((x) => <li key={x} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-gold" /> {x}</li>)}</ul>
              <Link href={`/book?plan=${p.slug}&city=${b.slug}`} className={`mt-auto inline-block rounded-xl px-5 py-2.5 text-center text-sm font-bold ${i === 1 ? "bg-gold text-ink hover:bg-gold-dark" : "bg-ink text-white hover:bg-ink-soft"}`}>Start this plan in {b.city}</Link>
            </article>
          ))}
        </div>
        <p className="mt-6 text-sm text-foreground/60">{planTerms} {countryOf(b.country).taxNote}</p>
      </section>
    </div>
  );
}
