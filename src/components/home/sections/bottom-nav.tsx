"use client";

import Link from "next/link";
import { useCart } from "@/components/cart/cart-provider";
import { MaterialIcon } from "@/components/ui/material-icon";

type BottomNavProps = {
  maxWidthClass?: string;
  active?: "home" | "orders" | "cart" | "offers" | "profile";
};

const navItems = [
  { key: "home", label: "Home", icon: "home", href: "/" },
  { key: "orders", label: "Orders", icon: "receipt_long", href: "/orders" },
  { key: "cart", label: "Cart", icon: "shopping_cart", href: "/cart" },
  { key: "offers", label: "Offers", icon: "local_offer", href: "/offers" },
  { key: "profile", label: "Profile", icon: "person", href: "/profile" },
] as const;

export function BottomNav({ maxWidthClass = "max-w-lg", active = "home" }: BottomNavProps) {
  const { itemCount } = useCart();

  return (
    <nav className="fixed bottom-0 left-1/2 z-50 w-full -translate-x-1/2 border-t border-slate-200 bg-white/95 px-6 py-3 backdrop-blur-lg">
      <div className={`mx-auto flex items-center justify-between ${maxWidthClass}`}>
        {navItems.map((item) => (
          <Link
            key={item.key}
            href={item.href}
            className={`relative flex flex-col items-center gap-1 transition-colors ${
              active === item.key ? "text-[#ee2b2b]" : "text-slate-400 hover:text-[#ee2b2b]"
            }`}
          >
            <MaterialIcon name={item.icon} className={active === item.key ? "fill-1" : ""} />
            <span className={`text-[10px] ${active === item.key ? "font-bold" : "font-medium"}`}>
              {item.label}
            </span>
            {item.key === "cart" && itemCount > 0 ? (
              <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#ee2b2b] text-[8px] font-bold text-white">
                {itemCount}
              </span>
            ) : null}
          </Link>
        ))}
      </div>
    </nav>
  );
}
