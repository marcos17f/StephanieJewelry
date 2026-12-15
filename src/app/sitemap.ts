import type { MetadataRoute } from "next";
import { menu } from "@/data/menu";
import { getProducts } from "@/lib/shop";

const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3450";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await getProducts().catch(() => []);
  return [
    "",
    ...menu.filter((m) => m.href.startsWith("/collections/")).map((m) => m.href),
    ...["sobre-nos", "contato", "envio", "reembolso", "privacidade"].map((s) => `/pages/${s}`),
    ...products.map((p) => `/products/${p.handle}`),
  ].map((path) => ({ url: `${base}${path}` }));
}
