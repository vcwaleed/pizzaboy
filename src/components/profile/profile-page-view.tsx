"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/providers/auth-provider";
import { useOrders } from "@/components/orders/order-provider";
import { useToast } from "@/components/providers/toast-provider";
import { MaterialIcon } from "@/components/ui/material-icon";
import { ProductCard } from "@/components/menu/product-card";
import { products } from "@/lib/menu";

const inputClass =
  "w-full rounded-2xl border border-line bg-white px-4 py-3 text-sm outline-none transition placeholder:text-muted focus:border-brand/50 focus:ring-2 focus:ring-brand/15";

export function ProfilePageView() {
  const { user, hydrated } = useAuth();
  if (!hydrated) return null;
  return <ProfileView key={user?.email ?? "guest"} />;
}

function ProfileView() {
  const router = useRouter();
  const { user, logout, updateProfile, favorites } = useAuth();
  const { orders } = useOrders();
  const { toast } = useToast();
  const [phone, setPhone] = useState(() => user?.phone ?? "");
  const [address, setAddress] = useState(() => user?.address ?? "");

  if (!user) {
    return (
      <div className="animate-fade-up mx-auto w-full max-w-2xl px-4 py-16 text-center md:px-6">
        <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-cream text-brand">
          <MaterialIcon name="person" className="text-4xl" />
        </span>
        <h1 className="mt-5 font-display text-3xl font-bold">You are browsing as a guest</h1>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-muted">
          Log in to save your address, see your favourites in one place and check out faster next
          time. You can still order as a guest.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/login?next=/profile"
            className="rounded-full bg-brand px-6 py-3.5 text-sm font-bold text-white shadow-card transition hover:bg-brand-dark active:scale-[0.98]"
          >
            Log in
          </Link>
          <Link
            href="/menu"
            className="rounded-full border border-line bg-white px-6 py-3.5 text-sm font-bold transition hover:border-ink/30 active:scale-[0.98]"
          >
            Continue as guest
          </Link>
        </div>
        {favorites.length > 0 ? (
          <section className="mt-12 text-left" aria-label="Your favourites">
            <h2 className="font-display text-2xl font-bold">Your favourites</h2>
            <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-3">
              {products
                .filter((p) => favorites.includes(p.slug))
                .map((p) => (
                  <ProductCard key={p.slug} product={p} />
                ))}
            </div>
          </section>
        ) : null}
      </div>
    );
  }

  const initials = user.name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const saveDetails = (event: React.FormEvent) => {
    event.preventDefault();
    updateProfile({ phone: phone.trim(), address: address.trim() });
    toast({ title: "Details saved", message: "Checkout will use these next time." });
  };

  const handleLogout = () => {
    logout();
    toast({ title: "Logged out", message: "See you soon." });
    router.push("/");
  };

  return (
    <div className="animate-fade-up mx-auto w-full max-w-4xl px-4 pb-16 pt-6 md:px-6 md:pt-10">
      <div className="flex flex-wrap items-center gap-4">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand font-display text-2xl font-bold text-white">
          {initials}
        </span>
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight">{user.name}</h1>
          <p className="text-sm text-muted">{user.email}</p>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="ml-auto flex items-center gap-1.5 rounded-full border border-line bg-white px-4 py-2.5 text-sm font-bold transition hover:border-brand/40 hover:text-brand active:scale-[0.97]"
        >
          <MaterialIcon name="logout" className="text-lg" />
          Log out
        </button>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        <Link href="/orders" className="rounded-3xl border border-line bg-white p-5 shadow-card transition hover:-translate-y-0.5 hover:shadow-lift">
          <MaterialIcon name="receipt_long" className="text-2xl text-brand" />
          <p className="mt-2 font-display text-2xl font-bold">{orders.length}</p>
          <p className="text-sm text-muted">Orders placed</p>
        </Link>
        <a href="#favourites" className="rounded-3xl border border-line bg-white p-5 shadow-card transition hover:-translate-y-0.5 hover:shadow-lift">
          <MaterialIcon name="favorite" className="text-2xl text-brand" fill />
          <p className="mt-2 font-display text-2xl font-bold">{favorites.length}</p>
          <p className="text-sm text-muted">Favourites saved</p>
        </a>
        <Link href="/offers" className="rounded-3xl border border-line bg-white p-5 shadow-card transition hover:-translate-y-0.5 hover:shadow-lift">
          <MaterialIcon name="local_offer" className="text-2xl text-brand" fill />
          <p className="mt-2 font-display text-2xl font-bold">3</p>
          <p className="text-sm text-muted">Active offers</p>
        </Link>
      </div>

      <form onSubmit={saveDetails} className="mt-6 rounded-3xl border border-line bg-white p-5 shadow-card">
        <h2 className="font-display text-lg font-semibold">Delivery details</h2>
        <p className="mt-1 text-sm text-muted">Saved here so checkout takes seconds.</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="profile-phone" className="text-xs font-bold uppercase tracking-wide text-muted">Mobile number</label>
            <input id="profile-phone" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="0321 5550147" inputMode="tel" className={`${inputClass} mt-1.5`} />
          </div>
          <div>
            <label htmlFor="profile-address" className="text-xs font-bold uppercase tracking-wide text-muted">Home address</label>
            <input id="profile-address" value={address} onChange={(e) => setAddress(e.target.value)} placeholder="House, street, area, Lahore" className={`${inputClass} mt-1.5`} />
          </div>
        </div>
        <button type="submit" className="mt-4 rounded-full bg-ink px-6 py-3 text-sm font-bold text-paper transition hover:bg-charcoal active:scale-[0.98]">
          Save details
        </button>
      </form>

      <section id="favourites" className="mt-10 scroll-mt-24" aria-label="Your favourites">
        <h2 className="font-display text-2xl font-bold">Your favourites</h2>
        {favorites.length === 0 ? (
          <div className="mt-4 rounded-3xl border border-dashed border-line bg-white px-6 py-12 text-center">
            <MaterialIcon name="favorite" className="text-4xl text-muted" />
            <p className="mt-2 font-display text-lg font-semibold">No favourites yet</p>
            <p className="mx-auto mt-1 max-w-xs text-sm text-muted">
              Tap the heart on any pizza and it will wait for you here.
            </p>
            <Link href="/menu" className="mt-4 inline-flex rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-white">
              Find a favourite
            </Link>
          </div>
        ) : (
          <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-3">
            {products
              .filter((p) => favorites.includes(p.slug))
              .map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
          </div>
        )}
      </section>
    </div>
  );
}
