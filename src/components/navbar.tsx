"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, Sparkles, X } from "lucide-react";

const NAV_LINKS = [
  { href: "/services", label: "Services & prices" },
  { href: "/maintenance-plans", label: "Maintenance plans" },
  { href: "/areas", label: "Areas we cover" },
  { href: "/emergency", label: "Emergency" },
  { href: "/policies", label: "Guarantee & FAQ" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const active = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8">
        <Link href="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="flex size-9 items-center justify-center rounded-xl bg-gold text-ink"><Sparkles className="size-5" /></span>
          <span className="leading-none">
            <span className="font-display block text-xl font-bold">Sparkwell</span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-gold">Home Services</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((l) => (
            <Link key={l.href} href={l.href} className={`text-sm font-medium transition-colors ${active(l.href) ? "text-gold" : l.href === "/emergency" ? "text-red-300 hover:text-gold" : "text-white/75 hover:text-gold"}`}>{l.label}</Link>
          ))}
        </nav>
        <Link href="/book" className="hidden rounded-xl bg-gold px-5 py-2 text-sm font-bold text-ink transition-colors hover:bg-gold-dark lg:block">Book a service</Link>
        <button className="lg:hidden" onClick={() => setOpen((o) => !o)} aria-label="Toggle menu">{open ? <X className="size-6" /> : <Menu className="size-6" />}</button>
      </div>
      {open && (
        <div className="border-t border-white/10 bg-ink px-5 py-4 lg:hidden">
          <nav className="flex flex-col gap-3.5">
            {NAV_LINKS.map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className={`text-base font-medium ${active(l.href) ? "text-gold" : "text-white/85"}`}>{l.label}</Link>
            ))}
            <Link href="/book" onClick={() => setOpen(false)} className="mt-2 rounded-xl bg-gold px-5 py-2.5 text-center text-sm font-bold text-ink">Book a service</Link>
          </nav>
        </div>
      )}
    </header>
  );
}
