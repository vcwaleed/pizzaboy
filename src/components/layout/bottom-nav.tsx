"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/components/cart/cart-provider";
import { MaterialIcon } from "@/components/ui/material-icon";

const items = [
  { key: "home", label: "Home", icon: "home", href: "/" },
  { key: "menu", label: "Menu", icon: "restaurant_menu", href: "/menu" },
  { key: "cart", label: "Cart", icon: "shopping_bag", href: "/cart" },
  { key: "orders", label: "Orders", icon: "receipt_long", href: "/orders" },
  { key: "profile", label: "Profile", icon: "person", href: "/profile" },
] as const;

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname.startsWith(href);
}

export function BottomNav() {
  const pathname = usePathname();
  const { itemCount } = useCart();

  if (pathname.startsWith("/pizza/") || pathname === "/checkout" || pathname === "/login") {
    return null;
  }

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden"
      aria-label="Mobile navigation"
    >
      <div className="mx-auto grid max-w-md grid-cols-5">
        {items.map((item) => {
          const active = isActive(pathname, item.href);
          return (
            <Link
              key={item.key}
              href={item.href}
              className={`relative flex flex-col items-center gap-0.5 py-2.5 text-[11px] font-semibold transition ${
                active ? "text-brand" : "text-muted hover:text-ink"
              }`}
              aria-current={active ? "page" : undefined}
            >
              <MaterialIcon name={item.icon} fill={active} className="text-[22px]" />
              {item.label}
              {item.key === "cart" && itemCount > 0 ? (
                <span className="absolute right-[calc(50%-20px)] top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-brand px-1 text-[10px] font-bold text-white">
                  {itemCount}
                </span>
              ) : null}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
