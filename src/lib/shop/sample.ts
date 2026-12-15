import { sampleProducts } from "@/data/sample-products";
import type { Featured, Product } from "./types";

const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

export async function getProducts(opts: { collection?: string } = {}): Promise<Product[]> {
  const c = opts.collection;
  return !c || c === "all" ? sampleProducts : sampleProducts.filter((p) => p.collections.includes(c));
}

export async function getProduct(handle: string): Promise<Product | null> {
  return sampleProducts.find((p) => p.handle === handle) ?? null;
}

const featured: Record<Featured, (p: Product) => boolean> = {
  new: (p) => p.tags.includes("new"),
  best: (p) => p.tags.includes("best"),
  "mens-chains": (p) => p.collections.includes("correntes-masculinas"),
  "fake-piercing": (p) => p.collections.includes("piercing-fake"),
};

/** Destaques nunca incluem produto esgotado. */
export async function getFeatured(kind: Featured): Promise<Product[]> {
  return sampleProducts.filter((p) => p.available && featured[kind](p));
}

export async function searchProducts(q: string): Promise<Product[]> {
  const t = norm(q).trim();
  if (!t) return [];
  return sampleProducts.filter((p) => norm(p.title).includes(t));
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export async function getPage(_slug?: string): Promise<{ title: string; html: string } | null> {
  return null; // o texto das páginas e políticas vem da Shopify
}
