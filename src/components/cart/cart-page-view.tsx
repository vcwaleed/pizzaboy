"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MaterialIcon } from "@/components/ui/material-icon";
import { QuantityStepper } from "@/components/ui/quantity-stepper";
import { FREE_DELIVERY_THRESHOLD, crusts, formatPKR, sizes, toppings } from "@/lib/menu";
import { useCart, type CartItem } from "./cart-provider";
import { BillSummary } from "./bill-summary";

function customizationText(item: CartItem) {
  const parts: string[] = [];
  if (item.size) {
    const size = sizes.find((s) => s.id === item.size);
    if (size) parts.push(`${size.label} ${size.inches}`);
  }
  if (item.crust) {
    const crust = crusts.find((c) => c.id === item.crust);
    if (crust) parts.push(crust.label);
  }
  for (const id of item.toppings) {
    const topping = toppings.find((t) => t.id === id);
    if (topping) parts.push(`+ ${topping.label}`);
  }
  return parts.join(" · ");
}

export function CartPageView() {
  const { items, bill, increment, decrement, removeItem, promoCode, promoError, applyPromo, removePromo } =
    useCart();
  const [code, setCode] = useState("");

  const progress = Math.min((bill.subtotal / FREE_DELIVERY_THRESHOLD) * 100, 100);

  const submitPromo = (event: React.FormEvent) => {
    event.preventDefault();
    if (!code.trim()) return;
    if (applyPromo(code)) setCode("");
  };

  if (items.length === 0) {
    return (
      <div className="animate-fade-up mx-auto w-full max-w-3xl px-4 py-16 text-center md:px-6">
        <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-cream text-brand">
          <MaterialIcon name="shopping_bag" className="text-4xl" />
        </span>
        <h1 className="mt-5 font-display text-3xl font-bold">Your cart is empty</h1>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-muted">
          A hot pizza is about 35 minutes away. Start with a bestseller, or browse the full menu.
        </p>
        <Link
          href="/menu"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3.5 text-sm font-bold text-white shadow-card transition hover:bg-brand-dark active:scale-[0.98]"
        >
          Browse the menu
          <MaterialIcon name="arrow_forward" className="text-lg" />
        </Link>
      </div>
    );
  }

  return (
    <div className="animate-fade-up mx-auto w-full max-w-6xl px-4 pb-36 pt-6 md:px-6 md:pb-16 md:pt-10">
      <div className="flex items-end justify-between gap-3">
        <h1 className="font-display text-3xl font-bold tracking-tight md:text-4xl">Your cart</h1>
        <Link href="/menu" className="text-sm font-bold text-brand hover:underline">
          Add more
        </Link>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <div className="space-y-3">
          {items.map((item) => (
            <article
              key={item.id}
              className="flex gap-4 rounded-3xl border border-line bg-white p-4 shadow-card"
            >
              <Link href={`/pizza/${item.slug}`} className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-cream">
                <Image src={item.image} alt={item.name} fill sizes="96px" className="object-cover" />
              </Link>
              <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h2 className="truncate font-display text-lg font-semibold leading-snug">
                      <Link href={`/pizza/${item.slug}`} className="hover:text-brand">
                        {item.name}
                      </Link>
                    </h2>
                    <p className="mt-0.5 text-xs leading-relaxed text-muted">
                      {customizationText(item) || "As listed"}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    aria-label={`Remove ${item.name} from cart`}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-muted transition hover:bg-brand-soft hover:text-brand"
                  >
                    <MaterialIcon name="delete" className="text-lg" />
                  </button>
                </div>
                <div className="mt-auto flex items-end justify-between gap-2 pt-3">
                  <QuantityStepper
                    size="sm"
                    value={item.quantity}
                    label={item.name}
                    onIncrement={() => increment(item.id)}
                    onDecrement={() => decrement(item.id)}
                  />
                  <p className="text-base font-extrabold">{formatPKR(item.unitPrice * item.quantity)}</p>
                </div>
              </div>
            </article>
          ))}

          <div className="rounded-3xl border border-line bg-white p-5 shadow-card">
            <div className="flex items-center justify-between text-sm">
              <p className="flex items-center gap-2 font-semibold">
                <MaterialIcon name="local_shipping" className="text-xl text-basil" fill />
                {bill.freeDeliveryUnlocked
                  ? "Free delivery unlocked"
                  : `Add ${formatPKR(bill.amountToFreeDelivery)} for free delivery`}
              </p>
              <span className="text-xs font-medium text-muted">Free over {formatPKR(FREE_DELIVERY_THRESHOLD)}</span>
            </div>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-cream" role="progressbar" aria-valuenow={Math.round(progress)} aria-valuemin={0} aria-valuemax={100}>
              <div
                className="h-full rounded-full bg-basil transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>

        <aside className="h-fit rounded-3xl border border-line bg-white p-5 shadow-card lg:sticky lg:top-24">
          <h2 className="font-display text-xl font-bold">Bill details</h2>

          {promoCode ? (
            <div className="mt-4 flex items-center justify-between rounded-2xl bg-basil-soft px-4 py-3">
              <p className="flex items-center gap-2 text-sm font-bold text-basil">
                <MaterialIcon name="local_offer" className="text-lg" fill />
                {promoCode} applied
              </p>
              <button
                type="button"
                onClick={removePromo}
                className="text-xs font-bold text-basil underline-offset-2 hover:underline"
              >
                Remove
              </button>
            </div>
          ) : (
            <form onSubmit={submitPromo} className="mt-4">
              <label htmlFor="promo" className="text-xs font-bold uppercase tracking-wide text-muted">
                Promo code
              </label>
              <div className="mt-1.5 flex overflow-hidden rounded-full border border-line bg-paper focus-within:border-brand/50 focus-within:ring-2 focus-within:ring-brand/15">
                <input
                  id="promo"
                  value={code}
                  onChange={(e) => setCode(e.target.value.toUpperCase())}
                  placeholder="Try WELCOME50"
                  className="w-full bg-transparent px-4 py-3 text-sm font-semibold uppercase tracking-wide outline-none placeholder:normal-case placeholder:font-normal placeholder:text-muted"
                />
                <button type="submit" className="shrink-0 bg-ink px-5 text-sm font-bold text-paper transition hover:bg-charcoal">
                  Apply
                </button>
              </div>
              {promoError ? (
                <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-brand" role="alert">
                  <MaterialIcon name="error" className="text-base" />
                  {promoError}
                </p>
              ) : (
                <p className="mt-2 text-xs text-muted">
                  New here? <span className="font-bold text-ink">WELCOME50</span> takes 50% off your first order.
                </p>
              )}
            </form>
          )}

          <div className="mt-5">
            <BillSummary bill={bill} promoCode={promoCode} />
          </div>

          <Link
            href="/checkout"
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-brand py-4 text-sm font-bold text-white shadow-card transition hover:bg-brand-dark active:scale-[0.98]"
          >
            Proceed to checkout
            <MaterialIcon name="arrow_forward" className="text-lg" />
          </Link>
          <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-xs text-muted">
            <MaterialIcon name="lock" className="text-sm" />
            Cash on delivery available · No advance payment needed
          </p>
        </aside>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden">
        <div className="flex items-center gap-3 px-4 py-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-muted">Total</p>
            <p className="text-lg font-extrabold leading-none">{formatPKR(bill.total)}</p>
          </div>
          <Link
            href="/checkout"
            className="flex flex-1 items-center justify-center gap-2 rounded-full bg-brand py-3.5 text-sm font-bold text-white shadow-card transition active:scale-[0.98]"
          >
            Checkout
            <MaterialIcon name="arrow_forward" className="text-lg" />
          </Link>
        </div>
      </div>
    </div>
  );
}
