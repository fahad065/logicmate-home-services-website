import Link from "next/link";
import { ArrowRight, BadgeCheck, Clock, MessageCircle, Phone, ShieldCheck, Star } from "lucide-react";
import { SafeImg } from "@/components/safe-img";
import { branches, categories, countryOf, defaultBranch, priceOf, services } from "@/data/home";

const reviews = [
  { name: "Fatima S.", city: "Dubai", text: "AC stopped at 9pm in August. Asked in the chat, got the emergency number straight away and a technician was here by 11." },
  { name: "James P.", city: "London", text: "End-of-tenancy clean got our full deposit back. They even re-did one cupboard the agent flagged, free." },
  { name: "Lucía G.", city: "Houston", text: "Clear price before they started, on time, and they cleaned up after. We're on the Complete Care plan now." },
];

export default function HomePage() {
  const b = defaultBranch;
  return (
    <div>
      <section className="relative overflow-hidden bg-ink text-white">
        <SafeImg src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1800&q=60" alt="Sparkwell technician at work" className="absolute inset-0 h-full w-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/30" />
        <div className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-28">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold/50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold">{branches.length} cities · vetted &amp; insured</span>
          <h1 className="font-display max-w-2xl text-balance text-5xl font-bold leading-[1.05] sm:text-6xl">Your home, sorted — today.</h1>
          <p className="mt-5 max-w-xl text-lg text-white/75">Cleaning, AC and heating, plumbing, electrical, pest control and handyman jobs — clear prices, a 2-hour arrival window and a 90-day guarantee.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/book" className="inline-flex items-center gap-2 rounded-xl bg-gold px-7 py-3 text-sm font-bold text-ink hover:bg-gold-dark">Book a service <ArrowRight className="size-4" /></Link>
            <Link href="/services" className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-7 py-3 text-sm font-bold text-white hover:border-gold hover:text-gold">See prices</Link>
          </div>
          <p className="mt-6 flex items-center gap-2 text-sm text-white/60"><MessageCircle className="size-4 text-gold" /> Questions about prices or areas? Ask our chat assistant — any language, any hour.</p>
        </div>
      </section>

      <div className="bg-red-600 text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-3 text-sm sm:px-8">
          <p className="font-semibold">Burst pipe, no power or no AC? We do 24/7 emergency call-outs.</p>
          <Link href="/emergency" className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 font-bold text-red-700"><Phone className="size-4" /> Emergency numbers</Link>
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="mb-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">What do you need?</p>
          <h2 className="font-display mt-2 text-4xl font-bold text-ink">Our services</h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c) => {
            const here = services.filter((s) => s.category === c.id && s.price[b.country] !== undefined);
            const cheapest = here.sort((x, y) => x.price[b.country]! - y.price[b.country]!)[0];
            return (
              <Link key={c.id} href={`/services/${c.id}`} className="group overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm transition-shadow hover:shadow-md">
                <div className="h-36 overflow-hidden"><SafeImg src={c.image} alt={c.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" /></div>
                <div className="p-5">
                  <h3 className="font-display text-xl font-bold text-ink">{c.name}</h3>
                  <p className="mt-1 line-clamp-2 text-sm text-foreground/60">{c.intro}</p>
                  {cheapest && <p className="mt-3 text-sm font-semibold text-ink">from {priceOf({ ...cheapest, from: false }, b)} in {b.city}</p>}
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 md:grid-cols-3">
          {[
            { icon: Clock, title: "2-hour arrival window", text: "We confirm your slot by message and the technician lets you know when they're on the way." },
            { icon: BadgeCheck, title: "Price before work starts", text: "Fixed prices for most jobs. For repairs, you get a quote first — and the call-out fee comes off if you go ahead." },
            { icon: ShieldCheck, title: "90-day guarantee", text: "If something we fixed fails, we come back free. Vetted, insured and licensed for regulated work." },
          ].map((f) => (
            <div key={f.title} className="rounded-2xl border border-black/5 p-6">
              <f.icon className="mb-3 size-7 text-gold-dark" />
              <h3 className="font-display text-xl font-bold text-ink">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-foreground/65">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-6 rounded-3xl bg-ink p-8 text-white md:grid-cols-[3fr_2fr] md:items-center sm:p-10">
          <div>
            <h2 className="font-display text-3xl font-bold">Never think about maintenance again</h2>
            <p className="mt-3 text-white/70">AC or heating servicing, free plumbing and electrical call-outs, pest control and priority booking — one yearly plan.</p>
          </div>
          <Link href="/maintenance-plans" className="inline-flex items-center justify-center gap-2 rounded-xl bg-gold px-7 py-3 text-sm font-bold text-ink hover:bg-gold-dark">See maintenance plans <ArrowRight className="size-4" /></Link>
        </div>
      </section>

      <section className="bg-sand py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="font-display mb-8 text-center text-4xl font-bold text-ink">What customers say</h2>
          <div className="grid gap-5 md:grid-cols-3">
            {reviews.map((r) => (
              <figure key={r.name} className="rounded-2xl bg-white p-6 shadow-sm">
                <div className="mb-3 flex gap-0.5 text-gold">{Array.from({ length: 5 }, (_, i) => <Star key={i} className="size-4 fill-current" />)}</div>
                <blockquote className="text-sm leading-relaxed text-foreground/75">&ldquo;{r.text}&rdquo;</blockquote>
                <figcaption className="mt-4 text-sm font-semibold text-ink">{r.name} · {r.city}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <h2 className="font-display mb-6 text-3xl font-bold text-ink">Where we work</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {branches.map((x) => (
            <Link key={x.slug} href={`/areas#${x.slug}`} className="rounded-2xl border border-black/5 bg-white p-5 hover:border-gold">
              <p className="text-sm text-foreground/55">{countryOf(x.country).flag} {countryOf(x.country).name}</p>
              <p className="font-display text-2xl font-bold text-ink">{x.city}</p>
              <p className="mt-1 line-clamp-2 text-sm text-foreground/60">{x.areas.join(", ")}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
