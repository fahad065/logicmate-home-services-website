import Link from "next/link";
import { Clock, Globe2, Mail, MapPin, MessageCircle, Phone, ShieldAlert, Sparkles } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { branches, categories, countryOf } from "@/data/home";

export const metadata = { title: "Areas we cover — Sparkwell Home Services" };

export default function AreasPage() {
  return (
    <div>
      <PageHero icon={MapPin} eyebrow="Areas" title="Areas we cover" subtitle="Six cities. Don't see your area? Send it to us — we often cover nearby neighbourhoods too." />
      <section className="mx-auto max-w-6xl space-y-8 px-5 py-14 sm:px-8">
        {branches.map((b) => {
          const c = countryOf(b.country);
          return (
            <article key={b.slug} id={b.slug} className="scroll-mt-24 rounded-2xl border border-black/5 bg-white p-6 shadow-sm sm:p-8">
              <p className="text-sm text-foreground/55">{c.flag} {c.name} · prices in {c.currency}</p>
              <h2 className="font-display text-3xl font-bold text-ink">Sparkwell {b.city}</h2>
              <div className="mt-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-foreground/50">Areas covered</p>
                <div className="mt-2 flex flex-wrap gap-2">{b.areas.map((a) => <span key={a} className="rounded-full bg-sand px-3 py-1 text-sm text-ink">{a}</span>)}</div>
              </div>
              <div className="mt-5 grid gap-4 text-sm sm:grid-cols-2">
                <div className="flex gap-2"><Clock className="mt-0.5 size-4 shrink-0 text-gold-dark" /><ul>{b.hours.map((h) => <li key={h.days}><span className="text-foreground/60">{h.days}:</span> {h.time}</li>)}<li className="text-xs text-foreground/45">{b.timezone}</li></ul></div>
                <p className="flex gap-2"><ShieldAlert className="mt-0.5 size-4 shrink-0 text-red-600" /> {b.emergency}</p>
                <div className="space-y-1">
                  <p className="flex gap-2"><Phone className="mt-0.5 size-4 shrink-0 text-gold-dark" /> {b.phone}</p>
                  <p className="flex gap-2"><MessageCircle className="mt-0.5 size-4 shrink-0 text-gold-dark" /> WhatsApp {b.whatsapp}</p>
                  <p className="flex gap-2"><Mail className="mt-0.5 size-4 shrink-0 text-gold-dark" /> {b.email}</p>
                </div>
                <div className="space-y-1">
                  <p className="flex gap-2"><MapPin className="mt-0.5 size-4 shrink-0 text-gold-dark" /> <a href={b.mapsUrl} target="_blank" rel="noreferrer" className="hover:underline">{b.address}</a> <span className="text-foreground/50">(office — no walk-ins)</span></p>
                  <p className="flex gap-2"><Globe2 className="mt-0.5 size-4 shrink-0 text-gold-dark" /> {b.languages.join(", ")}</p>
                </div>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">{categories.filter((x) => b.categories.includes(x.id)).map((x) => <Link key={x.id} href={`/services/${x.id}?city=${b.slug}`} className="rounded-xl border border-black/10 px-3 py-1 text-sm font-medium text-ink hover:border-ink">{x.name}</Link>)}</div>
              <ul className="mt-4 space-y-1 text-sm text-foreground/70">{b.extras.map((e) => <li key={e} className="flex gap-2"><Sparkles className="mt-0.5 size-3.5 shrink-0 text-gold-dark" /> {e}</li>)}</ul>
              <Link href={`/book?city=${b.slug}`} className="mt-6 inline-block rounded-xl bg-ink px-5 py-2 text-sm font-bold text-white hover:bg-ink-soft">Book in {b.city}</Link>
            </article>
          );
        })}
      </section>
    </div>
  );
}
