"use server";
import { checkout } from "@/lib/shop";

/** Valida o que veio do navegador antes de falar com a Shopify. */
export async function startCheckout(lines: { variantId: string; quantity: number }[]) {
  const ok =
    Array.isArray(lines) &&
    lines.length > 0 &&
    lines.length <= 50 &&
    lines.every((l) => typeof l.variantId === "string" && l.variantId.length < 200 && Number.isInteger(l.quantity) && l.quantity >= 1 && l.quantity <= 99);
  if (!ok) return { error: "Carrinho inválido." } as const;
  return checkout(lines.map((l) => ({ variantId: l.variantId, quantity: l.quantity })));
}
