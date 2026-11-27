"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { CalendarCheck } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Field } from "@/components/field";
import { Success } from "@/components/success";
import { branchOf, branches, categories, defaultBranch, plans, priceOf, serviceOf, servicesAt } from "@/data/home";

export function BookingForm() {
  const params = useSearchParams();
  const pre = serviceOf(params.get("service"));
  const prePlan = plans.find((p) => p.slug === params.get("plan"));
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [photos, setPhotos] = useState<string[]>([]);
  const [form, setForm] = useState({
    city: branchOf(params.get("city"))?.slug ?? defaultBranch.slug,
    service: prePlan ? `plan:${prePlan.slug}` : pre?.slug ?? "",
    area: "", address: "", date: "", window: "8–10 am", name: "", phone: "", email: "", details: "", access: "home",
  });
  const set = <K extends keyof typeof form>(k: K, v: (typeof form)[K]) => setForm((f) => ({ ...f, [k]: v }));
  const b = branchOf(form.city) ?? defaultBranch;
  const offered = servicesAt(b);
  const chosen = serviceOf(form.service);
  const chosenPlan = plans.find((p) => `plan:${p.slug}` === form.service);

  function changeCity(slug: string) {
    const nb = branchOf(slug) ?? defaultBranch;
    setForm((f) => ({ ...f, city: nb.slug, service: f.service.startsWith("plan:") || servicesAt(nb).some((s) => s.slug === f.service) ? f.service : "", area: "" }));
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    // Demo site — no backend. Simulates a network round trip only.
    await new Promise((r) => setTimeout(r, 900));
    setSubmitting(false);
    setDone(true);
  }

  if (done) {
    return (
      <Success title="Booking request sent" onReset={() => { setDone(false); setPhotos([]); }} resetLabel="Book another service">
        Thanks, {form.name.split(" ")[0] || "there"} — your request{chosen ? <> for <strong>{chosen.name}</strong></> : chosenPlan ? <> for the <strong>{chosenPlan.name}</strong> plan</> : ""} in {form.area || b.city} is with our {b.city} team.
        We&apos;ll message {form.phone || "you"} to confirm a 2-hour arrival window{chosen?.category === "pest-control" ? " and send the preparation checklist" : ""}.
      </Success>
    );
  }

  return (
    <div>
      <PageHero icon={CalendarCheck} eyebrow="Book" title="Book a service" subtitle="Tell us what you need and when. We confirm a 2-hour arrival window by message — usually within the hour while we're open." />
      <section className="mx-auto max-w-2xl px-5 py-14 sm:px-8">
        <form onSubmit={submit} className="space-y-5 rounded-2xl border border-black/5 bg-white p-6 shadow-sm sm:p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="City" required>
              <select value={form.city} onChange={(e) => changeCity(e.target.value)} className="input">{branches.map((x) => <option key={x.slug} value={x.slug}>{x.city}</option>)}</select>
            </Field>
            <Field label="Area" required>
              <select required value={form.area} onChange={(e) => set("area", e.target.value)} className="input">
                <option value="">Choose your area</option>
                {b.areas.map((a) => <option key={a}>{a}</option>)}
                <option value="Other">Somewhere else — please check</option>
              </select>
            </Field>
          </div>
          <Field label="Service" required>
            <select required value={form.service} onChange={(e) => set("service", e.target.value)} className="input">
              <option value="">Choose a service</option>
              {categories.filter((c) => offered.some((s) => s.category === c.id)).map((c) => (
                <optgroup key={c.id} label={c.name}>
                  {offered.filter((s) => s.category === c.id).map((s) => <option key={s.slug} value={s.slug}>{s.name} — {priceOf(s, b)}</option>)}
                </optgroup>
              ))}
              <optgroup label="Maintenance plans">{plans.map((p) => <option key={p.slug} value={`plan:${p.slug}`}>{p.name}</option>)}</optgroup>
            </select>
          </Field>
          {chosen?.note && <p className="rounded-lg bg-sand px-3 py-2 text-sm text-foreground/70">{chosen.note}</p>}
          <Field label="Address" required><input required value={form.address} onChange={(e) => set("address", e.target.value)} placeholder="Building, apartment or house number, street" className="input" /></Field>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Preferred date" required><input required type="date" value={form.date} onChange={(e) => set("date", e.target.value)} className="input" /></Field>
            <Field label="Arrival window">
              <select value={form.window} onChange={(e) => set("window", e.target.value)} className="input">{["8–10 am", "10 am–12 pm", "12–2 pm", "2–4 pm", "4–6 pm", "6–8 pm"].map((w) => <option key={w}>{w}</option>)}</select>
            </Field>
          </div>
          <Field label="What's the problem or job?"><textarea rows={3} value={form.details} onChange={(e) => set("details", e.target.value)} placeholder="e.g. kitchen sink leaking under the cabinet; 2-bed deep clean before we move in" className="input" /></Field>
          <Field label="Photos (optional)">
            <input type="file" accept="image/*" multiple onChange={(e) => setPhotos(Array.from(e.target.files ?? []).map((f) => f.name))} className="input" />
            {photos.length > 0 && <span className="mt-1 block text-xs text-foreground/55">{photos.length} photo{photos.length > 1 ? "s" : ""} attached — they help the technician bring the right parts.</span>}
          </Field>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Full name" required><input required value={form.name} onChange={(e) => set("name", e.target.value)} className="input" /></Field>
            <Field label="Phone / WhatsApp" required><input required type="tel" value={form.phone} onChange={(e) => set("phone", e.target.value)} placeholder="Include your country code" className="input" /></Field>
          </div>
          <Field label="Email"><input type="email" value={form.email} onChange={(e) => set("email", e.target.value)} className="input" /></Field>
          <Field label="Access">
            <select value={form.access} onChange={(e) => set("access", e.target.value)} className="input"><option value="home">Someone 18+ will be home</option><option value="key">I&apos;ll arrange key access</option><option value="concierge">Collect key from concierge / building</option></select>
          </Field>
          <button disabled={submitting} className="w-full rounded-xl bg-gold py-3 text-sm font-bold text-ink hover:bg-gold-dark disabled:opacity-60">{submitting ? "Sending…" : "Request booking"}</button>
          <p className="text-center text-xs text-foreground/50">No payment now — you pay after the job. Free changes up to 12 hours before. For emergencies, call us instead.</p>
        </form>
      </section>
    </div>
  );
}
