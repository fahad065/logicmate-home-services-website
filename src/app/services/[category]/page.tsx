import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarCheck, Clock, Info, ShieldCheck } from "lucide-react";
import { CityPicker } from "@/components/city-picker";
import { SafeImg } from "@/components/safe-img";
import { branchOf, branches, categories, categoryOf, countryOf, defaultBranch, money, priceOf, servicesAt } from "@/data/home";
import { one } from "@/lib";

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.id }));
}

export async function generateMetadata({ params }: PageProps<"/services/[category]">) {
  const { category } = await params;
  const c = categoryOf(category);
  return { title: c ? `${c.name} — Sparkwell Home Services` : "Services — Sparkwell Home Services" };
}

export default async function CategoryPage({ params, searchParams }: PageProps<"/services/[category]">) {
  const { category } = await params;
  const c = categoryOf(category);
  if (!c) notFound();
  const sp = await searchParams;
  const b = branchOf(one(sp.city)) ?? defaultBranch;
  const country = countryOf(b.country);
  const list = servicesAt(b).filter((s) => s.category === c.id);
  const offeredIn = branches.filter((x) => servicesAt(x).some((s) => s.category === c.id)).map((x) => x.city);

  return (
    <div>
      <section className="relative overflow-hidden bg-ink text-white">
        <SafeImg src={c.image} alt={c.name} className="absolute inset-0 h-full w-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/40" />
        <div className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <Link href={`/services?city=${b.slug}`} className="text-sm text-white/60 hover:text-gold">← All services</Link>
          <h1 className="font-display mt-3 text-5xl font-bold">{c.name}</h1>
          <p className="mt-4 max-w-2xl text-white/75">{c.intro}</p>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
        <CityPicker current={b} basePath={`/services/${c.id}`} />
        {list.length === 0 ? (
          <p className="mx-auto mt-8 max-w-2xl rounded-xl bg-sand px-4 py-3 text-center text-sm text-foreground/70">{c.name} isn&apos;t offered in {b.city}. Available in {offeredIn.join(", ")}.</p>
        ) : (
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {list.map((s) => (
              <article key={s.slug} id={s.slug} className="flex scroll-mt-24 flex-col rounded-2xl border border-black/5 bg-white p-6 shadow-sm">
                <div className="flex items-start justify-between gap-4">
                  <h2 className="font-display text-xl font-bold text-ink">{s.name}</h2>
                  <span className="shrink-0 text-right font-semibold text-ink">{priceOf(s, b)}<span className="block text-xs font-normal text-foreground/55">{s.unit}</span></span>
                </div>
                <p className="mt-2 flex items-center gap-1.5 text-sm text-foreground/55"><Clock className="size-3.5" /> {s.duration}</p>
                <p className="mt-3 text-sm leading-relaxed text-foreground/70">{s.includes}</p>
                {s.addOn?.price[b.country] && <p className="mt-2 text-sm text-foreground/70">+{money(s.addOn.price[b.country]!, b.country)} {s.addOn.text}.</p>}
                {s.note && <p className="mt-3 flex gap-2 rounded-lg bg-sand px-3 py-2 text-xs text-foreground/70"><Info className="mt-0.5 size-3.5 shrink-0 text-gold-dark" /> {s.note}</p>}
                <div className="mt-auto pt-5">
                  <Link href={`/book?service=${s.slug}&city=${b.slug}`} className="inline-flex items-center gap-2 rounded-xl bg-gold px-5 py-2 text-sm font-bold text-ink hover:bg-gold-dark"><CalendarCheck className="size-4" /> Book in {b.city}</Link>
                </div>
              </article>
            ))}
          </div>
        )}
        <p className="mt-8 flex gap-2 text-sm text-foreground/60"><ShieldCheck className="mt-0.5 size-4 shrink-0 text-gold-dark" /> {country.licensing}. {country.taxNote} All work guaranteed for 90 days.</p>
      </section>
    </div>
  );
}
