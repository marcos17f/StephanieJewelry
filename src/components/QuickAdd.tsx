"use client";
import type { Product } from "@/lib/shop";
import { useCart } from "./CartProvider";

// Botão "Adicionar" direto no card (só para produto de variante única, com preço e em estoque).
export function QuickAdd({ product: p }: { product: Product }) {
  const { add } = useCart();
  const v = p.variants.length === 1 ? p.variants[0] : null;
  if (!p.available || !v || !v.available || v.price === null) return null;
  const price = v.price;
  return (
    <button
      type="button"
      onClick={() => add({ variantId: v.id, productHandle: p.handle, title: p.title, price, image: p.images[0]?.url, available: true })}
      aria-label={`Adicionar ${p.title} ao carrinho`}
      className="btn btn-ghost mt-2 w-full rounded-full px-3 py-2.5 text-xs uppercase tracking-widest"
    >
      Adicionar
    </button>
  );
}
