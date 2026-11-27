// Sparkwell Home Services — demo home-services company. Illustrative only:
// branches, prices, areas and phone numbers are made up for demo purposes.

export type CountryCode = "AE" | "GB" | "US" | "AU" | "CA";

export interface Country {
  code: CountryCode;
  name: string;
  flag: string;
  currency: string;
  /** Who does the regulated work, in local terms. */
  licensing: string;
  payment: string;
  taxNote: string;
}

export const countries: Country[] = [
  { code: "AE", name: "United Arab Emirates", flag: "🇦🇪", currency: "AED", licensing: "Trade-licensed technicians; pest control by municipality-approved specialists", payment: "Card, Apple Pay, bank transfer or cash after the job", taxNote: "Prices include 5% VAT." },
  { code: "GB", name: "United Kingdom", flag: "🇬🇧", currency: "GBP", licensing: "Gas Safe registered engineers for boilers; NICEIC-approved electricians", payment: "Card, Apple Pay or bank transfer after the job", taxNote: "Prices include 20% VAT." },
  { code: "US", name: "United States", flag: "🇺🇸", currency: "USD", licensing: "Licensed and insured technicians (Texas TDLR-licensed for HVAC and electrical)", payment: "Card, Apple Pay or check after the job", taxNote: "Sales tax is added where it applies." },
  { code: "AU", name: "Australia", flag: "🇦🇺", currency: "AUD", licensing: "Licensed tradespeople (NSW Fair Trading) for plumbing, electrical and air conditioning", payment: "Card, Apple Pay or bank transfer after the job", taxNote: "Prices include GST." },
  { code: "CA", name: "Canada", flag: "🇨🇦", currency: "CAD", licensing: "Licensed technicians; TSSA-certified gas technicians for furnaces", payment: "Card, Apple Pay or e-Transfer after the job", taxNote: "Prices exclude HST." },
];
export const countryOf = (code: CountryCode) => countries.find((c) => c.code === code)!;

export type CategoryId = "cleaning" | "ac" | "heating" | "plumbing" | "electrical" | "pest-control" | "handyman";

export interface Category {
  id: CategoryId;
  name: string;
  /** How a customer asks about it: "How much does <ask> cost?" */
  ask: string;
  intro: string;
  image: string;
}

