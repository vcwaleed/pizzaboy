"use client";

import Link from "next/link";
import { BottomNav } from "@/components/home/sections/bottom-nav";
import { MaterialIcon } from "@/components/ui/material-icon";

export function ProfilePageView() {
  return (
    <div className="mx-auto min-h-[100dvh] w-full max-w-[390px] bg-white pb-24">
      <header className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-white p-6 pb-4">
        <Link
          href="/"
          className="flex size-10 items-center justify-center rounded-full bg-slate-50 text-slate-900"
          aria-label="Back"
        >
          <MaterialIcon name="arrow_back" />
        </Link>
        <h2 className="flex-1 text-center text-xl font-bold tracking-tight">Profile</h2>
        <div className="w-10" />
      </header>

      <main className="p-4">
        <section className="rounded-2xl border border-slate-100 bg-[#f8f6f6] p-5 shadow-sm">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex size-12 items-center justify-center rounded-full bg-[#ee2b2b] text-white">
              <MaterialIcon name="person" className="text-2xl" />
            </div>
            <div>
              <p className="text-sm text-slate-500">Name</p>
              <p className="text-lg font-bold">Talha Waleed</p>
            </div>
          </div>

          <div className="rounded-xl bg-white p-4">
            <p className="text-sm text-slate-500">Portfolio</p>
            <a
              href="https://talhawaleed.online"
              target="_blank"
              rel="noopener noreferrer"
              className="text-base font-semibold text-[#ee2b2b] hover:underline"
            >
              talhawaleed.online
            </a>
            <p className="mt-2 text-sm text-slate-600">For more visit talhawaleed.online</p>
          </div>
        </section>
      </main>

      <BottomNav maxWidthClass="max-w-[390px]" active="profile" />
    </div>
  );
}
