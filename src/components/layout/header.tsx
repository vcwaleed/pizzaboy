"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCart } from "@/components/cart/cart-provider";
import { useAuth } from "@/components/providers/auth-provider";
import { MaterialIcon } from "@/components/ui/material-icon";
import { formatPKR } from "@/lib/menu";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/menu" },
  { label: "Offers", href: "/offers" },
  { label: "Orders", href: "/orders" },
];

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <Link href="/" className="flex items-baseline gap-1" aria-label="Pizzboy home">
      <span
        className={`font-display text-[26px] font-bold leading-none tracking-tight ${
          dark ? "text-paper" : "text-ink"
        }`}
      >
        Pizzboy
      </span>
      <span className="h-2 w-2 rounded-full bg-brand" aria-hidden="true" />
    </Link>
  );
}

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { itemCount, bill } = useCart();
  const { user } = useAuth();
  const [query, setQuery] = useState("");

  const submitSearch = (event: React.FormEvent) => {
    event.preventDefault();
    const q = query.trim();
    router.push(q ? `/menu?q=${encodeURIComponent(q)}` : "/menu");
  };

  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center gap-4 px-4 md:gap-8 md:px-6">
        <Logo />

        <div className="hidden items-center gap-1.5 whitespace-nowrap text-sm text-ink-soft xl:flex">
          <MaterialIcon name="location_on" className="text-lg text-brand" fill />
          <span className="leading-tight">
            <span className="block text-[11px] font-medium uppercase tracking-wide text-muted">
              Delivering to
            </span>
            <span className="block font-semibold text-ink">DHA, Lahore</span>
          </span>
        </div>

        <nav className="ml-auto hidden items-center gap-1 md:flex" aria-label="Primary">
          {navLinks.map((link) => {
            const active =
              link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-3.5 py-2 text-sm font-semibold transition ${
                  active ? "bg-ink text-paper" : "text-ink-soft hover:bg-cream hover:text-ink"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <form onSubmit={submitSearch} className="ml-auto hidden md:ml-0 lg:block">
          <label className="flex h-10 w-56 items-center gap-2 rounded-full border border-line bg-white px-3.5 transition focus-within:border-brand/50 focus-within:ring-2 focus-within:ring-brand/15">
            <MaterialIcon name="search" className="text-lg text-muted" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search pizza, sides…"
              className="w-full bg-transparent text-sm outline-none placeholder:text-muted"
              aria-label="Search the menu"
            />
          </label>
        </form>

        <div className="ml-auto flex items-center gap-2 md:ml-0">
          <Link
            href={user ? "/profile" : "/login"}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-ink transition hover:border-brand/40 hover:text-brand"
            aria-label={user ? "Your profile" : "Log in"}
          >
            <MaterialIcon name="person" className="text-xl" />
          </Link>
          <Link
            href="/cart"
            className="relative flex h-10 items-center gap-2 rounded-full bg-brand px-3.5 text-sm font-bold text-white shadow-card transition hover:bg-brand-dark active:scale-[0.98]"
            aria-label={`Cart, ${itemCount} items`}
          >
            <MaterialIcon name="shopping_bag" className="text-xl" />
            <span className="hidden sm:inline">
              {itemCount > 0 ? formatPKR(bill.subtotal) : "Cart"}
            </span>
            {itemCount > 0 ? (
              <span
                key={itemCount}
                className="animate-pop absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-ink px-1 text-[11px] font-bold text-paper"
              >
                {itemCount}
              </span>
            ) : null}
          </Link>
        </div>
      </div>
    </header>
  );
}
