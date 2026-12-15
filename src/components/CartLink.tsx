"use client";
import Link from "next/link";
import { useCart } from "./CartProvider";

export function CartLink() {
  const { count } = useCart();
  return (
    <Link href="/cart" aria-label={`Carrinho, ${count} ${count === 1 ? "item" : "itens"}`} className="px-1">
      Carrinho{count > 0 && <span className="ml-1 rounded-full bg-gold px-1.5 text-xs text-cream">{count}</span>}
    </Link>
  );
}
