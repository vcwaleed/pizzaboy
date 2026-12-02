"use client";

import Link from "next/link";
import { useCart } from "@/components/cart/cart-provider";
import { useToast } from "@/components/providers/toast-provider";
import { MaterialIcon } from "@/components/ui/material-icon";
import { promos } from "@/lib/menu";

const styles: Record<string, string> = {
  WELCOME50: "bg-brand text-white",
  FREESHIP: "bg-basil text-white",
  BOGO: "bg-charcoal text-paper",
};

export function OffersStrip() {
  const { applyPromo, promoCode } = useCart();
  const { toast } = useToast();

  const apply = (code: string) => {
    const ok = applyPromo(code);
    toast(
      ok
        ? { title: `${code} applied`, message: "Discount is live in your cart", actionLabel: "View cart", actionHref: "/cart" }
        : { title: "Add items first", message: "This code needs items in the cart", actionLabel: "See menu", actionHref: "/menu" },
    );
  };

  return (
    <section className="mx-auto w-full max-w-6xl px-4 pt-8 md:px-6" aria-label="Current offers">
      <div className="flex items-end justify-between gap-3">
        <h2 className="font-display text-2xl font-bold tracking-tight md:text-3xl">Offers worth using</h2>
        <Link href="/offers" className="flex items-center gap-1 text-sm font-bold text-brand hover:underline">
          All offers
          <MaterialIcon name="arrow_forward" className="text-base" />
        </Link>
      </div>

      <div className="no-scrollbar -mx-4 mt-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-1 md:mx-0 md:grid md:grid-cols-3 md:px-0">
        {promos.map((promo) => {
          const active = promoCode === promo.code;
          return (
            <article
              key={promo.code}
              className={`relative min-w-[82%] snap-start overflow-hidden rounded-3xl p-5 sm:min-w-[60%] md:min-w-0 ${styles[promo.code]}`}
            >
              <div
                className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full border-[14px] border-white/10"
                aria-hidden="true"
              />
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] opacity-80">Promo code</p>
              <h3 className="mt-2 font-display text-2xl font-bold leading-tight">{promo.title}</h3>
              <p className="mt-1 text-sm opacity-85">{promo.description}</p>
              <div className="mt-4 flex items-center gap-2">
                <span className="rounded-lg border border-dashed border-white/50 px-2.5 py-1.5 font-mono text-sm font-bold tracking-wider">
                  {promo.code}
                </span>
                <button
                  type="button"
                  onClick={() => apply(promo.code)}
                  className="rounded-full bg-white px-4 py-2 text-sm font-bold text-ink transition hover:bg-cream active:scale-[0.97]"
                >
                  {active ? "Applied ✓" : "Apply"}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
