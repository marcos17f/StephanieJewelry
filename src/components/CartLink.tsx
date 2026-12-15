"use client";
import { useCart } from "./CartProvider";

// Abre a gaveta do carrinho (em vez de navegar).
export function CartLink() {
  const { count, openCart } = useCart();
  return (
    <button type="button" onClick={openCart} aria-haspopup="dialog" aria-label={`Abrir carrinho, ${count} ${count === 1 ? "item" : "itens"}`} className="px-1">
      Carrinho{count > 0 && <span className="ml-1 rounded-full bg-gold px-1.5 text-xs text-cream">{count}</span>}
    </button>
  );
}
