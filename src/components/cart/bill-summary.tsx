"use client";

import type { Bill } from "./cart-provider";
import { formatPKR } from "@/lib/menu";

export function BillSummary({ bill, promoCode }: { bill: Bill; promoCode: string | null }) {
  return (
    <dl className="space-y-2.5 text-sm">
      <div className="flex justify-between">
        <dt className="text-ink-soft">Subtotal</dt>
        <dd className="font-semibold">{formatPKR(bill.subtotal)}</dd>
      </div>
      {bill.discount > 0 ? (
        <div className="flex justify-between text-basil">
          <dt className="font-medium">Discount{promoCode ? ` (${promoCode})` : ""}</dt>
          <dd className="font-semibold">−{formatPKR(bill.discount)}</dd>
        </div>
      ) : null}
      <div className="flex justify-between">
        <dt className="text-ink-soft">Delivery</dt>
        <dd className="font-semibold">
          {bill.deliveryFee === 0 ? <span className="text-basil">Free</span> : formatPKR(bill.deliveryFee)}
        </dd>
      </div>
      <div className="flex justify-between">
        <dt className="text-ink-soft">GST (5%)</dt>
        <dd className="font-semibold">{formatPKR(bill.tax)}</dd>
      </div>
      <div className="border-t border-dashed border-line pt-3">
        <div className="flex items-baseline justify-between">
          <dt className="font-display text-lg font-bold">Total</dt>
          <dd className="text-2xl font-extrabold text-brand">{formatPKR(bill.total)}</dd>
        </div>
      </div>
    </dl>
  );
}
