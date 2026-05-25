"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { vouchers, type Voucher } from "@/lib/data";

export type CartItem = { voucher: Voucher; qty: number };

type CartContextValue = {
  items: CartItem[];
  count: number;
  subtotal: number;
  serviceFee: number;
  total: number;
  add: (v: Voucher) => void;
  increment: (id: string) => void;
  decrement: (id: string) => void;
  remove: (id: string) => void;
  clear: () => void;
  lastAdded: { voucher: Voucher; id: number } | null;
  dismissLastAdded: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEY = "gvh:cart";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => [
    { voucher: vouchers[2], qty: 1 },
  ]);
  const [lastAdded, setLastAdded] = useState<CartContextValue["lastAdded"]>(null);
  const [hydrated, setHydrated] = useState(false);

  // Load persisted cart on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed: { id: string; qty: number }[] = JSON.parse(raw);
        const restored = parsed
          .map(({ id, qty }) => {
            const voucher = vouchers.find((v) => v.id === id);
            return voucher ? { voucher, qty } : null;
          })
          .filter((x): x is CartItem => x !== null);
        if (restored.length > 0) setItems(restored);
        else if (raw === "[]") setItems([]);
      }
    } catch {
      /* ignore */
    }
    setHydrated(true);
  }, []);

  // Persist cart whenever it changes (after hydration)
  useEffect(() => {
    if (!hydrated) return;
    try {
      const minimal = items.map((i) => ({ id: i.voucher.id, qty: i.qty }));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(minimal));
    } catch {
      /* ignore */
    }
  }, [items, hydrated]);

  const add = useCallback((v: Voucher) => {
    setItems((curr) => {
      const existing = curr.find((i) => i.voucher.id === v.id);
      if (existing) {
        return curr.map((i) =>
          i.voucher.id === v.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...curr, { voucher: v, qty: 1 }];
    });
    setLastAdded({ voucher: v, id: Date.now() });
  }, []);

  const increment = useCallback((id: string) => {
    setItems((curr) =>
      curr.map((i) => (i.voucher.id === id ? { ...i, qty: i.qty + 1 } : i))
    );
  }, []);

  const decrement = useCallback((id: string) => {
    setItems((curr) =>
      curr
        .map((i) => (i.voucher.id === id ? { ...i, qty: i.qty - 1 } : i))
        .filter((i) => i.qty > 0)
    );
  }, []);

  const remove = useCallback((id: string) => {
    setItems((curr) => curr.filter((i) => i.voucher.id !== id));
  }, []);

  const clear = useCallback(() => setItems([]), []);
  const dismissLastAdded = useCallback(() => setLastAdded(null), []);

  const value = useMemo<CartContextValue>(() => {
    const subtotal = items.reduce(
      (sum, i) => sum + i.voucher.price * i.qty,
      0
    );
    const serviceFee = +(subtotal * 0.03).toFixed(2);
    const total = +(subtotal + serviceFee).toFixed(2);
    const count = items.reduce((n, i) => n + i.qty, 0);
    return {
      items,
      count,
      subtotal,
      serviceFee,
      total,
      add,
      increment,
      decrement,
      remove,
      clear,
      lastAdded,
      dismissLastAdded,
    };
  }, [items, lastAdded, add, increment, decrement, remove, clear, dismissLastAdded]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
