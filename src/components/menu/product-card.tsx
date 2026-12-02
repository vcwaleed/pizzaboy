"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart, cartItemId } from "@/components/cart/cart-provider";
import { useAuth } from "@/components/providers/auth-provider";
import { useToast } from "@/components/providers/toast-provider";
import { MaterialIcon } from "@/components/ui/material-icon";
import { VegDot } from "@/components/ui/veg-dot";
import { formatPKR, unitPriceFor, type Product } from "@/lib/menu";

export function ProductCard({ product }: { product: Product }) {
  const { addItem, items, increment, decrement } = useCart();
  const { isFavorite, toggleFavorite } = useAuth();
  const { toast } = useToast();

  const isSide = product.category === "sides";
  const defaultSize = isSide ? null : "M";
  const defaultCrust = isSide ? null : "classic";
  const quickId = cartItemId(product.slug, defaultSize, defaultCrust, []);
  const inCart = items.find((item) => item.id === quickId);
  const favorite = isFavorite(product.slug);

  const quickAdd = () => {
    addItem({
      id: quickId,
      slug: product.slug,
      name: product.name,
      image: product.image,
      unitPrice: unitPriceFor(product, "M", "classic", []),
      size: defaultSize,
      crust: defaultCrust,
      toppings: [],
    });
    toast({
      title: `${product.name} added`,
      message: isSide ? "In your cart" : "Medium · Classic crust",
      actionLabel: "View cart",
      actionHref: "/cart",
    });
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-lift">
      <div className="relative aspect-[4/3] overflow-hidden bg-cream">
        <Link href={`/pizza/${product.slug}`} aria-label={`View ${product.name}`}>
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 280px"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        </Link>
        {product.badge ? (
          <span className="absolute left-3 top-3 rounded-full bg-charcoal px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-paper">
            {product.badge}
          </span>
        ) : null}
        <button
          type="button"
          onClick={() => toggleFavorite(product.slug)}
          aria-label={favorite ? `Remove ${product.name} from favourites` : `Save ${product.name} to favourites`}
          aria-pressed={favorite}
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 shadow-card transition hover:scale-105 active:scale-95"
        >
          <MaterialIcon
            name="favorite"
            fill={favorite}
            className={`text-xl ${favorite ? "text-brand" : "text-ink-soft"}`}
          />
        </button>
        <span className="absolute bottom-3 left-3 flex items-center gap-1 rounded-full bg-white/95 px-2 py-1 text-xs font-bold shadow-card">
          <MaterialIcon name="star" fill className="text-sm text-amber-brand" />
          {product.rating.toFixed(1)}
          <span className="font-medium text-muted">({product.reviews})</span>
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-lg font-semibold leading-snug">
            <Link href={`/pizza/${product.slug}`} className="hover:text-brand">
              {product.name}
            </Link>
          </h3>
          <VegDot veg={product.veg} />
        </div>
        <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-muted">{product.description}</p>
        <p className="mt-2 text-xs font-medium text-muted">
          {product.kcal} kcal · {product.serves}
          {product.spicy ? <span className="ml-2 font-semibold text-brand">Spicy</span> : null}
        </p>

        <div className="mt-auto flex items-end justify-between gap-2 pt-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-muted">
              {isSide ? "Price" : "From"}
            </p>
            <p className="text-lg font-extrabold leading-none">{formatPKR(product.basePrice)}</p>
          </div>

          {inCart ? (
            <div className="flex items-center gap-1 rounded-full bg-brand p-1 text-white">
              <button
                type="button"
                onClick={() => decrement(quickId)}
                aria-label={`Remove one ${product.name}`}
                className="flex h-8 w-8 items-center justify-center rounded-full transition hover:bg-white/15 active:scale-95"
              >
                <MaterialIcon name="remove" className="text-lg" />
              </button>
              <span className="min-w-5 text-center text-sm font-bold">{inCart.quantity}</span>
              <button
                type="button"
                onClick={() => increment(quickId)}
                aria-label={`Add one more ${product.name}`}
                className="flex h-8 w-8 items-center justify-center rounded-full transition hover:bg-white/15 active:scale-95"
              >
                <MaterialIcon name="add" className="text-lg" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={quickAdd}
              className="flex items-center gap-1 rounded-full bg-brand px-4 py-2.5 text-sm font-bold text-white shadow-card transition hover:bg-brand-dark active:scale-[0.97]"
            >
              <MaterialIcon name="add" className="text-lg" />
              Add
            </button>
          )}
        </div>

        {!isSide ? (
          <Link
            href={`/pizza/${product.slug}`}
            className="mt-3 text-center text-xs font-semibold text-ink-soft underline-offset-4 hover:text-brand hover:underline"
          >
            Customise size, crust & toppings
          </Link>
        ) : null}
      </div>
    </article>
  );
}
