import { BottomNav } from "./sections/bottom-nav";
import { CategoriesSection } from "./sections/categories-section";
import { HeaderSection } from "./sections/header-section";
import { OffersSection } from "./sections/offers-section";
import { PopularSection } from "./sections/popular-section";

export function HomePage() {
  return (
    <div className="mx-auto min-h-[100dvh] w-full max-w-[390px] bg-[#f8f6f6] pb-24 text-slate-900">
      <HeaderSection />
      <main className="space-y-6">
        <OffersSection />
        <CategoriesSection />
        <PopularSection />
      </main>
      <BottomNav maxWidthClass="max-w-[390px]" />
    </div>
  );
}
