import Link from "next/link";
import { MaterialIcon } from "@/components/ui/material-icon";

export default function OfflinePage() {
  return (
    <main className="flex min-h-[60dvh] items-center justify-center p-6">
      <section className="w-full max-w-md rounded-3xl border border-line bg-white p-8 text-center shadow-card">
        <MaterialIcon name="wifi_off" className="mx-auto text-5xl text-brand" />
        <h1 className="mt-3 font-display text-2xl font-bold">You are offline</h1>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Check your connection — Pizzboy will reconnect automatically when you are back online.
          Your cart is saved on this device.
        </p>
        <Link href="/" className="mt-5 inline-flex rounded-full bg-brand px-6 py-3 text-sm font-bold text-white">
          Try again
        </Link>
      </section>
    </main>
  );
}
