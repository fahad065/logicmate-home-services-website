import { ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { countries, faqs, policies } from "@/data/home";

export const metadata = { title: "Guarantee, policies & FAQ — Sparkwell Home Services" };

export default function PoliciesPage() {
  return (
    <div>
      <PageHero icon={ShieldCheck} eyebrow="Peace of mind" title="Guarantee, policies & FAQ" subtitle="How bookings, call-out fees, cancellations, payment and our 90-day guarantee work." />
      <section className="mx-auto max-w-4xl px-5 py-14 sm:px-8">
        <div className="grid gap-4 md:grid-cols-2">
          {policies.map((p) => (
            <div key={p.title} className="rounded-2xl border border-black/5 bg-white p-5">
              <h2 className="font-semibold text-ink">{p.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-foreground/70">{p.body}</p>
            </div>
          ))}
        </div>
        <h2 className="font-display mt-14 text-2xl font-bold text-ink">Licensing &amp; payment by country</h2>
        <div className="mt-5 overflow-x-auto rounded-2xl border border-black/5 bg-white">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="bg-ink text-white"><tr><th className="px-4 py-3">Country</th><th className="px-4 py-3">Licensing</th><th className="px-4 py-3">Payment</th></tr></thead>
            <tbody>{countries.map((c) => <tr key={c.code} className="border-t border-black/5 align-top"><td className="px-4 py-3 font-semibold text-ink">{c.flag} {c.name}</td><td className="px-4 py-3 text-foreground/70">{c.licensing}</td><td className="px-4 py-3 text-foreground/70">{c.payment}. {c.taxNote}</td></tr>)}</tbody>
          </table>
        </div>
        <h2 className="font-display mt-14 text-2xl font-bold text-ink">Frequently asked</h2>
        <div className="mt-5 divide-y divide-black/10 rounded-2xl border border-black/5 bg-white">
          {faqs.map((f) => (
            <details key={f.title} className="group p-5">
              <summary className="cursor-pointer list-none font-semibold text-ink marker:hidden">{f.title}<span className="float-right text-gold-dark transition-transform group-open:rotate-45">+</span></summary>
              <p className="mt-3 text-sm leading-relaxed text-foreground/70">{f.body}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
