import { MessageCircle, Phone, ShieldAlert } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { branches } from "@/data/home";

export const metadata = { title: "Emergency call-outs — Sparkwell Home Services" };

export default function EmergencyPage() {
  return (
    <div>
      <PageHero icon={ShieldAlert} eyebrow="24/7" title="Emergency call-outs" subtitle="Burst pipe, major leak, no power, no heat in winter or no AC in summer — call us, don't wait for a reply online." />
      <section className="mx-auto max-w-5xl px-5 py-12 sm:px-8">
        <div className="rounded-2xl border-2 border-red-600 bg-red-50 p-5 text-sm text-red-900">
          <p className="font-bold">If you smell gas, leave the property, don&apos;t use switches or flames, and call your local gas emergency number first.</p>
          <p className="mt-1">For a burst pipe, turn off the water at the main valve if you can do it safely. For electrical sparks or burning smells, switch off at the main board only if it&apos;s safe — never touch wet electrics.</p>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {branches.map((b) => (
            <article key={b.slug} className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm">
              <h2 className="font-display text-2xl font-bold text-ink">{b.city}</h2>
              <p className="mt-2 text-sm text-foreground/70">{b.emergency}</p>
              <a href={`tel:${b.phone.replace(/[^+\d]/g, "")}`} className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-red-700"><Phone className="size-4" /> {b.phone}</a>
              <p className="mt-2 flex items-center justify-center gap-1.5 text-sm text-foreground/60"><MessageCircle className="size-4" /> WhatsApp {b.whatsapp}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
