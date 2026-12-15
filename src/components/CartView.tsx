"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, useTransition } from "react";
import { startCheckout } from "@/app/actions";
import { hasUnavailable } from "@/lib/cart";
import { formatPrice } from "@/lib/format";
import { useCart } from "./CartProvider";

export function CartView({ compact = false }: { compact?: boolean }) {
  const { lines, total, remove, setQty, closeCart } = useCart();
  const [error, setError] = useState("");
  const [pending, start] = useTransition();
  const blocked = hasUnavailable(lines);

  if (!lines.length) {
    return (
      <div className="py-16 text-center">
        <p>Seu carrinho está vazio.</p>
        <Link href="/collections/all" onClick={closeCart} className="btn btn-solid mt-6 px-7 py-3 text-sm">Ver produtos</Link>
      </div>
    );
  }

  return (
    <div className={compact ? "space-y-6" : "grid gap-10 lg:grid-cols-[1fr_320px]"}>
      <ul className="divide-y divide-beige">
        {lines.map((l) => (
          <li key={l.variantId} className="flex gap-4 py-5">
            <div className="relative h-28 w-24 shrink-0 overflow-hidden bg-beige">
              {l.image && <Image src={l.image} alt="" fill sizes="96px" className="object-cover" />}
            </div>
            <div className="flex-1">
              <Link href={`/products/${l.productHandle}`} onClick={closeCart} className="font-serif text-xl">{l.title}</Link>
              <p className="text-sm">{formatPrice(l.price)}</p>
              {!l.available && <p className="mt-1 text-sm text-red-800">Este item esgotou. Remova para continuar.</p>}
              <div className="mt-3 flex items-center gap-4 text-sm">
                <label>
                  <span className="sr-only">Quantidade de {l.title}</span>
                  <input type="number" min={1} max={99} value={l.quantity} onChange={(e) => setQty(l.variantId, Number(e.target.value))} className="w-16 border border-ink/30 bg-cream px-2 py-1" />
                </label>
                <button onClick={() => remove(l.variantId)} className="underline decoration-gold underline-offset-4">Remover</button>
              </div>
            </div>
          </li>
        ))}
      </ul>
      <aside className={`h-fit bg-beige p-6 ${compact ? "" : "lg:sticky lg:top-28"}`}>
        <p className="flex justify-between text-lg"><span>Total</span><span>{formatPrice(total)}</span></p>
        <p className="mt-1 text-xs">Frete e impostos são calculados no checkout.</p>
        <button
          disabled={blocked || pending}
          onClick={() =>
            start(async () => {
              setError("");
              const r = await startCheckout(lines.map((l) => ({ variantId: l.variantId, quantity: l.quantity })));
              if ("error" in r) setError(r.error);
              else window.location.href = r.url;
            })
          }
          className="btn btn-solid mt-5 w-full px-6 py-4 text-sm uppercase tracking-widest disabled:cursor-not-allowed disabled:opacity-50"
        >
          {pending ? "Aguarde..." : "Finalizar compra"}
        </button>
        {compact && (
          <Link href="/cart" onClick={closeCart} className="mt-3 block text-center text-sm underline decoration-gold underline-offset-4">Ver carrinho completo</Link>
        )}
        {error && <p role="alert" className="mt-3 text-sm text-red-800">{error}</p>}
      </aside>
    </div>
  );
}
