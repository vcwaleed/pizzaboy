"use client";

import Link from "next/link";
import { BottomNav } from "@/components/home/sections/bottom-nav";
import { MaterialIcon } from "@/components/ui/material-icon";

const offers = [
  {
    title: "50% OFF First Order",
    code: "WELCOME50",
    description: "Valid for first-time customers only.",
  },
  {
    title: "Free Delivery",
    code: "FREESHIP",
    description: "On orders above $20. Limited time only.",
  },
  {
    title: "Buy 1 Get 1",
    code: "BOGO",
    description: "Available on selected medium pizzas.",
  },
];

export function OffersPageView() {
  return (
    <div className="mx-auto min-h-[100dvh] w-full max-w-[390px] bg-white pb-24">
      <header className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-white p-6 pb-4">
        <Link
          href="/"
          className="flex size-10 items-center justify-center rounded-full bg-slate-50 text-slate-900"
          aria-label="Back"
        >
          <MaterialIcon name="arrow_back" />
        </Link>
        <h2 className="flex-1 text-center text-xl font-bold tracking-tight">Offers</h2>
        <div className="w-10" />
      </header>

      <main className="space-y-3 p-4">
        {offers.map((offer) => (
          <article
            key={offer.code}
            className="rounded-2xl border border-[#ee2b2b]/20 bg-[#fff5f5] p-4 shadow-sm"
          >
            <p className="text-lg font-bold">{offer.title}</p>
            <p className="mt-1 text-sm text-slate-600">{offer.description}</p>
            <div className="mt-3 flex items-center justify-between rounded-xl bg-white px-3 py-2">
              <span className="text-xs font-semibold text-slate-500">Promo Code</span>
              <span className="font-bold text-[#ee2b2b]">{offer.code}</span>
            </div>
          </article>
        ))}
      </main>

      <BottomNav maxWidthClass="max-w-[390px]" active="offers" />
    </div>
  );
}
