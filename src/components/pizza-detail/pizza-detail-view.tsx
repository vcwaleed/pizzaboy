"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/components/cart/cart-provider";
import { MaterialIcon } from "@/components/ui/material-icon";
import type { Product } from "@/components/home/home-data";

type PizzaDetailViewProps = {
  product: Product;
};

const sizePrices = {
  S: 0,
  M: 2,
  L: 4,
} as const;

const toppings = [
  { id: "extra-cheese", name: "Extra Cheese", price: 1.5 },
  { id: "mushrooms", name: "Mushrooms", price: 0.75 },
  { id: "jalapenos", name: "Jalapenos", price: 0.5 },
] as const;

type SizeKey = keyof typeof sizePrices;

export function PizzaDetailView({ product }: PizzaDetailViewProps) {
  const router = useRouter();
  const { addItem } = useCart();
  const [selectedSize, setSelectedSize] = useState<SizeKey>("S");
  const [selectedToppings, setSelectedToppings] = useState<string[]>(["mushrooms"]);
  const [selectedCrust, setSelectedCrust] = useState("Classic Hand-Tossed");

  const crustExtra = selectedCrust.includes("+ $2.00") ? 2 : 0;

  const totalPrice = useMemo(() => {
    const toppingsCost = toppings
      .filter((topping) => selectedToppings.includes(topping.id))
      .reduce((sum, topping) => sum + topping.price, 0);
    return product.basePrice + sizePrices[selectedSize] + crustExtra + toppingsCost;
  }, [product.basePrice, selectedSize, selectedToppings, crustExtra]);

  const handleAddToCart = () => {
    const sortedToppings = [...selectedToppings].sort();
    const itemId = `${product.slug}|${selectedSize}|${selectedCrust}|${sortedToppings.join(",")}`;

    addItem({
      id: itemId,
      slug: product.slug,
      name: product.name,
      image: product.image,
      unitPrice: totalPrice,
      size: selectedSize,
      crust: selectedCrust,
      toppings: sortedToppings,
    });

    router.push("/cart");
  };

  return (
    <div className="mx-auto min-h-[100dvh] w-full max-w-[390px] bg-[#f8f6f6] pb-32 text-slate-900">
      <header className="sticky top-0 z-50 flex items-center justify-between border-b border-[#ee2b2b]/10 bg-[#f8f6f6]/90 px-4 py-3 backdrop-blur-md">
        <Link
          href="/"
          aria-label="Go back"
          className="flex size-10 items-center justify-center rounded-full bg-white text-slate-900 shadow-sm"
        >
          <MaterialIcon name="arrow_back" />
        </Link>
        <h2 className="text-lg font-bold tracking-tight">Pizzboy</h2>
        <button
          type="button"
          aria-label="Favorite"
          className="flex size-10 items-center justify-center rounded-full bg-white text-[#ee2b2b] shadow-sm"
        >
          <MaterialIcon name="favorite" className="fill-current" />
        </button>
      </header>

      <main>
        <div className="px-4 py-3">
          <div className="relative aspect-square w-full overflow-hidden rounded-[2rem] bg-slate-200 shadow-xl">
            <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          </div>
        </div>

        <section className="px-4 pt-3">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h1 className="text-5xl font-extrabold tracking-tight">{product.name}</h1>
              <div className="mt-2 flex items-center gap-1">
                <MaterialIcon name="star" className="fill-current text-sm text-[#ee2b2b]" />
                <span className="font-bold">{product.rating}</span>
                <span className="text-sm text-slate-500">({product.reviews})</span>
              </div>
            </div>
            {product.badge ? (
              <div className="rounded-full bg-[#ee2b2b]/10 px-3 py-1">
                <span className="text-sm font-bold text-[#ee2b2b]">{product.badge}</span>
              </div>
            ) : null}
          </div>
          <p className="mt-4 leading-relaxed text-slate-600">{product.longDescription}</p>
        </section>

        <hr className="mx-4 my-6 border-slate-200" />

        <section className="space-y-7 px-4">
          <div>
            <h3 className="mb-4 text-3xl font-bold">Select Size</h3>
            <div className="flex gap-3">
              {(["S", "M", "L"] as SizeKey[]).map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  className={`flex-1 rounded-full border-2 px-4 py-3 font-bold transition-all ${
                    selectedSize === size
                      ? "border-[#ee2b2b] bg-[#ee2b2b] text-white"
                      : "border-slate-200 text-slate-500 hover:border-[#ee2b2b]"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-3xl font-bold">Crust Selection</h3>
            <div className="relative">
              <select
                value={selectedCrust}
                onChange={(event) => setSelectedCrust(event.target.value)}
                className="w-full appearance-none rounded-xl border-2 border-slate-200 bg-white px-4 py-4"
              >
                <option>Classic Hand-Tossed</option>
                <option>Thin & Crispy</option>
                <option>Stuffed Crust (+ $2.00)</option>
                <option>Gluten-Free</option>
              </select>
              <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400">
                <MaterialIcon name="expand_more" />
              </div>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-3xl font-bold">Extra Toppings</h3>
            <div className="space-y-3">
              {toppings.map((topping) => {
                const checked = selectedToppings.includes(topping.id);
                return (
                  <label
                    key={topping.id}
                    className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-100 bg-white p-4 shadow-sm"
                  >
                    <div className="flex items-center gap-3">
                      <MaterialIcon name="add_circle" className="text-slate-400" />
                      <span className="font-medium">{topping.name}</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-sm font-semibold text-slate-500">+${topping.price.toFixed(2)}</span>
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() =>
                          setSelectedToppings((prev) =>
                            checked ? prev.filter((item) => item !== topping.id) : [...prev, topping.id],
                          )
                        }
                        className="h-5 w-5 rounded border-slate-300 text-[#ee2b2b]"
                      />
                    </div>
                  </label>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <footer className="fixed bottom-0 left-1/2 z-50 w-full max-w-[390px] -translate-x-1/2 border-t border-slate-200 bg-white p-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex flex-col">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Total Price</span>
            <span className="text-4xl font-black">${totalPrice.toFixed(2)}</span>
          </div>
          <button
            type="button"
            onClick={handleAddToCart}
            className="flex flex-1 items-center justify-center gap-3 rounded-xl bg-[#ee2b2b] py-4 text-lg font-bold text-white shadow-lg shadow-[#ee2b2b]/30"
          >
            <MaterialIcon name="shopping_bag" />
            Add to Cart
          </button>
        </div>
      </footer>
    </div>
  );
}
