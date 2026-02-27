"use client";

import Link from "next/link";
import { BottomNav } from "@/components/home/sections/bottom-nav";
import { MaterialIcon } from "@/components/ui/material-icon";
import { useOrders } from "./order-provider";

function formatDate(iso: string) {
  return new Date(iso).toLocaleString([], {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function OrdersPageView() {
  const { orders } = useOrders();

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
        <h2 className="flex-1 text-center text-xl font-bold tracking-tight">Your Orders</h2>
        <div className="w-10" />
      </header>

      <main className="space-y-3 p-4">
        {orders.length === 0 ? (
          <div className="rounded-xl border border-slate-100 bg-slate-50 p-6 text-center text-slate-500">
            No orders yet. Place your first order from the cart.
          </div>
        ) : null}

        {orders.map((order) => (
          <section key={order.id} className="rounded-xl border border-slate-100 bg-white p-4 shadow-sm">
            <div className="mb-3 flex items-start justify-between">
              <div>
                <p className="text-sm font-bold text-slate-900">{order.id}</p>
                <p className="text-xs text-slate-500">{formatDate(order.createdAt)}</p>
              </div>
              <span className="rounded-full bg-[#ee2b2b]/10 px-3 py-1 text-xs font-bold text-[#ee2b2b]">
                {order.status}
              </span>
            </div>

            <div className="space-y-2">
              {order.items.map((item) => (
                <div key={item.id} className="flex items-center justify-between text-sm">
                  <p className="line-clamp-1">
                    {item.quantity}x {item.name}
                  </p>
                  <p className="font-semibold">${(item.unitPrice * item.quantity).toFixed(2)}</p>
                </div>
              ))}
            </div>

            <div className="mt-3 border-t border-slate-100 pt-3">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>Subtotal</span>
                <span>${order.subtotal.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>Delivery</span>
                <span>${order.deliveryFee.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>Tax</span>
                <span>${order.tax.toFixed(2)}</span>
              </div>
              <div className="mt-1 flex items-center justify-between text-base font-bold">
                <span>Total</span>
                <span className="text-[#ee2b2b]">${order.total.toFixed(2)}</span>
              </div>
            </div>
          </section>
        ))}
      </main>

      <BottomNav maxWidthClass="max-w-[390px]" active="orders" />
    </div>
  );
}
