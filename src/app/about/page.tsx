import Link from "next/link";
import { HeartHandshake, Leaf, Sparkles, Users } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { SafeImg } from "@/components/safe-img";
import { branches } from "@/data/home";

export const metadata = { title: "About — Sparkwell Home Services" };

const timeline = [
  { year: "2014", text: "Sparkwell starts as a three-person cleaning team in Dubai." },
  { year: "2017", text: "AC, plumbing and electrical join the menu; Abu Dhabi opens." },
  { year: "2019", text: "London — our first city outside the UAE, with Gas Safe heating engineers." },
  { year: "2022", text: "Houston and Toronto open; maintenance plans launch." },
  { year: "2024", text: "Sydney joins, and every city offers 24/7 emergency call-outs." },
];

export default function AboutPage() {
  return (
    <div>
      <PageHero icon={Sparkles} eyebrow="Our story" title="About Sparkwell" subtitle="Turning up on time, pricing honestly and fixing it properly the first time." />
      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-2 md:items-center">
        <div>
          <h2 className="font-display text-3xl font-bold text-ink">{branches.length} cities, one standard</h2>
          <p className="mt-4 leading-relaxed text-foreground/70">We started cleaning apartments in Dubai with one promise: tell the customer the price before starting, and come back free if anything isn&apos;t right. Today our teams fix ACs, boilers, leaks and wiring in six cities — and the promise is the same.</p>
          <p className="mt-3 leading-relaxed text-foreground/70">Every technician and cleaner is background-checked, trained and insured, and regulated work is only done by licensed staff.</p>
        </div>
        <SafeImg src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1200&q=60" alt="Sparkwell technician" className="h-80 w-full rounded-2xl object-cover" />
      </section>
      <section className="bg-white py-14">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 sm:px-8 md:grid-cols-3">
          {[
            { icon: HeartHandshake, title: "Respect your home", text: "Shoe covers, dust sheets and a tidy-up before we leave — every time." },
            { icon: Leaf, title: "Safer products", text: "Approved pest treatments and eco cleaning products on request." },
            { icon: Users, title: "Fair to our team", text: "Proper wages, training and insurance — people who stay are people who care." },
          ].map((v) => (
            <div key={v.title} className="rounded-2xl border border-black/5 p-6">
              <v.icon className="size-7 text-gold-dark" />
              <h3 className="font-display mt-3 text-xl font-bold text-ink">{v.title}</h3>
              <p className="mt-2 text-sm text-foreground/65">{v.text}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-4xl px-5 py-14 sm:px-8">
        <h2 className="font-display text-3xl font-bold text-ink">Our journey</h2>
        <ol className="mt-6 space-y-4 border-l-2 border-gold/60 pl-6">{timeline.map((t) => <li key={t.year}><p className="font-display text-xl font-bold text-gold-dark">{t.year}</p><p className="text-foreground/70">{t.text}</p></li>)}</ol>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/services" className="rounded-xl bg-ink px-6 py-2.5 text-sm font-bold text-white hover:bg-ink-soft">See services</Link>
          <Link href="/areas" className="rounded-xl border border-black/15 px-6 py-2.5 text-sm font-bold text-ink hover:border-ink">Areas we cover</Link>
        </div>
      </section>
    </div>
  );
}
