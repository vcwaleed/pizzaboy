export default function OfflinePage() {
  return (
    <main className="flex min-h-[100dvh] items-center justify-center bg-[#f8f6f6] p-6 text-slate-900">
      <section className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <h1 className="text-2xl font-bold">You are offline</h1>
        <p className="mt-2 text-slate-600">
          Please check your connection. Pizzboy will reconnect automatically when you are online.
        </p>
      </section>
    </main>
  );
}
