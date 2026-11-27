import Link from "next/link";
import { ArrowRight, Wrench } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { CityPicker } from "@/components/city-picker";
import { branchOf, categories, defaultBranch, priceOf, servicesAt } from "@/data/home";
import { one } from "@/lib";

export const metadata = { title: "Services & prices — Sparkwell Home Services" };

export default async function ServicesPage({ searchParams }: PageProps<"/services">) {
  const sp = await searchParams;
  const b = branchOf(one(sp.city)) ?? defaultBranch;
  const here = servicesAt(b);
  return (
    <div>
      <PageHero icon={Wrench} eyebrow="Services & prices" title="Every service, every price" subtitle="Pick your city to see local prices. Repairs are always quoted before any extra work starts." />
      <section className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
        <CityPicker current={b} basePath="/services" />
        <div className="mt-10 space-y-10">
          {categories.map((c) => {
            const list = here.filter((s) => s.category === c.id);
            return (
              <div key={c.id}>
                <div className="mb-3 flex flex-wrap items-end justify-between gap-3 border-b border-black/10 pb-3">
                  <h2 className="font-display text-2xl font-bold text-ink">{c.name}</h2>
                  {list.length > 0 && <Link href={`/services/${c.id}?city=${b.slug}`} className="inline-flex items-center gap-1 text-sm font-bold text-ink hover:text-gold-dark">Details <ArrowRight className="size-4" /></Link>}
                </div>
                {list.length === 0 ? (
                  <p className="rounded-xl bg-sand px-4 py-3 text-sm text-foreground/70">Not offered in {b.city}. <Link href="/areas" className="font-semibold underline">See which cities offer it</Link>.</p>
                ) : (
                  <ul className="divide-y divide-black/5">
                    {list.map((s) => (
                      <li key={s.slug} className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between">
                        <div className="min-w-0"><p className="font-semibold text-ink">{s.name}</p><p className="text-sm text-foreground/55">{s.unit}</p></div>
                        <div className="flex shrink-0 items-center gap-4">
                          <span className="font-semibold text-ink">{priceOf(s, b)}</span>
                          <Link href={`/book?service=${s.slug}&city=${b.slug}`} className="rounded-xl bg-ink px-4 py-1.5 text-xs font-bold text-white hover:bg-ink-soft">Book</Link>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
