import { Suspense } from "react";
import { MenuSection } from "@/components/menu/menu-section";

export default async function MenuPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  return (
    <div className="animate-fade-up pb-16 pt-6 md:pt-10">
      <Suspense fallback={null}>
        <MenuSection heading="Full menu" initialQuery={q ?? ""} />
      </Suspense>
    </div>
  );
}
