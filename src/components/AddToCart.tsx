"use client";
import { useState } from "react";
import type { Product } from "@/lib/shop";
import { useCart } from "./CartProvider";

export function AddToCart({ product: p }: { product: Product }) {
  const { add } = useCart();
  const available = p.variants.filter((v) => v.available && v.price !== null);
  const [variantId, setVariantId] = useState(available[0]?.id ?? "");
  const [added, setAdded] = useState(false);
  const variant = p.variants.find((v) => v.id === variantId);

  if (!p.available || !variant || variant.price === null) {
    return (
      <button disabled className="w-full cursor-not-allowed bg-ink/20 px-6 py-4 text-sm uppercase tracking-widest text-ink/60">
        {p.available ? "Preço a confirmar" : "Esgotado"}
      </button>
    );
  }
  return (
    <div className="space-y-4">
      {p.variants.length > 1 && (
        <label className="block text-sm">
          Opção
          <select value={variantId} onChange={(e) => setVariantId(e.target.value)} className="mt-1 block w-full border border-ink/30 bg-cream px-3 py-2">
            {p.variants.map((v) => (
              <option key={v.id} value={v.id} disabled={!v.available}>
                {v.title}{v.available ? "" : " (esgotado)"}
              </option>
            ))}
          </select>
        </label>
      )}
      <button
        onClick={() => {
          add({ variantId: variant.id, productHandle: p.handle, title: p.title, price: variant.price!, image: p.images[0]?.url, available: true });
          setAdded(true);
        }}
        className="w-full bg-ink px-6 py-4 text-sm uppercase tracking-widest text-cream hover:bg-gold"
      >
        Adicionar ao carrinho
      </button>
      <p role="status" className="min-h-5 text-sm text-gold">{added ? "Adicionado ao carrinho." : ""}</p>
    </div>
  );
}
