"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useLocalStorageState } from "@/lib/use-local-storage";
import {
  DELIVERY_FEE,
  FREE_DELIVERY_THRESHOLD,
  TAX_RATE,
  promos,
  type CrustId,
  type SizeId,
} from "@/lib/menu";

export type CartItem = {
  id: string;
  slug: string;
  name: string;
  image: string;
  unitPrice: number;
  quantity: number;
  size: SizeId | null;
  crust: CrustId | null;
  toppings: string[];
};

type AddCartItemInput = Omit<CartItem, "quantity"> & { quantity?: number };

export type Bill = {
  subtotal: number;
  discount: number;
  deliveryFee: number;
  tax: number;
  total: number;
  freeDeliveryUnlocked: boolean;
  amountToFreeDelivery: number;
};

type CartContextValue = {
  items: CartItem[];
  itemCount: number;
  bill: Bill;
  promoCode: string | null;
  promoError: string | null;
  addItem: (item: AddCartItemInput) => void;
  increment: (id: string) => void;
  decrement: (id: string) => void;
  removeItem: (id: string) => void;
  clear: () => void;
  applyPromo: (code: string) => boolean;
  removePromo: () => void;
};

const EMPTY_ITEMS: CartItem[] = [];
const NO_PROMO: string | null = null;

const CartContext = createContext<CartContextValue | null>(null);

function computeBill(items: CartItem[], promoCode: string | null): Bill {
  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const promo = promos.find((p) => p.code === promoCode) ?? null;

  let discount = 0;
  let deliveryFee = items.length === 0 ? 0 : DELIVERY_FEE;

  if (subtotal >= FREE_DELIVERY_THRESHOLD) deliveryFee = 0;

  if (promo) {
    if (promo.kind === "percent" && promo.value) {
      discount = Math.min((subtotal * promo.value) / 100, promo.cap ?? Infinity);
    }
    if (promo.kind === "free-delivery") {
      if (subtotal >= (promo.minSubtotal ?? 0)) deliveryFee = 0;
    }
    if (promo.kind === "bogo") {
      const mediums = items
        .filter((item) => item.size === "M")
        .flatMap((item) => Array.from({ length: item.quantity }, () => item.unitPrice))
        .sort((a, b) => a - b);
      if (mediums.length >= 2) discount = mediums[0];
    }
  }

  const taxable = Math.max(subtotal - discount, 0);
  const tax = taxable * TAX_RATE;
  const total = taxable + deliveryFee + tax;

  return {
    subtotal,
    discount,
    deliveryFee,
    tax,
    total,
    freeDeliveryUnlocked: deliveryFee === 0 && items.length > 0,
    amountToFreeDelivery: Math.max(FREE_DELIVERY_THRESHOLD - subtotal, 0),
  };
}

function validatePromo(code: string, items: CartItem[]): string | null {
  const promo = promos.find((p) => p.code === code.trim().toUpperCase());
  if (!promo) return "That code doesn't look right. Check and try again.";
  if (items.length === 0) return "Add something to your cart first.";
  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  if (promo.kind === "free-delivery" && subtotal < (promo.minSubtotal ?? 0)) {
    return `FREESHIP needs an order over Rs ${(promo.minSubtotal ?? 0).toLocaleString("en-PK")}.`;
  }
  if (promo.kind === "bogo") {
    const mediumCount = items
      .filter((item) => item.size === "M")
      .reduce((sum, item) => sum + item.quantity, 0);
    if (mediumCount < 2) return "BOGO needs two medium pizzas in the cart.";
  }
  return null;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useLocalStorageState<CartItem[]>("pizzboy_cart_v2", EMPTY_ITEMS);
  const [promoCode, setPromoCode] = useLocalStorageState<string | null>(
    "pizzboy_promo_v1",
    NO_PROMO,
  );
  const [promoError, setPromoError] = useState<string | null>(null);

  const addItem = useCallback(
    (input: AddCartItemInput) => {
    const qty = input.quantity ?? 1;
    setItems((prev) => {
      const existing = prev.find((item) => item.id === input.id);
      if (existing) {
        return prev.map((item) =>
          item.id === input.id ? { ...item, quantity: item.quantity + qty } : item,
        );
      }
        return [...prev, { ...input, quantity: qty }];
      });
    },
    [setItems],
  );

  const increment = useCallback(
    (id: string) => {
      setItems((prev) =>
        prev.map((item) => (item.id === id ? { ...item, quantity: item.quantity + 1 } : item)),
      );
    },
    [setItems],
  );

  const decrement = useCallback(
    (id: string) => {
      setItems((prev) =>
        prev
          .map((item) => (item.id === id ? { ...item, quantity: item.quantity - 1 } : item))
          .filter((item) => item.quantity > 0),
      );
    },
    [setItems],
  );

  const removeItem = useCallback(
    (id: string) => {
      setItems((prev) => prev.filter((item) => item.id !== id));
    },
    [setItems],
  );

  const clear = useCallback(() => {
    setItems([]);
    setPromoCode(null);
    setPromoError(null);
  }, [setItems, setPromoCode]);

  const applyPromo = useCallback(
    (code: string) => {
      const error = validatePromo(code, items);
      if (error) {
        setPromoError(error);
        return false;
      }
      setPromoCode(code.trim().toUpperCase());
      setPromoError(null);
      return true;
    },
    [items, setPromoCode],
  );

  const removePromo = useCallback(() => {
    setPromoCode(null);
    setPromoError(null);
  }, [setPromoCode]);

  const itemCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items],
  );

  const bill = useMemo(() => computeBill(items, promoCode), [items, promoCode]);

  const value = useMemo(
    () => ({
      items,
      itemCount,
      bill,
      promoCode,
      promoError,
      addItem,
      increment,
      decrement,
      removeItem,
      clear,
      applyPromo,
      removePromo,
    }),
    [items, itemCount, bill, promoCode, promoError, addItem, increment, decrement, removeItem, clear, applyPromo, removePromo],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}

export function cartItemId(slug: string, size: SizeId | null, crust: CrustId | null, toppingIds: string[]) {
  return `${slug}|${size ?? "std"}|${crust ?? "std"}|${[...toppingIds].sort().join(",")}`;
}
