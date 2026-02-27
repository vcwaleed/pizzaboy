"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { BottomNav } from "@/components/home/sections/bottom-nav";
import { MaterialIcon } from "@/components/ui/material-icon";
import { useCart } from "./cart-provider";
import { useOrders } from "@/components/orders/order-provider";

const DELIVERY_FEE = 2.5;
const TAX_RATE = 0.08;

export function CartPageView() {
  const router = useRouter();
  const { items, subtotal, increment, decrement, clear } = useCart();
  const { placeOrder } = useOrders();

  const tax = subtotal * TAX_RATE;
  const total = subtotal + DELIVERY_FEE + tax;

  const handleCheckout = () => {
    const orderId = placeOrder({
      items,
      subtotal,
      deliveryFee: DELIVERY_FEE,
      tax,
      total,
    });

    if (!orderId) return;
    clear();
    router.push("/orders");
  };

  return (
    <div className="mx-auto flex min-h-[100dvh] w-full max-w-[390px] flex-col bg-white pb-24">
      <header className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-white p-6 pb-4">
        <Link
          href="/"
          className="flex size-10 items-center justify-center rounded-full bg-slate-50 text-slate-900"
          aria-label="Back"
        >
          <MaterialIcon name="arrow_back" />
        </Link>
        <h2 className="flex-1 text-center text-xl font-bold tracking-tight">Your Cart</h2>
        <div className="w-10" />
      </header>

      <div className="flex flex-1 flex-col">
        <section className="flex flex-1 flex-col gap-3 overflow-y-auto p-4">
          {items.length === 0 ? (
            <div className="rounded-xl border border-slate-100 bg-slate-50 p-6 text-center text-slate-500">
              Your cart is empty. Add items from the menu.
            </div>
          ) : null}

          {items.map((item) => (
            <article key={item.id} className="flex items-center gap-4 rounded-xl border border-slate-100 bg-white p-4">
              <img src={item.image} alt={item.name} className="size-20 shrink-0 rounded-lg object-cover" />
              <div className="flex flex-1 flex-col gap-1">
                <p className="text-base font-bold leading-tight">{item.name}</p>
                <p className="text-sm font-semibold text-[#ee2b2b]">${item.unitPrice.toFixed(2)}</p>
                <div className="mt-1 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => decrement(item.id)}
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 hover:bg-[#ee2b2b]/10"
                    aria-label={`Decrease ${item.name}`}
                  >
                    <MaterialIcon name="remove" className="text-sm" />
                  </button>
                  <span className="w-4 text-center text-base font-bold">{item.quantity}</span>
                  <button
                    type="button"
                    onClick={() => increment(item.id)}
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 hover:bg-[#ee2b2b]/10"
                    aria-label={`Increase ${item.name}`}
                  >
                    <MaterialIcon name="add" className="text-sm" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </section>

        <section className="px-6 py-4">
          <div className="flex w-full items-stretch overflow-hidden rounded-xl border border-slate-200">
            <input
              placeholder="Promo Code"
              className="w-full flex-1 border-none bg-slate-50 px-4 py-4 text-slate-900 placeholder:text-slate-400 focus:outline-none"
            />
            <button type="button" className="bg-[#ee2b2b] px-6 font-bold text-white">
              Apply
            </button>
          </div>
        </section>

        <section className="space-y-3 rounded-t-xl bg-slate-50 p-6">
          <div className="flex justify-between text-slate-600">
            <p className="text-sm">Subtotal</p>
            <p className="text-sm font-semibold text-slate-900">${subtotal.toFixed(2)}</p>
          </div>
          <div className="flex justify-between text-slate-600">
            <p className="text-sm">Delivery Fee</p>
            <p className="text-sm font-semibold text-slate-900">${DELIVERY_FEE.toFixed(2)}</p>
          </div>
          <div className="flex justify-between text-slate-600">
            <p className="text-sm">Tax (8%)</p>
            <p className="text-sm font-semibold text-slate-900">${tax.toFixed(2)}</p>
          </div>
          <div className="my-2 h-px bg-slate-200" />
          <div className="flex items-center justify-between">
            <p className="text-3xl font-bold">Total</p>
            <p className="text-4xl font-black text-[#ee2b2b]">${total.toFixed(2)}</p>
          </div>
          <button
            type="button"
            onClick={handleCheckout}
            className="mt-3 w-full rounded-xl bg-[#ee2b2b] py-5 font-bold text-white shadow-lg shadow-[#ee2b2b]/20 transition-all active:scale-[0.98]"
            disabled={items.length === 0}
          >
            Proceed to Checkout
          </button>
        </section>
      </div>

      <BottomNav maxWidthClass="max-w-[390px]" active="cart" />
    </div>
  );
}
