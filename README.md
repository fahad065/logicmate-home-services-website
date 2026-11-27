# Sparkwell Home Services — Demo Home Services Website

A standalone, frontend-only Next.js demo site built to showcase the LogicMate
home services chatbot widget on a realistic multi-city company — two branches
in the UAE (Dubai, Abu Dhabi) and four abroad (London, Houston, Sydney,
Toronto), offering cleaning, air conditioning, boilers and furnaces, plumbing,
electrical, pest control and handyman work with local prices in each city.
**This is not a real business** — services, prices, areas, phone numbers and
reviews are illustrative, built to look like a real, live company site for demo
purposes only.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS v4
- `lucide-react` + `react-icons/fa` for icons
- `Outfit` (headings) + `Inter` (body) via `next/font/google`
- No backend, no database, no API calls — all content lives in `src/data/home.ts`.
  Forms (Book, Contact) simulate a network request and show a success state,
  but submit nowhere. No payment is taken.

## Running locally

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

## Pages

- `/` — Home: services with "from" prices, emergency banner, guarantee, maintenance plans, reviews, cities
- `/services` — Every service and price; `?city=<slug>` switches city and currency
- `/services/<category>` — One page per category (cleaning, ac, heating, plumbing, electrical, pest-control, handyman): prices, durations, what's included, notes, licensing
- `/book` — Booking request with area, address, arrival window and photos (mock submit); `?service=<slug>`, `?city=<slug>`, `?plan=<slug>` preselect
- `/areas` — 6 branches: areas covered, hours, emergencies, contact, services, extras
- `/maintenance-plans` — Essential Care and Complete Care, priced per city; `?city=<slug>`
- `/emergency` — 24/7 numbers per city and safety first steps
- `/policies` — Booking, call-out fees, emergencies, cancellations, payment, guarantee, vetting, safety, parking + licensing by country + FAQ
- `/about`, `/contact`

## Setting up the matching chatbot

The full knowledge base for this site is `home-services-knowledge-base.md`
(delivered with the chatbot's CMS content) — 70 entries generated from the same
data as this site: services and prices per city and category (link
`https://<this-site>/services/<category>?city=<slug>`), areas, hours and
emergencies per branch, maintenance plans per country, policies, FAQs and
hand-off entries, plus the Locations and Overview settings. In short:

- **Knowledge Base tab** — paste the entries; attach before/after photos where useful.
- **Locations tab** — one location per branch with "Services offered", "Areas covered" and "No walk-in office" on.
- **Overview → Service booking link** — `https://<this-site>/book`.

Useful demo questions: "Do you cover Dubai Marina?", "How much is a deep clean
for a 2-bed in London?", "Do you service ACs in Toronto?" (no — boilers and
furnaces there), "My pipe just burst!" (emergency number straight away), "Do
you do pest control in Toronto?" (no), "Can you quote a full repaint?"
(hand-off).

## Adding the LogicMate chatbot widget

Open `src/app/layout.tsx` and find the commented placeholder inside `<head>`.
Paste the `<script>` snippet from your chatbot's **Channels → Website** tab
right there — it self-injects a floating chat bubble, nothing else on the
page needs to change.

## Notes

- Images are hotlinked from Unsplash and fall back to a branded gradient
  (`src/components/safe-img.tsx`) if a URL fails to load — check them on the
  machine you're demoing from.
- Prices are set per country in local currency (`src/data/home.ts`).
