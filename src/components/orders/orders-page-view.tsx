"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/components/cart/cart-provider";
import { useToast } from "@/components/providers/toast-provider";
import { MaterialIcon } from "@/components/ui/material-icon";
import { formatPKR } from "@/lib/menu";
import { statusForOrder, useOrders, type Order } from "./order-provider";

function formatDate(iso: string) {
  return new Date(iso).toLocaleString([], {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

const statusStyles: Record<string, string> = {
  Placed: "bg-cream text-ink-soft",
  Preparing: "bg-amber-brand/20 text-[#8a5a12]",
  "On the way": "bg-brand-soft text-brand",
  Delivered: "bg-basil-soft text-basil",
};

export function OrderCard({ order }: { order: Order }) {
  const status = statusForOrder(order);
  const router = useRouter();
  const { addItem } = useCart();
  const { toast } = useToast();

  const reorder = () => {
    for (const item of order.items) addItem(item);
    toast({ title: "Order added back to cart", actionLabel: "View cart", actionHref: "/cart" });
    router.push("/cart");
  };

  return (
    <article className="rounded-3xl border border-line bg-white p-5 shadow-card">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="font-display text-lg font-semibold">
            <Link href={`/orders/${order.id}`} className="hover:text-brand">
              Order {order.id}
            </Link>
          </h2>
          <p className="text-xs text-muted">{formatDate(order.createdAt)}</p>
        </div>
        <span className={`rounded-full px-3 py-1.5 text-xs font-bold ${statusStyles[status]}`}>
          {status}
        </span>
      </div>

      <ul className="mt-3 space-y-1.5 text-sm text-ink-soft">
        {order.items.map((item) => (
          <li key={item.id} className="flex justify-between gap-3">
            <span className="truncate">
              {item.quantity} × {item.name}
              {item.size ? <span className="text-muted"> ({item.size})</span> : null}
            </span>
            <span className="font-semibold text-ink">{formatPKR(item.unitPrice * item.quantity)}</span>
          </li>
        ))}
      </ul>

      <div className="mt-4 flex items-center justify-between border-t border-dashed border-line pt-4">
        <p className="text-sm">
          <span className="text-muted">Total </span>
          <span className="text-base font-extrabold">{formatPKR(order.bill.total)}</span>
          <span className="ml-2 text-xs text-muted">{order.payment === "cod" ? "Cash on delivery" : "Paid by card"}</span>
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={reorder}
            className="flex items-center gap-1.5 rounded-full border border-line px-4 py-2 text-xs font-bold transition hover:border-brand/40 hover:text-brand active:scale-[0.97]"
          >
            <MaterialIcon name="replay" className="text-base" />
            Reorder
          </button>
          <Link
            href={`/orders/${order.id}`}
            className="flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs font-bold text-paper transition hover:bg-charcoal active:scale-[0.97]"
          >
            Track
            <MaterialIcon name="arrow_forward" className="text-base" />
          </Link>
        </div>
      </div>
    </article>
  );
}

export function OrdersPageView() {
  const { orders } = useOrders();

  return (
    <div className="animate-fade-up mx-auto w-full max-w-4xl px-4 pb-16 pt-6 md:px-6 md:pt-10">
      <h1 className="font-display text-3xl font-bold tracking-tight md:text-4xl">Your orders</h1>

      {orders.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-dashed border-line bg-white px-6 py-16 text-center">
          <MaterialIcon name="receipt_long" className="text-5xl text-muted" />
          <p className="mt-3 font-display text-xl font-semibold">No orders yet</p>
          <p className="mx-auto mt-1 max-w-sm text-sm text-muted">
            When you place an order it will show up here with live tracking.
          </p>
          <Link
            href="/menu"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-bold text-white shadow-card transition hover:bg-brand-dark active:scale-[0.98]"
          >
            Order your first pizza
          </Link>
        </div>
      ) : (
        <div className="mt-6 space-y-4">
          {orders.map((order) => (
            <OrderCard key={order.id} order={order} />
          ))}
        </div>
      )}
    </div>
  );
}
