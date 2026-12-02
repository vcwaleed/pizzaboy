import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[60dvh] items-center justify-center p-6">
      <section className="w-full max-w-md text-center">
        <p className="font-display text-7xl font-bold text-brand">404</p>
        <h1 className="mt-2 font-display text-2xl font-bold">This slice is missing</h1>
        <p className="mt-2 text-sm text-muted">
          The page you are looking for is not on the menu. Let&apos;s get you back to the good stuff.
        </p>
        <Link href="/menu" className="mt-5 inline-flex rounded-full bg-brand px-6 py-3 text-sm font-bold text-white shadow-card">
          Browse the menu
        </Link>
      </section>
    </main>
  );
}
