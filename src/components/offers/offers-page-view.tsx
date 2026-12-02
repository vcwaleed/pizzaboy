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

export function OffersPageView() {
  const { applyPromo, promoCode, removePromo } = useCart();
  const { toast } = useToast();

  const apply = (code: string) => {
    const ok = applyPromo(code);
    toast(
      ok
        ? { title: `${code} applied`, message: "The discount is live in your cart.", actionLabel: "View cart", actionHref: "/cart" }
        : { title: "Code needs items first", message: "Add pizzas to your cart, then apply the code.", actionLabel: "See menu", actionHref: "/menu" },
    );
  };

  const copy = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      toast({ title: `${code} copied`, message: "Paste it in your cart at checkout." });
    } catch {
      toast({ title: code, message: "Copy this code and use it in your cart." });
    }
  };

  return (
    <div className="animate-fade-up mx-auto w-full max-w-4xl px-4 pb-16 pt-6 md:px-6 md:pt-10">
      <h1 className="font-display text-3xl font-bold tracking-tight md:text-4xl">Offers</h1>
      <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted">
        Real codes, applied instantly. Pick one, tap Apply, and the discount shows up in your cart
        before you pay.
      </p>

      <div className="mt-6 space-y-4">
        {promos.map((promo) => {
          const active = promoCode === promo.code;
          return (
            <article key={promo.code} className={`relative overflow-hidden rounded-3xl p-6 shadow-card ${styles[promo.code]}`}>
              <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full border-[16px] border-white/10" aria-hidden="true" />
              <div className="relative flex flex-wrap items-start justify-between gap-4">
                <div className="max-w-md">
                  <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] opacity-80">
                    <MaterialIcon name="local_offer" className="text-base" fill />
                    Promo code
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-bold leading-tight md:text-3xl">{promo.title}</h2>
                  <p className="mt-1 text-sm opacity-85">{promo.description}</p>
                  <p className="mt-3 inline-block rounded-lg border border-dashed border-white/50 px-3 py-1.5 font-mono text-base font-bold tracking-widest">
                    {promo.code}
                  </p>
                </div>
                <div className="flex flex-col gap-2">
                  {active ? (
                    <>
                      <span className="flex items-center gap-1.5 rounded-full bg-white px-4 py-2.5 text-sm font-bold text-basil">
                        <MaterialIcon name="check_circle" className="text-lg" />
                        Applied
                      </span>
                      <button
                        type="button"
                        onClick={removePromo}
                        className="rounded-full border border-white/40 px-4 py-2 text-xs font-bold transition hover:bg-white/10"
                      >
                        Remove code
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={() => apply(promo.code)}
                        className="rounded-full bg-white px-5 py-2.5 text-sm font-bold text-ink transition hover:bg-cream active:scale-[0.97]"
                      >
                        Apply to cart
                      </button>
                      <button
                        type="button"
                        onClick={() => copy(promo.code)}
                        className="flex items-center justify-center gap-1.5 rounded-full border border-white/40 px-4 py-2 text-xs font-bold transition hover:bg-white/10"
                      >
                        <MaterialIcon name="content_copy" className="text-base" />
                        Copy code
                      </button>
                    </>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-6 rounded-3xl border border-line bg-white p-5 text-sm text-ink-soft shadow-card">
        <p className="flex items-start gap-2">
          <MaterialIcon name="info" className="mt-0.5 text-lg text-brand" />
          <span>
            One code per order. Delivery is always free on orders over Rs 2,500, no code needed.{" "}
            <Link href="/menu" className="font-bold text-brand hover:underline">
              Start an order
            </Link>
          </span>
        </p>
      </div>
    </div>
  );
}