const img = (id: string, w = 1200) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=60`;

export const categories: Category[] = [
  { id: "cleaning", ask: "cleaning", name: "Cleaning", intro: "Regular, deep and move-in/move-out cleaning by vetted, trained cleaners — with or without our materials.", image: img("photo-1581578731548-c64695cc6952") },
  { id: "ac", ask: "AC servicing or repair", name: "Air conditioning", intro: "AC servicing, cleaning, gas top-ups and repairs for split, ducted and central systems.", image: img("photo-1621905251189-08b45d6a269e") },
  { id: "heating", ask: "a boiler or furnace service", name: "Boilers & furnaces", intro: "Annual boiler and furnace servicing, safety checks and repairs by certified gas engineers.", image: img("photo-1585771724684-38269d6639fd") },
  { id: "plumbing", ask: "a plumber", name: "Plumbing", intro: "Leaks, blocked drains, taps, toilets and water heaters — with 24/7 emergency call-outs.", image: img("photo-1607472586893-edb57bdc0e39") },
  { id: "electrical", ask: "an electrician", name: "Electrical", intro: "Sockets, lights, fault-finding and safety checks by qualified electricians.", image: img("photo-1621905252507-b35492cc74b4") },
  { id: "pest-control", ask: "pest control", name: "Pest control", intro: "Cockroaches, ants, bed bugs, rodents and termites — safe treatments with a free re-treatment guarantee.", image: img("photo-1632935190508-bd46801c14af") },
  { id: "handyman", ask: "a handyman", name: "Handyman", intro: "Furniture assembly, TV mounting, painting, curtains, shelves and small repairs.", image: img("photo-1581244277943-fe4a9c777189") },
];
export const categoryOf = (id: string | undefined | null) => categories.find((c) => c.id === id);

export interface Service {
  slug: string;
  category: CategoryId;
  name: string;
  /** How the price is counted. */
  unit: string;
  /** Local price per country; missing = not offered in that country. */
  price: Partial<Record<CountryCode, number>>;
  from?: boolean;
  duration: string;
  includes: string;
  note?: string;
  /** Optional paid extra, priced per country. */
  addOn?: { text: string; price: Partial<Record<CountryCode, number>> };
}

export const services: Service[] = [
  // Cleaning
  { slug: "regular-cleaning", category: "cleaning", name: "Regular home cleaning", unit: "per cleaner per hour (minimum 2 hours)", price: { AE: 45, GB: 24, US: 55, AU: 60, CA: 50 }, duration: "2–4 hours", includes: "Dusting, vacuuming and mopping, kitchen surfaces, bathrooms, bins.", note: "Weekly and fortnightly bookings get the same cleaner where possible.", addOn: { text: "an hour extra if we bring cleaning materials", price: { AE: 10, GB: 3, US: 5, AU: 5, CA: 5 } } },
  { slug: "deep-cleaning", category: "cleaning", name: "Deep cleaning (2-bedroom home)", unit: "per home", from: true, price: { AE: 650, GB: 280, US: 390, AU: 450, CA: 380 }, duration: "5–7 hours, team of 2–3", includes: "Everything in regular cleaning plus inside cupboards, oven, fridge, windows inside, grout, skirting and light fittings. Studios and larger homes are priced by size.", note: "Materials and equipment included." },
  { slug: "move-out-cleaning", category: "cleaning", name: "Move-in / move-out cleaning (2-bedroom)", unit: "per home", from: true, price: { AE: 750, GB: 320, US: 450, AU: 520, CA: 420 }, duration: "6–8 hours", includes: "Deep clean of an empty home to handover standard, including inside all cabinets and appliances.", note: "End-of-tenancy re-clean free within 72 hours if your landlord or agent flags anything." },
  { slug: "sofa-carpet-cleaning", category: "cleaning", name: "Sofa & carpet shampoo", unit: "per 3-seater sofa or per room of carpet", from: true, price: { AE: 180, GB: 75, US: 120, AU: 130, CA: 110 }, duration: "1–2 hours", includes: "Hot-water extraction, stain treatment and deodorising. Dry in 4–6 hours." },
  // AC
  { slug: "ac-service", category: "ac", name: "AC service & cleaning", unit: "per split unit", from: true, price: { AE: 120, US: 129, AU: 149 }, duration: "45–60 minutes per unit", includes: "Filter and coil cleaning, drain flush, gas pressure check and performance test.", note: "Recommended every 3–4 months in the UAE; once a year elsewhere." },
  { slug: "ac-duct-cleaning", category: "ac", name: "AC duct cleaning", unit: "per apartment or small home", from: true, price: { AE: 950, US: 450, AU: 520 }, duration: "4–6 hours", includes: "Duct and diffuser cleaning with sanitising, before-and-after photos." },
  { slug: "ac-gas-top-up", category: "ac", name: "AC gas top-up", unit: "per unit", from: true, price: { AE: 250, US: 220, AU: 240 }, duration: "About 1 hour", includes: "Leak check and refrigerant top-up. A leak repair is quoted separately before any work." },
  { slug: "ac-repair-visit", category: "ac", name: "AC repair visit", unit: "call-out and diagnosis", price: { AE: 150, US: 99, AU: 129 }, duration: "Arrives within 24 hours (same day in summer where possible)", includes: "A technician finds the fault and quotes the repair before doing it. The call-out fee comes off the repair if you go ahead." },
  // Heating
  { slug: "boiler-service", category: "heating", name: "Annual boiler service", unit: "per boiler", price: { GB: 95 }, duration: "About 1 hour", includes: "Gas Safe service, flue and safety checks and a service record for your warranty." },
  { slug: "furnace-tune-up", category: "heating", name: "Furnace tune-up", unit: "per furnace", price: { CA: 149, US: 119 }, duration: "About 1 hour", includes: "Safety inspection, filter change, burner and blower check before winter." },
  // Plumbing
  { slug: "plumbing-visit", category: "plumbing", name: "Plumbing visit", unit: "call-out and first 30 minutes", price: { AE: 150, GB: 85, US: 129, AU: 139, CA: 120 }, duration: "Arrives within 4 hours; 24/7 for emergencies", includes: "Small fixes (washers, taps, toilet mechanisms) are often done within the first 30 minutes. Anything bigger is quoted before work starts." },
  { slug: "blocked-drain", category: "plumbing", name: "Blocked drain or toilet", unit: "per blockage", from: true, price: { AE: 250, GB: 110, US: 189, AU: 199, CA: 175 }, duration: "About 1 hour", includes: "Clearing with rods or a jetter and a camera check if it keeps coming back." },
  { slug: "water-heater", category: "plumbing", name: "Water heater replacement", unit: "labour, per heater", from: true, price: { AE: 350, GB: 280, US: 450, AU: 420, CA: 400 }, duration: "2–3 hours", includes: "Removal of the old unit and installation. The new heater is quoted separately, or fitted if you supply it." },
  // Electrical
  { slug: "electrical-visit", category: "electrical", name: "Electrician visit", unit: "call-out and first 30 minutes", price: { AE: 150, GB: 85, US: 129, AU: 139, CA: 120 }, duration: "Arrives within 4 hours; 24/7 for emergencies", includes: "Fault-finding, sockets, switches and light fittings. Bigger jobs are quoted before work starts." },
  { slug: "light-fitting", category: "electrical", name: "Light or fan installation", unit: "per fitting", from: true, price: { AE: 120, GB: 65, US: 95, AU: 110, CA: 95 }, duration: "30–60 minutes", includes: "Fitting a light, chandelier or ceiling fan you supply, and testing." },
  { slug: "electrical-safety-check", category: "electrical", name: "Electrical safety check", unit: "per home", from: true, price: { AE: 450, GB: 180, US: 249, AU: 260, CA: 240 }, duration: "2–3 hours", includes: "Full inspection with a written report (EICR in the UK) — often needed for landlords and insurers." },
  // Pest control
  { slug: "general-pest-control", category: "pest-control", name: "General pest control (2-bedroom)", unit: "per treatment", from: true, price: { AE: 300, GB: 140, US: 189, AU: 220 }, duration: "1–2 hours; leave the home for 2–4 hours", includes: "Cockroaches, ants, spiders and silverfish, with gel and spray treatment. Free re-treatment within 90 days if they come back." },
  { slug: "bed-bug-treatment", category: "pest-control", name: "Bed bug treatment (2-bedroom)", unit: "two visits, 2 weeks apart", from: true, price: { AE: 850, GB: 350, US: 450, AU: 480 }, duration: "2–3 hours per visit", includes: "Inspection, two treatments and a follow-up check. We send a preparation checklist before the first visit." },
  { slug: "termite-inspection", category: "pest-control", name: "Termite inspection", unit: "per home", price: { AE: 350, US: 149, AU: 290 }, duration: "1–2 hours", includes: "Thermal and moisture inspection with a written report and a treatment quote if needed." },
  // Handyman
  { slug: "handyman-hour", category: "handyman", name: "Handyman by the hour", unit: "per hour (minimum 1 hour)", price: { AE: 120, GB: 55, US: 85, AU: 90, CA: 80 }, duration: "As long as you need", includes: "Shelves, curtains and blinds, door adjustments, sealing, small repairs — make a list and we'll work through it." },
  { slug: "tv-mounting", category: "handyman", name: "TV wall mounting", unit: "per TV up to 65\"", price: { AE: 180, GB: 75, US: 129, AU: 140, CA: 120 }, duration: "About 1 hour", includes: "Mounting on your bracket (or we bring one for a small fee), cable tidying and a level check." },
  { slug: "painting-room", category: "handyman", name: "Painting (one room)", unit: "per room, walls only", from: true, price: { AE: 450, GB: 260, US: 420, AU: 450, CA: 400 }, duration: "1 day", includes: "Two coats in a standard colour, furniture moved and covered, minor wall repairs. Paint included." },
];
export const serviceOf = (slug: string | undefined | null) => services.find((s) => s.slug === slug);

export interface Branch {
  slug: string;
  city: string;
  country: CountryCode;
  address: string;
  phone: string;
  whatsapp: string;
  email: string;
  hours: { days: string; time: string }[];
  emergency: string;
  timezone: string;
  areas: string[];
  categories: CategoryId[];
  languages: string[];
  extras: string[];
  mapsUrl: string;
}

export const branches: Branch[] = [
  { slug: "dubai", city: "Dubai", country: "AE", address: "Office 204, Al Quoz Business Centre, Al Quoz 3, Dubai", phone: "+971 4 555 0710", whatsapp: "+971 50 555 0710", email: "dubai@sparkwell.example", hours: [{ days: "Every day", time: "8:00 am – 10:00 pm" }], emergency: "24/7 for plumbing, electrical and AC breakdowns (+50% outside 8 am–10 pm)", timezone: "GST (UTC+4)", areas: ["Dubai Marina", "JLT", "JBR", "Palm Jumeirah", "Downtown", "Business Bay", "Jumeirah", "Al Barsha", "Arabian Ranches", "Dubai Hills", "Mirdif", "Silicon Oasis"], categories: ["cleaning", "ac", "plumbing", "electrical", "pest-control", "handyman"], languages: ["English", "Arabic", "Hindi", "Urdu", "Tagalog"], extras: ["Municipality-approved pest control", "Female cleaners on request", "Building permits arranged with your management"], mapsUrl: "https://maps.google.com/?q=Al+Quoz+3+Dubai" },
  { slug: "abu-dhabi", city: "Abu Dhabi", country: "AE", address: "Office 12, Mussafah M-9, Abu Dhabi", phone: "+971 2 555 0720", whatsapp: "+971 50 555 0720", email: "abudhabi@sparkwell.example", hours: [{ days: "Saturday – Thursday", time: "8:00 am – 8:00 pm" }, { days: "Friday", time: "2:00 pm – 8:00 pm" }], emergency: "24/7 for plumbing and AC breakdowns (+50% outside working hours)", timezone: "GST (UTC+4)", areas: ["Al Reem Island", "Saadiyat", "Yas Island", "Khalifa City", "Al Raha", "Corniche", "Al Khalidiyah", "Mohammed Bin Zayed City"], categories: ["cleaning", "ac", "plumbing", "electrical", "pest-control"], languages: ["English", "Arabic", "Hindi", "Tagalog"], extras: ["Municipality-approved pest control", "Female cleaners on request"], mapsUrl: "https://maps.google.com/?q=Mussafah+Abu+Dhabi" },
  { slug: "london", city: "London", country: "GB", address: "Unit 9, Wandle Way Business Park, London SW18 4UB", phone: "+44 20 7946 0740", whatsapp: "+44 7700 900740", email: "london@sparkwell.example", hours: [{ days: "Monday – Saturday", time: "7:30 am – 7:00 pm" }, { days: "Sunday", time: "9:00 am – 5:00 pm" }], emergency: "24/7 for plumbing, heating and electrical emergencies (+£60 outside working hours)", timezone: "GMT/BST (UTC+0/+1)", areas: ["Wandsworth", "Clapham", "Battersea", "Fulham", "Chelsea", "Putney", "Wimbledon", "Kensington", "Richmond"], categories: ["cleaning", "heating", "plumbing", "electrical", "pest-control", "handyman"], languages: ["English", "Polish", "Portuguese", "Romanian"], extras: ["Gas Safe registered engineers", "End-of-tenancy cleans with landlord re-clean guarantee", "Congestion and parking charges added at cost"], mapsUrl: "https://maps.google.com/?q=Wandle+Way+London+SW18" },
  { slug: "houston", city: "Houston", country: "US", address: "6500 W Little York Rd, Suite 110, Houston, TX 77040", phone: "+1 (713) 555-0750", whatsapp: "+1 (832) 555-0750", email: "houston@sparkwell.example", hours: [{ days: "Monday – Saturday", time: "7:00 am – 7:00 pm" }, { days: "Sunday", time: "Emergencies only" }], emergency: "24/7 for AC, plumbing and electrical emergencies ($89 after-hours fee)", timezone: "CT (UTC−6/−5)", areas: ["The Heights", "Memorial", "River Oaks", "Bellaire", "Katy", "Sugar Land", "Cypress", "The Woodlands", "Pearland"], categories: ["cleaning", "ac", "heating", "plumbing", "electrical", "pest-control", "handyman"], languages: ["English", "Spanish", "Vietnamese"], extras: ["Same-day AC repair in summer", "Senior and military discount 10%"], mapsUrl: "https://maps.google.com/?q=6500+W+Little+York+Rd+Houston" },
  { slug: "sydney", city: "Sydney", country: "AU", address: "Unit 3, 18 Bourke Road, Alexandria NSW 2015", phone: "+61 2 5550 0760", whatsapp: "+61 412 555 760", email: "sydney@sparkwell.example", hours: [{ days: "Monday – Friday", time: "7:00 am – 6:00 pm" }, { days: "Saturday", time: "8:00 am – 4:00 pm" }, { days: "Sunday", time: "Emergencies only" }], emergency: "24/7 for plumbing and electrical emergencies (A$120 after-hours fee)", timezone: "AEST/AEDT (UTC+10/+11)", areas: ["Inner West", "Eastern Suburbs", "North Shore", "Inner City", "Bondi", "Parramatta", "Ryde", "Sutherland"], categories: ["cleaning", "ac", "plumbing", "electrical", "pest-control", "handyman"], languages: ["English", "Mandarin", "Greek", "Arabic"], extras: ["Licensed tradespeople", "Bond-back end-of-lease cleaning guarantee"], mapsUrl: "https://maps.google.com/?q=18+Bourke+Road+Alexandria" },
  { slug: "toronto", city: "Toronto", country: "CA", address: "45 Railside Road, Unit 6, Toronto, ON M3A 1B2", phone: "+1 (416) 555-0770", whatsapp: "+1 (647) 555-0770", email: "toronto@sparkwell.example", hours: [{ days: "Monday – Friday", time: "7:30 am – 6:30 pm" }, { days: "Saturday", time: "8:00 am – 3:00 pm" }, { days: "Sunday", time: "Emergencies only" }], emergency: "24/7 for no-heat, plumbing and electrical emergencies (C$95 after-hours fee)", timezone: "ET (UTC−5/−4)", areas: ["Downtown", "North York", "Scarborough", "Etobicoke", "East York", "Mississauga", "Markham", "Vaughan"], categories: ["cleaning", "heating", "plumbing", "electrical", "handyman"], languages: ["English", "French", "Portuguese", "Tagalog"], extras: ["TSSA-certified gas technicians", "No-heat emergencies prioritised in winter"], mapsUrl: "https://maps.google.com/?q=45+Railside+Road+Toronto" },
];
export const branchOf = (slug: string | undefined | null) => branches.find((b) => b.slug === slug);

/** Services this branch offers (category offered there and priced for its country). */
export const servicesAt = (b: Branch) => services.filter((s) => b.categories.includes(s.category) && s.price[b.country] !== undefined);

export interface Plan {
  slug: string;
  name: string;
  /** Yearly price per country. */
  price: Partial<Record<CountryCode, number>>;
  includes: string[];
}

export const plans: Plan[] = [
  { slug: "essential-care", name: "Essential Care (apartment)", price: { AE: 1490, GB: 299, US: 349, AU: 399, CA: 349 }, includes: ["2 AC services a year (UAE: 3) or 1 boiler/furnace service (UK, Canada)", "2 free plumbing or electrical call-outs", "10% off all other services", "Priority booking within 24 hours"] },
  { slug: "complete-care", name: "Complete Care (villa or house)", price: { AE: 3490, GB: 599, US: 749, AU: 799, CA: 699 }, includes: ["AC or heating servicing for up to 5 units (UAE: 3 times a year)", "Unlimited plumbing and electrical call-outs (labour up to 1 hour each)", "1 general pest control treatment", "15% off all other services and 4-hour emergency response"] },
];
export const planTerms = "12-month contract, paid yearly or in 12 monthly instalments. Parts and materials are extra. Cancel within 14 days for a full refund if you haven't used any visits.";

export const policies = [
  { title: "Booking & arrival", question: "How do bookings work? When will the technician arrive?", body: "Book online, by phone or WhatsApp, or ask our chat assistant to send a request. We confirm a 2-hour arrival window by message, and the technician messages when they're on the way. Someone 18 or over needs to be home, or arrange key access with us." },
  { title: "Call-out fees & quotes", question: "Do you charge a call-out fee? Will I get a quote first?", body: "Repair visits have a call-out fee that covers the trip and diagnosis. The technician always quotes before starting any extra work, and the call-out fee comes off the repair if you go ahead. Nothing is done without your OK." },
  { title: "Emergencies", question: "Do you do emergency call-outs?", body: "Yes — 24/7 for burst pipes, major leaks, no power, no heat in winter and AC breakdowns in summer (depending on the city). An after-hours fee applies outside working hours; the exact fee is on each city's page." },
  { title: "Cancellations & changes", question: "Can I cancel or reschedule?", body: "Free changes and cancellations up to 12 hours before your slot. Later than that, or if nobody is home when we arrive, a fee of the call-out amount (or 2 cleaning hours) applies." },
  { title: "Payment", question: "How do I pay?", body: "After the job, by card, Apple Pay or bank transfer — and cash in the UAE. Deep cleans, painting and contracts may need a deposit. You get an itemised invoice by email." },
  { title: "Guarantee", question: "Is your work guaranteed?", body: "All workmanship is guaranteed for 90 days: if something we fixed fails, we come back free. New parts carry the manufacturer's warranty. Pest control comes with a free re-treatment within 90 days, and end-of-tenancy cleans with a free re-clean within 72 hours." },
  { title: "Our team", question: "Are your technicians vetted and insured?", body: "Yes. Every technician and cleaner is background-checked, trained, insured and wears an ID badge. Regulated work (gas, electrical, pest control) is only done by licensed or certified staff." },
  { title: "Pets, children & safety", question: "Is pest control safe for pets and children?", body: "We use approved products. For pest control, people and pets leave the home for 2–4 hours (fish tanks covered), and we send a short preparation checklist when you book. Tell us about pets, babies, pregnancy or allergies so we can choose the right treatment." },
  { title: "Parking & building access", question: "Do I need to arrange parking or a building permit?", body: "Please arrange visitor parking where possible; paid parking or congestion charges are added at cost. Some buildings need a work permit or access approval for maintenance — we can arrange it with your building management if you give us their contact." },
];

export const faqs = [
  { title: "Do I need to provide cleaning materials?", body: "No — choose with or without materials when you book. Deep and move-out cleans always include materials and equipment. Eco-friendly products are available on request." },
  { title: "Can I book the same cleaner every week?", body: "Yes. Regular weekly or fortnightly bookings get the same cleaner wherever possible, and you can ask for a female cleaner in the UAE." },
  { title: "How often should I service my AC?", body: "Every 3–4 months in the UAE, where AC runs most of the year; once a year (before summer) in the US and Australia. A clean AC uses less electricity and stops leaks and smells." },
  { title: "Do you supply parts and appliances?", body: "We carry common parts in the van. Bigger items — water heaters, AC units, light fittings — we can quote for, or fit one you've bought." },
  { title: "Do you work for landlords, property managers and offices?", body: "Yes — we handle tenant call-outs, safety certificates and end-of-tenancy work, with one monthly invoice. Talk to our team about a business account." },
];

export const defaultBranch = branches[0];

export function money(amount: number, code: CountryCode): string {
  return new Intl.NumberFormat("en", { style: "currency", currency: countryOf(code).currency, maximumFractionDigits: 0 }).format(amount).replace(/ /g, " ");
}
export const priceOf = (s: Service, b: Branch) => `${s.from ? "from " : ""}${money(s.price[b.country]!, b.country)}`;
