"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { BillSummary } from "@/components/cart/bill-summary";
import { MaterialIcon } from "@/components/ui/material-icon";
import { crusts, formatPKR, sizes, toppings } from "@/lib/menu";
import { statusForOrder, useOrders, type OrderStatus } from "./order-provider";

const steps: { status: OrderStatus; label: string; icon: string; text: string }[] = [
  { status: "Placed", label: "Order placed", icon: "receipt_long", text: "We have your order." },
  { status: "Preparing", label: "In the oven", icon: "local_fire_department", text: "Your pizza is being made fresh." },
  { status: "On the way", label: "On the way", icon: "local_shipping", text: "The rider has left with your order." },
  { status: "Delivered", label: "Delivered", icon: "check_circle", text: "Enjoy your meal!" },
];

export function OrderDetailView({ orderId }: { orderId: string }) {
  const { getOrder } = useOrders();
  const searchParams = useSearchParams();
  const justPlaced = searchParams.get("placed") === "1";
  const [now, setNow] = useState(() => Date.now());
  const order = getOrder(orderId);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 30000);
    return () => window.clearInterval(timer);
  }, []);

  if (!order) {
    return (
      <div className="mx-auto w-full max-w-2xl px-4 py-16 text-center">
        <MaterialIcon name="search_off" className="text-5xl text-muted" />
        <h1 className="mt-3 font-display text-2xl font-bold">Order not found</h1>
        <p className="mt-1 text-sm text-muted">This order may have been placed on another device.</p>
        <Link href="/orders" className="mt-5 inline-flex rounded-full bg-brand px-6 py-3 text-sm font-bold text-white">
          View all orders
        </Link>
      </div>
    );
  }

  const status = statusForOrder(order, now);
  const currentStep = steps.findIndex((s) => s.status === status);
  const placedAt = new Date(order.createdAt);
  const eta = new Date(placedAt.getTime() + order.etaMinutes * 60000);
  const minutesLeft = Math.max(Math.ceil((eta.getTime() - now) / 60000), 0);

  return (
    <div className="animate-fade-up mx-auto w-full max-w-4xl px-4 pb-16 pt-6 md:px-6 md:pt-10">
      <Link href="/orders" className="flex items-center gap-1.5 text-sm font-bold text-ink-soft hover:text-brand">
        <MaterialIcon name="arrow_back" className="text-lg" />
        All orders
      </Link>

      {justPlaced ? (
        <div className="mt-5 flex items-start gap-3 rounded-3xl bg-basil-soft p-5" role="status">
          <MaterialIcon name="check_circle" className="shrink-0 text-3xl text-basil" />
          <div>
            <h1 className="font-display text-2xl font-bold text-basil">Order confirmed</h1>
            <p className="mt-1 text-sm text-ink-soft">
              Thanks, {order.customer.name.split(" ")[0]}. Your pizza is on its way to the oven —
              arriving around{" "}
              {eta.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}.
            </p>
          </div>
        </div>
      ) : (
        <h1 className="mt-4 font-display text-3xl font-bold tracking-tight">Order {order.id}</h1>
      )}

      <section className="mt-6 rounded-3xl border border-line bg-white p-5 shadow-card" aria-label="Order tracking">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-lg font-semibold">Live tracking</h2>
          <p className="text-sm font-semibold text-brand">
            {status === "Delivered" ? "Delivered" : `Arriving in ~${minutesLeft} min`}
          </p>
        </div>
        <ol className="mt-6 grid grid-cols-4 gap-1">
          {steps.map((step, index) => {
            const done = index < currentStep;
            const current = index === currentStep;
            return (
              <li key={step.status} className="relative flex flex-col items-center text-center">
                {index > 0 ? (
                  <span
                    className={`absolute left-[-50%] top-5 h-1 w-full rounded-full ${done || current ? "bg-basil" : "bg-cream"}`}
                    aria-hidden="true"
                  />
                ) : null}
                <span
                  className={`relative z-10 flex h-10 w-10 items-center justify-center rounded-full border-2 ${
                    done
                      ? "border-basil bg-basil text-white"
                      : current
                        ? "border-brand bg-brand text-white"
                        : "border-line bg-white text-muted"
                  }`}
                >
                  <MaterialIcon name={done ? "check" : step.icon} className="text-lg" />
                </span>
                <span className={`mt-2 text-xs font-bold ${current ? "text-brand" : done ? "text-basil" : "text-muted"}`}>
                  {step.label}
                </span>
                <span className="mt-0.5 hidden max-w-28 text-[11px] leading-tight text-muted sm:block">
                  {current ? step.text : ""}
                </span>
              </li>
            );
          })}
        </ol>
        <p className="mt-4 text-xs text-muted">
          Status updates automatically. Placed{" "}
          {placedAt.toLocaleString([], { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}.
        </p>
      </section>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <section className="rounded-3xl border border-line bg-white p-5 shadow-card">
          <h2 className="font-display text-lg font-semibold">Items</h2>
          <ul className="mt-4 space-y-3">
            {order.items.map((item) => (
              <li key={item.id} className="flex gap-3">
                <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-cream">
                  <Image src={item.image} alt={item.name} fill sizes="56px" className="object-cover" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-bold">
                    {item.quantity} × {item.name}
                  </span>
                  <span className="block text-xs text-muted">
                    {[
                      item.size ? sizes.find((s) => s.id === item.size)?.label : null,
                      item.crust ? crusts.find((c) => c.id === item.crust)?.label : null,
                      ...item.toppings.map((id) => toppings.find((t) => t.id === id)?.label),
                    ]
                      .filter(Boolean)
                      .join(" · ") || "As listed"}
                  </span>
                </span>
                <span className="text-sm font-bold">{formatPKR(item.unitPrice * item.quantity)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 border-t border-dashed border-line pt-4">
            <BillSummary bill={order.bill} promoCode={order.promoCode} />
          </div>
        </section>

        <section className="h-fit rounded-3xl border border-line bg-white p-5 shadow-card">
          <h2 className="font-display text-lg font-semibold">Delivery details</h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div>
              <dt className="text-xs font-bold uppercase tracking-wide text-muted">Name</dt>
              <dd className="mt-0.5 font-medium">{order.customer.name}</dd>
            </div>
            <div>
              <dt className="text-xs font-bold uppercase tracking-wide text-muted">Phone</dt>
              <dd className="mt-0.5 font-medium">{order.customer.phone}</dd>
            </div>
            <div>
              <dt className="text-xs font-bold uppercase tracking-wide text-muted">Address</dt>
              <dd className="mt-0.5 font-medium">{order.customer.address}</dd>
            </div>
            {order.customer.notes ? (
              <div>
                <dt className="text-xs font-bold uppercase tracking-wide text-muted">Rider note</dt>
                <dd className="mt-0.5 font-medium">{order.customer.notes}</dd>
              </div>
            ) : null}
            <div>
              <dt className="text-xs font-bold uppercase tracking-wide text-muted">Payment</dt>
              <dd className="mt-0.5 font-medium">
                {order.payment === "cod" ? `Cash on delivery · ${formatPKR(order.bill.total)}` : "Paid by card"}
              </dd>
            </div>
          </dl>
          <a
            href="tel:03215550147"
            className="mt-5 flex items-center justify-center gap-2 rounded-full border border-line py-3 text-sm font-bold transition hover:border-brand/40 hover:text-brand"
          >
            <MaterialIcon name="call" className="text-lg" />
            Call the restaurant
          </a>
        </section>
      </div>
    </div>
  );
}
