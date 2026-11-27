import Link from "next/link";
import { Mail, MapPin, Sparkles } from "lucide-react";
import { FaFacebook, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { branches, categories, countryOf } from "@/data/home";

export function Footer() {
  return (
    <footer className="bg-ink text-white/80">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-4">
        <div>
          <div className="mb-3 flex items-center gap-2.5">
            <span className="flex size-8 items-center justify-center rounded-lg bg-gold text-ink"><Sparkles className="size-4" /></span>
            <span className="font-display text-xl font-bold text-white">Sparkwell</span>
          </div>
          <p className="text-sm leading-relaxed text-white/55">Vetted, insured technicians and cleaners in {branches.length} cities. Clear prices, a 2-hour arrival window and a 90-day guarantee on our work.</p>
          <div className="mt-4 flex gap-3">
            <a href="#" aria-label="Instagram" className="text-white/55 hover:text-gold"><FaInstagram className="size-5" /></a>
            <a href="#" aria-label="Facebook" className="text-white/55 hover:text-gold"><FaFacebook className="size-5" /></a>
            <a href="#" aria-label="WhatsApp" className="text-white/55 hover:text-gold"><FaWhatsapp className="size-5" /></a>
          </div>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gold">Services</h4>
          <ul className="space-y-2 text-sm">{categories.map((c) => <li key={c.id}><Link href={`/services/${c.id}`} className="hover:text-gold">{c.name}</Link></li>)}</ul>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gold">Cities</h4>
          <ul className="space-y-2 text-sm">{branches.map((b) => <li key={b.slug}><Link href={`/areas#${b.slug}`} className="flex items-center gap-2 hover:text-gold"><MapPin className="size-4 shrink-0 text-gold" />{b.city}, {countryOf(b.country).name}</Link></li>)}</ul>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gold">Bookings</h4>
          <p className="flex items-center gap-2 text-sm"><Mail className="size-4 text-gold" /> book@sparkwell.example</p>
          <p className="mt-3 text-xs leading-relaxed text-white/45">Prices are a guide; repairs are always quoted before work starts. Emergency call-outs carry an after-hours fee.</p>
          <ul className="mt-3 space-y-1 text-sm">
            <li><Link href="/maintenance-plans" className="hover:text-gold">Maintenance plans</Link></li>
            <li><Link href="/about" className="hover:text-gold">About us</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/35">© {new Date().getFullYear()} Sparkwell Home Services. Demo site for illustrative purposes — not a real business.</div>
    </footer>
  );
}
