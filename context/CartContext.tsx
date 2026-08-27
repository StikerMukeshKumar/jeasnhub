"use client";

import { createContext, useContext, useMemo, useState, useCallback, ReactNode } from "react";
import { Product } from "@/lib/products";

export type CartLine = {
  key: string;
  product: Product;
  size: string;
  quantity: number;
};

type CartContextType = {
  lines: CartLine[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addToCart: (product: Product, size: string, quantity?: number) => void;
  removeFromCart: (key: string) => void;
  updateQuantity: (key: string, quantity: number) => void;
  subtotal: number;
  count: number;
  lastAdded: CartLine | null;
};

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [lastAdded, setLastAdded] = useState<CartLine | null>(null);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const addToCart = useCallback((product: Product, size: string, quantity = 1) => {
    const key = `${product.id}-${size}`;
    setLines((prev) => {
      const existing = prev.find((l) => l.key === key);
      let next: CartLine[];
      if (existing) {
        next = prev.map((l) => (l.key === key ? { ...l, quantity: l.quantity + quantity } : l));
      } else {
        next = [...prev, { key, product, size, quantity }];
      }
      const added = next.find((l) => l.key === key) ?? null;
      setLastAdded(added);
      return next;
    });
    setIsOpen(true);
  }, []);

  const removeFromCart = useCallback((key: string) => {
    setLines((prev) => prev.filter((l) => l.key !== key));
  }, []);

  const updateQuantity = useCallback((key: string, quantity: number) => {
    setLines((prev) =>
      prev.map((l) => (l.key === key ? { ...l, quantity: Math.max(1, quantity) } : l)).filter((l) => l.quantity > 0)
    );
  }, []);

  const subtotal = useMemo(
    () => lines.reduce((sum, l) => sum + l.product.price * l.quantity, 0),
    [lines]
  );
  const count = useMemo(() => lines.reduce((sum, l) => sum + l.quantity, 0), [lines]);

  const value: CartContextType = {
    lines,
    isOpen,
    openCart,
    closeCart,
    addToCart,
    removeFromCart,
    updateQuantity,
    subtotal,
    count,
    lastAdded,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
