"use client";
import { createContext, useContext, useEffect, useMemo, useReducer, useState } from "react";
import { cartReducer, cartTotal, parseStored, type Line } from "@/lib/cart";

const KEY = "stephanie-cart";

type Ctx = {
  lines: Line[];
  count: number;
  total: number;
  open: boolean;
  openCart: () => void;
  closeCart: () => void;
  add: (l: Omit<Line, "quantity">, quantity?: number) => void;
  remove: (variantId: string) => void;
  setQty: (variantId: string, quantity: number) => void;
};
const CartCtx = createContext<Ctx | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, dispatch] = useReducer(cartReducer, []);
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      dispatch({ type: "load", lines: parseStored(localStorage.getItem(KEY)) });
    } catch {}
    // Ler o localStorage só é possível no navegador, depois da hidratação.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return; // só grava depois de ler o que estava salvo
    try {
      localStorage.setItem(KEY, JSON.stringify(lines));
    } catch {}
  }, [lines, ready]);

  const value = useMemo<Ctx>(
    () => ({
      lines,
      count: lines.reduce((s, l) => s + l.quantity, 0),
      total: cartTotal(lines),
      open,
      openCart: () => setOpen(true),
      closeCart: () => setOpen(false),
      add: (line, quantity) => {
        dispatch({ type: "add", line, quantity });
        setOpen(true);
      },
      remove: (variantId) => dispatch({ type: "remove", variantId }),
      setQty: (variantId, quantity) => dispatch({ type: "qty", variantId, quantity }),
    }),
    [lines, open],
  );
  return <CartCtx.Provider value={value}>{children}</CartCtx.Provider>;
}

export function useCart() {
  const c = useContext(CartCtx);
  if (!c) throw new Error("useCart fora do CartProvider");
  return c;
}
