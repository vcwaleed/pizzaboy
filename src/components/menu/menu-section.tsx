"use client";

import { useMemo, useState } from "react";
import { MaterialIcon } from "@/components/ui/material-icon";
import { categories, products, type CategoryId } from "@/lib/menu";
import { ProductCard } from "./product-card";

type MenuSectionProps = {
  initialQuery?: string;
  heading?: string;
  showSearch?: boolean;
};

export function MenuSection({
  initialQuery = "",
  heading = "The menu",
  showSearch = true,
}: MenuSectionProps) {
  const [category, setCategory] = useState<CategoryId>("all");
  const [query, setQuery] = useState(initialQuery);
  const [sort, setSort] = useState<"popular" | "price-low" | "price-high">("popular");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = products.filter((product) => {
      const matchesCategory =
        category === "all" ||
        product.category === category ||
        (category === "spicy" && product.spicy);
      const matchesQuery =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.description.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
    if (sort === "price-low") return [...list].sort((a, b) => a.basePrice - b.basePrice);
    if (sort === "price-high") return [...list].sort((a, b) => b.basePrice - a.basePrice);
    return [...list].sort((a, b) => b.rating * b.reviews - a.rating * a.reviews);
  }, [category, query, sort]);

  return (
    <section id="menu" className="mx-auto w-full max-w-6xl scroll-mt-24 px-4 md:px-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand">Wood-fired, made to order</p>
          <h2 className="mt-1 font-display text-3xl font-bold tracking-tight md:text-4xl">{heading}</h2>
        </div>
        <label className="flex items-center gap-2 text-sm text-ink-soft">
          <span className="hidden font-medium sm:inline">Sort</span>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as typeof sort)}
            className="h-10 rounded-full border border-line bg-white px-3 text-sm font-semibold outline-none focus:border-brand/50"
            aria-label="Sort menu"
          >
            <option value="popular">Most popular</option>
            <option value="price-low">Price: low to high</option>
            <option value="price-high">Price: high to low</option>
          </select>
        </label>
      </div>

      {showSearch ? (
        <label className="mt-5 flex h-12 items-center gap-2 rounded-full border border-line bg-white px-4 shadow-card transition focus-within:border-brand/50 focus-within:ring-2 focus-within:ring-brand/15">
          <MaterialIcon name="search" className="text-xl text-muted" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search pepperoni, veggie, garlic bread…"
            className="w-full bg-transparent text-sm outline-none placeholder:text-muted"
            aria-label="Search the menu"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="flex h-7 w-7 items-center justify-center rounded-full bg-cream text-ink-soft"
            >
              <MaterialIcon name="close" className="text-base" />
            </button>
          ) : null}
        </label>
      ) : null}

      <div className="no-scrollbar -mx-4 mt-4 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:px-0" role="tablist" aria-label="Menu categories">
        {categories.map((cat) => {
          const active = category === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setCategory(cat.id)}
              className={`shrink-0 rounded-full border px-4 py-2.5 text-sm font-semibold transition active:scale-[0.97] ${
                active
                  ? "border-ink bg-ink text-paper"
                  : "border-line bg-white text-ink-soft hover:border-ink/30 hover:text-ink"
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-dashed border-line bg-white px-6 py-14 text-center">
          <MaterialIcon name="search_off" className="text-4xl text-muted" />
          <p className="mt-3 font-display text-xl font-semibold">Nothing matched that craving</p>
          <p className="mt-1 text-sm text-muted">
            Try a different search, or browse the full menu.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("all");
            }}
            className="mt-4 rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-dark"
          >
            Show everything
          </button>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((product, index) => (
            <div key={product.slug} className="animate-fade-up" style={{ animationDelay: `${Math.min(index, 8) * 40}ms` }}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
