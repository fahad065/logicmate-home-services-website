import Link from "next/link";
import { branches, countryOf, type Branch } from "@/data/home";

// City chips: switch which city's services and prices a page shows.
export function CityPicker({ current, basePath, label = "Prices for" }: { current: Branch; basePath: string; label?: string }) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-foreground/50">{label}</span>
      {branches.map((b) => (
        <Link key={b.slug} href={`${basePath}?city=${b.slug}`} scroll={false}
          className={`rounded-xl border px-3.5 py-1.5 text-sm font-medium transition-colors ${b.slug === current.slug ? "border-ink bg-ink text-white" : "border-black/10 bg-white text-ink hover:border-ink"}`}>
          {countryOf(b.country).flag} {b.city}
        </Link>
      ))}
    </div>
  );
}
