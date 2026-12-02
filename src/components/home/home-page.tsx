import { Hero } from "./hero";
import { OffersStrip } from "./offers-strip";
import { MenuSection } from "@/components/menu/menu-section";
import { MaterialIcon } from "@/components/ui/material-icon";

const steps = [
  {
    icon: "restaurant_menu",
    title: "Pick & customise",
    text: "Choose your pizza, size, crust and toppings. The price updates as you go — no surprises.",
  },
  {
    icon: "receipt_long",
    title: "Checkout in a minute",
    text: "Cash on delivery or card. Apply a promo code and see the full bill before you confirm.",
  },
  {
    icon: "local_shipping",
    title: "Track it live",
    text: "Follow your order from our oven to your door, with a live status on the Orders page.",
  },
];

export function HomePage() {
  return (
    <div className="animate-fade-up">
      <Hero />
      <OffersStrip />
      <div className="pt-10">
        <MenuSection heading="Popular right now" />
      </div>

      <section className="mx-auto w-full max-w-6xl px-4 pt-14 md:px-6" aria-label="How ordering works">
        <h2 className="font-display text-2xl font-bold tracking-tight md:text-3xl">Ordering, without the fuss</h2>
        <div className="mt-5 grid gap-3 md:grid-cols-3">
          {steps.map((step, index) => (
            <article key={step.title} className="rounded-3xl border border-line bg-white p-5 shadow-card">
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-soft text-brand">
                  <MaterialIcon name={step.icon} className="text-2xl" />
                </span>
                <span className="font-display text-3xl font-bold text-cream" aria-hidden="true">
                  0{index + 1}
                </span>
              </div>
              <h3 className="mt-3 font-display text-lg font-semibold">{step.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">{step.text}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
