"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart, cartItemId } from "@/components/cart/cart-provider";
import { useAuth } from "@/components/providers/auth-provider";
import { useToast } from "@/components/providers/toast-provider";
import { MaterialIcon } from "@/components/ui/material-icon";
import { QuantityStepper } from "@/components/ui/quantity-stepper";
import { VegDot } from "@/components/ui/veg-dot";
import { ProductCard } from "@/components/menu/product-card";
import {
  crusts,
  formatPKR,
  products,
  sizes,
  toppings,
  unitPriceFor,
  type CrustId,
  type Product,
  type SizeId,
} from "@/lib/menu";

export function PizzaDetailView({ product }: { product: Product }) {
  const router = useRouter();
  const { addItem } = useCart();
  const { isFavorite, toggleFavorite } = useAuth();
  const { toast } = useToast();

  const isSide = product.category === "sides";
  const [size, setSize] = useState<SizeId>("M");
  const [crust, setCrust] = useState<CrustId>("classic");
  const [selectedToppings, setSelectedToppings] = useState<string[]>([]);
  const [quantity, setQuantity] = useState(1);

  const unitPrice = useMemo(
    () => unitPriceFor(product, size, crust, selectedToppings),
    [product, size, crust, selectedToppings],
  );
  const total = unitPrice * quantity;
  const favorite = isFavorite(product.slug);

  const pairsWell = products
    .filter((p) => p.slug !== product.slug && (isSide ? p.category !== "sides" : p.category === "sides"))
    .slice(0, 3);

  const toggleTopping = (id: string) =>
    setSelectedToppings((prev) => (prev.includes(id) ? prev.filter((t) => t !== id) : [...prev, id]));

  const handleAdd = (goToCart: boolean) => {
    addItem({
      id: cartItemId(product.slug, isSide ? null : size, isSide ? null : crust, selectedToppings),
      slug: product.slug,
      name: product.name,
      image: product.image,
      unitPrice,
      size: isSide ? null : size,
      crust: isSide ? null : crust,
      toppings: [...selectedToppings].sort(),
      quantity,
    });
    if (goToCart) {
      router.push("/cart");
    } else {
      toast({
        title: `${quantity} × ${product.name} added`,
        message: formatPKR(total),
        actionLabel: "View cart",
        actionHref: "/cart",
      });
    }
  };

  return (
    <div className="animate-fade-up mx-auto w-full max-w-6xl px-4 pb-36 pt-4 md:px-6 md:pb-16 md:pt-8">
      <nav className="mb-4 flex items-center gap-2 text-sm text-muted" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-brand">Home</Link>
        <MaterialIcon name="chevron_right" className="text-base" />
        <Link href="/menu" className="hover:text-brand">Menu</Link>
        <MaterialIcon name="chevron_right" className="text-base" />
        <span className="font-semibold text-ink">{product.name}</span>
      </nav>

      <div className="grid gap-6 md:grid-cols-2 md:gap-10">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-cream shadow-card md:sticky md:top-24 md:aspect-square">
          <Image
            src={product.image}
            alt={product.name}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
          {product.badge ? (
            <span className="absolute left-4 top-4 rounded-full bg-charcoal px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-paper">
              {product.badge}
            </span>
          ) : null}
          <button
            type="button"
            onClick={() => toggleFavorite(product.slug)}
            aria-label={favorite ? "Remove from favourites" : "Save to favourites"}
            aria-pressed={favorite}
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 shadow-card transition hover:scale-105 active:scale-95"
          >
            <MaterialIcon name="favorite" fill={favorite} className={`text-xl ${favorite ? "text-brand" : "text-ink-soft"}`} />
          </button>
        </div>

        <div>
          <div className="flex items-start justify-between gap-3">
            <h1 className="font-display text-4xl font-bold tracking-tight">{product.name}</h1>
            <VegDot veg={product.veg} />
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
            <span className="flex items-center gap-1 font-bold">
              <MaterialIcon name="star" fill className="text-base text-amber-brand" />
              {product.rating.toFixed(1)}
            </span>
            <span className="text-muted">{product.reviews} reviews</span>
            <span className="text-muted">·</span>
            <span className="text-muted">{product.kcal} kcal</span>
            <span className="text-muted">·</span>
            <span className="text-muted">{product.serves}</span>
            {product.spicy ? (
              <span className="flex items-center gap-1 font-semibold text-brand">
                <MaterialIcon name="local_fire_department" className="text-base" fill />
                Spicy
              </span>
            ) : null}
          </div>
          <p className="mt-3 leading-relaxed text-ink-soft">{product.longDescription}</p>

          {!isSide ? (
            <>
              <fieldset className="mt-7">
                <legend className="font-display text-lg font-semibold">Size</legend>
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {sizes.map((option) => {
                    const active = size === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => setSize(option.id)}
                        aria-pressed={active}
                        className={`rounded-2xl border-2 px-3 py-3 text-left transition active:scale-[0.98] ${
                          active ? "border-brand bg-brand-soft" : "border-line bg-white hover:border-ink/30"
                        }`}
                      >
                        <span className="block text-sm font-bold">
                          {option.label} · {option.inches}
                        </span>
                        <span className="mt-0.5 block text-xs text-muted">
                          {option.delta === 0 ? formatPKR(product.basePrice) : `+${formatPKR(option.delta)}`}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <fieldset className="mt-6">
                <legend className="font-display text-lg font-semibold">Crust</legend>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {crusts.map((option) => {
                    const active = crust === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => setCrust(option.id)}
                        aria-pressed={active}
                        className={`flex items-center justify-between rounded-2xl border-2 px-4 py-3 text-left transition active:scale-[0.99] ${
                          active ? "border-brand bg-brand-soft" : "border-line bg-white hover:border-ink/30"
                        }`}
                      >
                        <span>
                          <span className="block text-sm font-bold">{option.label}</span>
                          <span className="block text-xs text-muted">{option.note}</span>
                        </span>
                        <span className="text-sm font-semibold text-ink-soft">
                          {option.delta === 0 ? "Included" : `+${formatPKR(option.delta)}`}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <fieldset className="mt-6">
                <legend className="font-display text-lg font-semibold">Extra toppings</legend>
                <div className="mt-3 flex flex-wrap gap-2">
                  {toppings.map((topping) => {
                    const active = selectedToppings.includes(topping.id);
                    return (
                      <button
                        key={topping.id}
                        type="button"
                        onClick={() => toggleTopping(topping.id)}
                        aria-pressed={active}
                        className={`flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-sm font-semibold transition active:scale-[0.97] ${
                          active
                            ? "border-ink bg-ink text-paper"
                            : "border-line bg-white text-ink-soft hover:border-ink/30"
                        }`}
                      >
                        <MaterialIcon name={active ? "check" : "add"} className="text-base" />
                        {topping.label}
                        <span className={active ? "text-paper/70" : "text-muted"}>
                          +{formatPKR(topping.price)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            </>
          ) : null}

          <div className="mt-7 hidden items-center gap-3 md:flex">
            <QuantityStepper
              value={quantity}
              label={product.name}
              onIncrement={() => setQuantity((q) => Math.min(q + 1, 20))}
              onDecrement={() => setQuantity((q) => Math.max(q - 1, 1))}
            />
            <button
              type="button"
              onClick={() => handleAdd(false)}
              className="flex-1 whitespace-nowrap rounded-full border-2 border-ink px-6 py-3.5 text-sm font-bold transition hover:bg-ink hover:text-paper active:scale-[0.98]"
            >
              Add to cart · {formatPKR(total)}
            </button>
            <button
              type="button"
              onClick={() => handleAdd(true)}
              className="flex-1 rounded-full bg-brand px-6 py-3.5 text-sm font-bold text-white shadow-card transition hover:bg-brand-dark active:scale-[0.98]"
            >
              Order now
            </button>
          </div>
        </div>
      </div>

      {pairsWell.length > 0 ? (
        <section className="mt-14" aria-label="Pairs well with">
          <h2 className="font-display text-2xl font-bold tracking-tight">Pairs well with</h2>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
            {pairsWell.map((item) => (
              <ProductCard key={item.slug} product={item} />
            ))}
          </div>
        </section>
      ) : null}

      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden">
        <div className="flex items-center gap-3 px-4 py-3">
          <QuantityStepper
            value={quantity}
            label={product.name}
            onIncrement={() => setQuantity((q) => Math.min(q + 1, 20))}
            onDecrement={() => setQuantity((q) => Math.max(q - 1, 1))}
          />
          <button
            type="button"
            onClick={() => handleAdd(true)}
            className="flex flex-1 items-center justify-center gap-2 rounded-full bg-brand py-3.5 text-sm font-bold text-white shadow-card transition active:scale-[0.98]"
          >
            <MaterialIcon name="shopping_bag" className="text-lg" />
            Add · {formatPKR(total)}
          </button>
        </div>
      </div>
    </div>
  );
}
