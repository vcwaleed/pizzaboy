"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  type ReactNode,
} from "react";
import { useLocalStorageState } from "@/lib/use-local-storage";
import type { Bill, CartItem } from "@/components/cart/cart-provider";

export type OrderStatus = "Placed" | "Preparing" | "On the way" | "Delivered";

export type Order = {
  id: string;
  createdAt: string;
  items: CartItem[];
  bill: Bill;
  promoCode: string | null;
  customer: { name: string; phone: string; address: string; notes?: string };
  payment: "cod" | "card";
  etaMinutes: number;
};

type PlaceOrderInput = {
  items: CartItem[];
  bill: Bill;
  promoCode: string | null;
  customer: Order["customer"];
  payment: Order["payment"];
};

type OrdersContextValue = {
  orders: Order[];
  placeOrder: (payload: PlaceOrderInput) => Order | null;
  getOrder: (id: string) => Order | undefined;
};

const EMPTY_ORDERS: Order[] = [];
const OrdersContext = createContext<OrdersContextValue | null>(null);

export function statusForOrder(order: Order, now = Date.now()): OrderStatus {
  const elapsedMinutes = (now - new Date(order.createdAt).getTime()) / 60000;
  if (elapsedMinutes < 2) return "Placed";
  if (elapsedMinutes < 12) return "Preparing";
  if (elapsedMinutes < order.etaMinutes) return "On the way";
  return "Delivered";
}

export function OrdersProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useLocalStorageState<Order[]>("pizzboy_orders_v2", EMPTY_ORDERS);

  const placeOrder = useCallback(
    (payload: PlaceOrderInput) => {
    if (payload.items.length === 0) return null;
    const order: Order = {
      id: `PB-${Date.now().toString().slice(-6)}`,
      createdAt: new Date().toISOString(),
      items: payload.items,
      bill: payload.bill,
      promoCode: payload.promoCode,
      customer: payload.customer,
      payment: payload.payment,
      etaMinutes: 35,
    };
      setOrders((prev) => [order, ...prev]);
      return order;
    },
    [setOrders],
  );

  const getOrder = useCallback((id: string) => orders.find((o) => o.id === id), [orders]);

  const value = useMemo(() => ({ orders, placeOrder, getOrder }), [orders, placeOrder, getOrder]);

  return <OrdersContext.Provider value={value}>{children}</OrdersContext.Provider>;
}

export function useOrders() {
  const ctx = useContext(OrdersContext);
  if (!ctx) throw new Error("useOrders must be used inside OrdersProvider");
  return ctx;
}
