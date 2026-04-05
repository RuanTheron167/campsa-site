"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
} from "react";
import type { Product } from "@/lib/data";
import { formatZAR } from "@/lib/data";

export type CartLine = {
  productId: string;
  name: string;
  unitPrice: number;
  quantity: number;
};

type CartContextValue = {
  lines: CartLine[];
  itemCount: number;
  subtotal: number;
  formattedSubtotal: string;
  addProduct: (product: Product, qty?: number) => void;
  setQuantity: (productId: string, quantity: number) => void;
  removeLine: (productId: string) => void;
  clear: () => void;
};

const STORAGE_KEY = "campsa-cart-v1";

const CartContext = createContext<CartContextValue | null>(null);

function parseLines(raw: string): CartLine[] {
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (l): l is CartLine =>
        !!l &&
        typeof (l as CartLine).productId === "string" &&
        typeof (l as CartLine).name === "string" &&
        typeof (l as CartLine).unitPrice === "number" &&
        typeof (l as CartLine).quantity === "number",
    );
  } catch {
    return [];
  }
}

function emitCartChange() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("campsa-cart"));
  }
}

function subscribe(onChange: () => void) {
  if (typeof window === "undefined") return () => {};
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY || e.key === null) onChange();
  };
  const onLocal = () => onChange();
  window.addEventListener("storage", onStorage);
  window.addEventListener("campsa-cart", onLocal);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener("campsa-cart", onLocal);
  };
}

function getSnapshot(): string {
  if (typeof window === "undefined") return "[]";
  return localStorage.getItem(STORAGE_KEY) ?? "[]";
}

function getServerSnapshot(): string {
  return "[]";
}

function writeLines(lines: CartLine[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  emitCartChange();
}

function updateLines(updater: (prev: CartLine[]) => CartLine[]) {
  if (typeof window === "undefined") return;
  const prev = parseLines(localStorage.getItem(STORAGE_KEY) ?? "[]");
  writeLines(updater(prev));
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const raw = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const lines = useMemo(() => parseLines(raw), [raw]);

  const addProduct = useCallback((product: Product, qty = 1) => {
    updateLines((prev) => {
      const existing = prev.find((l) => l.productId === product.id);
      if (existing) {
        return prev.map((l) =>
          l.productId === product.id
            ? { ...l, quantity: l.quantity + qty }
            : l,
        );
      }
      return [
        ...prev,
        {
          productId: product.id,
          name: product.name,
          unitPrice: product.price,
          quantity: qty,
        },
      ];
    });
  }, []);

  const setQuantity = useCallback((productId: string, quantity: number) => {
    const q = Math.max(0, Math.floor(quantity));
    updateLines((prev) => {
      if (q === 0) return prev.filter((l) => l.productId !== productId);
      return prev.map((l) =>
        l.productId === productId ? { ...l, quantity: q } : l,
      );
    });
  }, []);

  const removeLine = useCallback((productId: string) => {
    updateLines((prev) => prev.filter((l) => l.productId !== productId));
  }, []);

  const clear = useCallback(() => writeLines([]), []);

  const value = useMemo(() => {
    const itemCount = lines.reduce((n, l) => n + l.quantity, 0);
    const subtotal = lines.reduce((n, l) => n + l.unitPrice * l.quantity, 0);
    return {
      lines,
      itemCount,
      subtotal,
      formattedSubtotal: formatZAR(subtotal),
      addProduct,
      setQuantity,
      removeLine,
      clear,
    };
  }, [lines, addProduct, setQuantity, removeLine, clear]);

  return (
    <CartContext.Provider value={value}>{children}</CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
