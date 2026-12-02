"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/components/cart/cart-provider";
import { useToast } from "@/components/providers/toast-provider";
import { MaterialIcon } from "@/components/ui/material-icon";

export function Hero() {
  const { applyPromo, promoCode } = useCart();
  const { toast } = useToast();

  const claimWelcome = () => {
    if (promoCode === "WELCOME50") {
      toast({ title: "WELCOME50 is already on your cart" });
      return;
    }
    applyPromo("WELCOME50");
    toast({
      title: "50% off applied",
      message: "WELCOME50 will show in your cart",
      actionLabel: "See menu",
      actionHref: "/menu",
    });
  };

  return (
    <section className="mx-auto w-full max-w-6xl px-4 pt-4 md:px-6 md:pt-8">
      <div className="relative overflow-hidden rounded-[2rem] bg-charcoal text-paper shadow-lift">
        <div className="texture-dots pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative grid md:grid-cols-2">
          <div className="flex flex-col justify-center p-6 sm:p-8 md:p-12">
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-amber-brand">
              <span className="h-px w-6 bg-amber-brand" aria-hidden="true" />
              Wood-fired in DHA, Lahore
            </p>
            <h1 className="mt-4 font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl">
              Hot pizza,
              <br />
              honest prices.
            </h1>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-paper/75">
              Hand-tossed dough, real mozzarella and a proper wood-fired crust — at your door in
              about 35 minutes.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/menu"
                className="flex items-center gap-2 rounded-full bg-brand px-6 py-3.5 text-sm font-bold text-white transition hover:bg-brand-dark active:scale-[0.98]"
              >
                Order now
                <MaterialIcon name="arrow_forward" className="text-lg" />
              </Link>
              <button
                type="button"
                onClick={claimWelcome}
                className="rounded-full border border-paper/25 px-6 py-3.5 text-sm font-bold text-paper transition hover:border-paper/60 active:scale-[0.98]"
              >
                {promoCode === "WELCOME50" ? "50% off applied ✓" : "Get 50% off first order"}
              </button>
            </div>

            <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm text-paper/80">
              <li className="flex items-center gap-1.5">
                <MaterialIcon name="timer" className="text-lg text-amber-brand" fill />
                30–40 min delivery
              </li>
              <li className="flex items-center gap-1.5">
                <MaterialIcon name="local_shipping" className="text-lg text-amber-brand" fill />
                Free over Rs 2,500
              </li>
              <li className="flex items-center gap-1.5">
                <MaterialIcon name="star" className="text-lg text-amber-brand" fill />
                4.8 from 2,400+ orders
              </li>
            </ul>
          </div>

          <div className="relative min-h-64 md:min-h-[420px]">
            <Image
              src="https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=1400&auto=format&fit=crop"
              alt="Pizza baking in a wood-fired oven"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/50 via-transparent to-transparent md:bg-gradient-to-r md:from-charcoal/40 md:via-transparent md:to-transparent" />
            <div className="absolute bottom-4 left-4 rounded-2xl bg-paper px-4 py-3 text-ink shadow-lift">
              <p className="text-[11px] font-bold uppercase tracking-wide text-brand">Today only</p>
              <p className="font-display text-lg font-bold leading-tight">Buy 1 Get 1 on mediums</p>
              <p className="text-xs text-muted">Use code BOGO at checkout</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
