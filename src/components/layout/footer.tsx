import Link from "next/link";
import { Logo } from "./header";
import { MaterialIcon } from "@/components/ui/material-icon";

export function Footer() {
  return (
    <footer className="mt-16 hidden bg-charcoal text-paper md:block">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-6 py-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo dark />
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-paper/65">
            Wood-fired pizza made fresh in DHA, Lahore. Hot at your door in about 35 minutes.
          </p>
          <p className="mt-4 flex items-center gap-2 text-sm text-paper/80">
            <MaterialIcon name="schedule" className="text-lg text-amber-brand" />
            Open daily, 11 AM – 2 AM
          </p>
        </div>
        <div>
          <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-paper/50">Explore</h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link className="hover:text-amber-brand" href="/menu">Full menu</Link></li>
            <li><Link className="hover:text-amber-brand" href="/offers">Offers & promo codes</Link></li>
            <li><Link className="hover:text-amber-brand" href="/orders">Track your order</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-paper/50">Help</h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link className="hover:text-amber-brand" href="/cart">Your cart</Link></li>
            <li><Link className="hover:text-amber-brand" href="/profile">Account & addresses</Link></li>
            <li><Link className="hover:text-amber-brand" href="/login">Log in</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-paper/50">Contact</h3>
          <ul className="mt-3 space-y-2 text-sm text-paper/80">
            <li className="flex items-center gap-2">
              <MaterialIcon name="call" className="text-lg text-amber-brand" /> 0321-555-0147
            </li>
            <li className="flex items-center gap-2">
              <MaterialIcon name="location_on" className="text-lg text-amber-brand" /> DHA Phase 5, Lahore
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-paper/10 py-4 text-center text-xs text-paper/45">
        Pizzboy — fresh & hot, every day.
      </div>
    </footer>
  );
}
