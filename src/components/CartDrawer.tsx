"use client";
import { useEffect, useRef } from "react";
import { CartView } from "./CartView";
import { useCart } from "./CartProvider";

// Gaveta lateral do carrinho. <dialog> dá foco preso, Esc e camada acima de tudo de graça.
export function CartDrawer() {
  const { open, closeCart } = useCart();
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      onClose={closeCart}
      onClick={(e) => e.target === ref.current && closeCart()}
      aria-label="Carrinho"
      className="drawer fixed inset-y-0 left-auto right-0 m-0 h-dvh max-h-none w-full max-w-md overflow-y-auto bg-cream p-0 text-ink backdrop:bg-ink/40"
    >
      <div className="flex items-center justify-between border-b border-beige px-5 py-4">
        <h2 className="font-serif text-2xl">Seu carrinho</h2>
        <button onClick={closeCart} aria-label="Fechar carrinho" className="px-2 text-2xl leading-none">×</button>
      </div>
      <div className="px-5 py-4">
        <CartView compact />
      </div>
    </dialog>
  );
}
