"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/components/cart/cart-provider";
import { BillSummary } from "@/components/cart/bill-summary";
import { useOrders } from "@/components/orders/order-provider";
import { useAuth } from "@/components/providers/auth-provider";
import { useToast } from "@/components/providers/toast-provider";
import { MaterialIcon } from "@/components/ui/material-icon";
import { formatPKR } from "@/lib/menu";

type FormState = {
  name: string;
  phone: string;
  address: string;
  notes: string;
  cardNumber: string;
  cardExpiry: string;
  cardCvc: string;
};

type Errors = Partial<Record<keyof FormState, string>>;

function formatCardNumber(value: string) {
  return value
    .replace(/\D/g, "")
    .slice(0, 16)
    .replace(/(.{4})/g, "$1 ")
    .trim();
}

function formatExpiry(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

const inputClass =
  "w-full rounded-2xl border border-line bg-white px-4 py-3.5 text-sm outline-none transition placeholder:text-muted focus:border-brand/50 focus:ring-2 focus:ring-brand/15";

export function CheckoutView() {
  const { user } = useAuth();
  // Remount the form when the signed-in user becomes known, so saved
  // details prefill without syncing state in an effect.
  return <CheckoutForm key={user?.email ?? "guest"} />;
}

function CheckoutForm() {
  const router = useRouter();
  const { items, bill, promoCode, clear } = useCart();
  const { placeOrder } = useOrders();
  const { user, updateProfile } = useAuth();
  const { toast } = useToast();

  const [payment, setPayment] = useState<"cod" | "card">("cod");
  const [placing, setPlacing] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [form, setForm] = useState<FormState>(() => ({
    name: user?.name ?? "",
    phone: user?.phone ?? "",
    address: user?.address ?? "",
    notes: "",
    cardNumber: "",
    cardExpiry: "",
    cardCvc: "",
  }));

  useEffect(() => {
    if (items.length === 0 && !placing) {
      router.replace("/cart");
    }
  }, [items.length, placing, router]);

  const set = (key: keyof FormState) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    let value = event.target.value;
    if (key === "cardNumber") value = formatCardNumber(value);
    if (key === "cardExpiry") value = formatExpiry(value);
    if (key === "cardCvc") value = value.replace(/\D/g, "").slice(0, 4);
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validate = (): Errors => {
    const next: Errors = {};
    if (form.name.trim().length < 3) next.name = "Please enter your full name.";
    if (!/^(\+92|0)?3\d{9}$/.test(form.phone.replace(/[\s-]/g, "")))
      next.phone = "Enter a valid Pakistani mobile number, e.g. 0321 5550147.";
    if (form.address.trim().length < 10) next.address = "Add house/street and area so the rider can find you.";
    if (payment === "card") {
      if (form.cardNumber.replace(/\s/g, "").length < 16) next.cardNumber = "Enter the 16-digit card number.";
      if (!/^\d{2}\/\d{2}$/.test(form.cardExpiry)) next.cardExpiry = "Use MM/YY.";
      if (form.cardCvc.length < 3) next.cardCvc = "3–4 digits.";
    }
    return next;
  };

  const handlePlaceOrder = (event: React.FormEvent) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      toast({ title: "Almost there", message: "Please fix the highlighted fields." });
      return;
    }
    setPlacing(true);
    const order = placeOrder({
      items,
      bill,
      promoCode,
      customer: {
        name: form.name.trim(),
        phone: form.phone.trim(),
        address: form.address.trim(),
        notes: form.notes.trim() || undefined,
      },
      payment,
    });
    if (!order) {
      setPlacing(false);
      return;
    }
    if (user) updateProfile({ phone: form.phone.trim(), address: form.address.trim() });
    clear();
    router.push(`/orders/${order.id}?placed=1`);
  };

  if (items.length === 0) return null;

  const fieldError = (key: keyof FormState) =>
    errors[key] ? (
      <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-brand" role="alert">
        <MaterialIcon name="error" className="text-sm" />
        {errors[key]}
      </p>
    ) : null;

  return (
    <form onSubmit={handlePlaceOrder} className="animate-fade-up mx-auto w-full max-w-6xl px-4 pb-36 pt-6 md:px-6 md:pb-16 md:pt-10" noValidate>
      <div className="flex items-center gap-3">
        <Link
          href="/cart"
          aria-label="Back to cart"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white transition hover:border-brand/40 hover:text-brand"
        >
          <MaterialIcon name="arrow_back" className="text-xl" />
        </Link>
        <h1 className="font-display text-3xl font-bold tracking-tight md:text-4xl">Checkout</h1>
      </div>

      <ol className="mt-5 flex items-center gap-2 text-xs font-semibold text-muted" aria-label="Checkout progress">
        <li className="flex items-center gap-1.5 text-basil">
          <MaterialIcon name="check_circle" className="text-base" fill /> Cart
        </li>
        <li className="h-px flex-1 bg-line" aria-hidden="true" />
        <li className="flex items-center gap-1.5 text-ink">
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand text-[11px] font-bold text-white">2</span>
          Details & payment
        </li>
        <li className="h-px flex-1 bg-line" aria-hidden="true" />
        <li className="flex items-center gap-1.5">
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-cream text-[11px] font-bold">3</span>
          Confirmation
        </li>
      </ol>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <div className="space-y-4">
          <section className="rounded-3xl border border-line bg-white p-5 shadow-card">
            <h2 className="flex items-center gap-2 font-display text-lg font-semibold">
              <MaterialIcon name="person" className="text-xl text-brand" />
              Your details
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="text-xs font-bold uppercase tracking-wide text-muted">Full name</label>
                <input id="name" value={form.name} onChange={set("name")} placeholder="e.g. Ali Khan" className={`${inputClass} mt-1.5`} autoComplete="name" />
                {fieldError("name")}
              </div>
              <div>
                <label htmlFor="phone" className="text-xs font-bold uppercase tracking-wide text-muted">Mobile number</label>
                <input id="phone" value={form.phone} onChange={set("phone")} placeholder="0321 5550147" inputMode="tel" className={`${inputClass} mt-1.5`} autoComplete="tel" />
                {fieldError("phone")}
              </div>
            </div>
            {!user ? (
              <p className="mt-3 text-xs text-muted">
                Checking out as a guest.{" "}
                <Link href="/login?next=/checkout" className="font-bold text-brand hover:underline">
                  Log in
                </Link>{" "}
                to save your details for next time.
              </p>
            ) : null}
          </section>

          <section className="rounded-3xl border border-line bg-white p-5 shadow-card">
            <h2 className="flex items-center gap-2 font-display text-lg font-semibold">
              <MaterialIcon name="location_on" className="text-xl text-brand" />
              Delivery address
            </h2>
            <div className="mt-4">
              <label htmlFor="address" className="text-xs font-bold uppercase tracking-wide text-muted">Address</label>
              <textarea
                id="address"
                value={form.address}
                onChange={set("address")}
                placeholder="House 12, Street 4, DHA Phase 5, Lahore"
                rows={2}
                className={`${inputClass} mt-1.5 resize-none`}
                autoComplete="street-address"
              />
              {fieldError("address")}
            </div>
            <div className="mt-4">
              <label htmlFor="notes" className="text-xs font-bold uppercase tracking-wide text-muted">
                Note for the rider <span className="font-medium normal-case text-muted">(optional)</span>
              </label>
              <input id="notes" value={form.notes} onChange={set("notes")} placeholder="Ring the bell twice, please" className={`${inputClass} mt-1.5`} />
            </div>
            <p className="mt-3 flex items-center gap-1.5 text-xs text-muted">
              <MaterialIcon name="timer" className="text-base text-basil" />
              Estimated delivery: 30–40 minutes
            </p>
          </section>

          <section className="rounded-3xl border border-line bg-white p-5 shadow-card">
            <h2 className="flex items-center gap-2 font-display text-lg font-semibold">
              <MaterialIcon name="payments" className="text-xl text-brand" />
              Payment
            </h2>
            <div className="mt-4 grid gap-2 sm:grid-cols-2" role="radiogroup" aria-label="Payment method">
              <button
                type="button"
                role="radio"
                aria-checked={payment === "cod"}
                onClick={() => setPayment("cod")}
                className={`flex items-start gap-3 rounded-2xl border-2 p-4 text-left transition active:scale-[0.99] ${
                  payment === "cod" ? "border-brand bg-brand-soft" : "border-line hover:border-ink/30"
                }`}
              >
                <MaterialIcon name="payments" className="text-2xl text-brand" />
                <span>
                  <span className="block text-sm font-bold">Cash on delivery</span>
                  <span className="mt-0.5 block text-xs text-muted">Pay the rider when your pizza arrives.</span>
                </span>
              </button>
              <button
                type="button"
                role="radio"
                aria-checked={payment === "card"}
                onClick={() => setPayment("card")}
                className={`flex items-start gap-3 rounded-2xl border-2 p-4 text-left transition active:scale-[0.99] ${
                  payment === "card" ? "border-brand bg-brand-soft" : "border-line hover:border-ink/30"
                }`}
              >
                <MaterialIcon name="credit_card" className="text-2xl text-brand" />
                <span>
                  <span className="block text-sm font-bold">Debit / credit card</span>
                  <span className="mt-0.5 block text-xs text-muted">Pay now, skip the cash hassle.</span>
                </span>
              </button>
            </div>

            {payment === "card" ? (
              <div className="animate-fade-up mt-4 grid gap-4 sm:grid-cols-[1.6fr_1fr_1fr]">
                <div>
                  <label htmlFor="cardNumber" className="text-xs font-bold uppercase tracking-wide text-muted">Card number</label>
                  <input id="cardNumber" value={form.cardNumber} onChange={set("cardNumber")} placeholder="4242 4242 4242 4242" inputMode="numeric" className={`${inputClass} mt-1.5`} autoComplete="cc-number" />
                  {fieldError("cardNumber")}
                </div>
                <div>
                  <label htmlFor="cardExpiry" className="text-xs font-bold uppercase tracking-wide text-muted">Expiry</label>
                  <input id="cardExpiry" value={form.cardExpiry} onChange={set("cardExpiry")} placeholder="MM/YY" inputMode="numeric" className={`${inputClass} mt-1.5`} autoComplete="cc-exp" />
                  {fieldError("cardExpiry")}
                </div>
                <div>
                  <label htmlFor="cardCvc" className="text-xs font-bold uppercase tracking-wide text-muted">CVC</label>
                  <input id="cardCvc" value={form.cardCvc} onChange={set("cardCvc")} placeholder="123" inputMode="numeric" className={`${inputClass} mt-1.5`} autoComplete="cc-csc" />
                  {fieldError("cardCvc")}
                </div>
              </div>
            ) : null}
          </section>
        </div>

        <aside className="h-fit rounded-3xl border border-line bg-white p-5 shadow-card lg:sticky lg:top-24">
          <h2 className="font-display text-xl font-bold">Order summary</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {items.map((item) => (
              <li key={item.id} className="flex items-start justify-between gap-3">
                <span className="min-w-0">
                  <span className="font-semibold">{item.quantity} × {item.name}</span>
                  {item.size ? <span className="block text-xs text-muted">Size {item.size}{item.toppings.length ? ` · ${item.toppings.length} extra topping${item.toppings.length > 1 ? "s" : ""}` : ""}</span> : null}
                </span>
                <span className="font-semibold">{formatPKR(item.unitPrice * item.quantity)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 border-t border-dashed border-line pt-4">
            <BillSummary bill={bill} promoCode={promoCode} />
          </div>
          <button
            type="submit"
            disabled={placing}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-brand py-4 text-sm font-bold text-white shadow-card transition hover:bg-brand-dark active:scale-[0.98] disabled:opacity-60"
          >
            {placing ? "Placing your order…" : payment === "cod" ? `Place order · ${formatPKR(bill.total)}` : `Pay ${formatPKR(bill.total)}`}
          </button>
          <p className="mt-3 text-center text-xs text-muted">
            By ordering you agree to our delivery terms. This is a demo storefront — no real charge is made.
          </p>
        </aside>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden">
        <div className="flex items-center gap-3 px-4 py-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-muted">Total</p>
            <p className="text-lg font-extrabold leading-none">{formatPKR(bill.total)}</p>
          </div>
          <button
            type="submit"
            disabled={placing}
            className="flex flex-1 items-center justify-center rounded-full bg-brand py-3.5 text-sm font-bold text-white shadow-card transition active:scale-[0.98] disabled:opacity-60"
          >
            {placing ? "Placing…" : "Place order"}
          </button>
        </div>
      </div>
    </form>
  );
}
