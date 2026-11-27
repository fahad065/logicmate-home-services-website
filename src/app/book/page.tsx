import { Suspense } from "react";
import { BookingForm } from "./booking-form";

export const metadata = { title: "Book a service — Sparkwell Home Services" };

export default function BookPage() {
  return <Suspense fallback={null}><BookingForm /></Suspense>;
}
