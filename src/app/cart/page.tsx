import type { Metadata } from "next";
import { CartView } from "@/components/CartView";

export const metadata: Metadata = { title: "Carrinho" };

export default function CartPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="font-serif text-4xl sm:text-5xl">Carrinho</h1>
      <div className="mt-8"><CartView /></div>
    </div>
  );
}
