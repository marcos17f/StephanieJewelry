"use client";
import { useState } from "react";
import type { Product } from "@/lib/shop";
import { useCart } from "./CartProvider";

export function AddToCart({ product: p }: { product: Product }) {
  const { add } = useCart();
  const available = p.variants.filter((v) => v.available && v.price !== null);
  const [variantId, setVariantId] = useState(available[0]?.id ?? "");
  const [qty, setQty] = useState(1);
  const variant = p.variants.find((v) => v.id === variantId);

  if (!p.available || !variant || variant.price === null) {
    return (
      <button disabled className="w-full cursor-not-allowed rounded-full bg-ink/20 px-6 py-4 text-sm uppercase tracking-widest text-ink/60">
        {p.available ? "Preço a confirmar" : "Esgotado"}
      </button>
    );
  }
  const step = (d: number) => setQty((q) => Math.min(99, Math.max(1, q + d)));
  return (
    <div className="space-y-4">
      {p.variants.length > 1 && (
        <label className="block text-sm">
          Opção
          <select value={variantId} onChange={(e) => setVariantId(e.target.value)} className="mt-1 block w-full rounded-full border border-ink/30 bg-cream px-4 py-2">
            {p.variants.map((v) => (
              <option key={v.id} value={v.id} disabled={!v.available}>
                {v.title}{v.available ? "" : " (esgotado)"}
              </option>
            ))}
          </select>
        </label>
      )}
      <div>
        <span id="qty-label" className="block text-sm">Quantidade</span>
        <div role="group" aria-labelledby="qty-label" className="mt-1 inline-flex items-center rounded-full border border-ink/30">
          <button type="button" onClick={() => step(-1)} disabled={qty <= 1} aria-label="Diminuir quantidade" className="h-11 w-11 rounded-full text-xl hover:bg-beige disabled:opacity-40">−</button>
          <input
            type="number" min={1} max={99} value={qty} aria-label="Quantidade"
            onChange={(e) => setQty(Math.min(99, Math.max(1, Math.trunc(Number(e.target.value)) || 1)))}
            className="h-11 w-14 bg-transparent text-center [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
          />
          <button type="button" onClick={() => step(1)} disabled={qty >= 99} aria-label="Aumentar quantidade" className="h-11 w-11 rounded-full text-xl hover:bg-beige disabled:opacity-40">+</button>
        </div>
      </div>
      <button
        onClick={() => add({ variantId: variant.id, productHandle: p.handle, title: p.title, price: variant.price!, image: p.images[0]?.url, available: true }, qty)}
        className="btn btn-solid w-full rounded-full px-6 py-4 text-sm uppercase tracking-widest"
      >
        Adicionar ao carrinho
      </button>
    </div>
  );
}
