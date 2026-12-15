// Ponto único de dados: as páginas só importam daqui.
// Com SHOPIFY_STORE_DOMAIN e SHOPIFY_STOREFRONT_TOKEN usa a Storefront API; sem elas, os dados de exemplo.
import * as sample from "./sample";
import * as shopify from "./shopify";
import type { Featured, Product } from "./types";

const impl = () => (shopify.shopifyEnabled() ? shopify : sample);

export const getProducts = (o?: { collection?: string }): Promise<Product[]> => impl().getProducts(o);
export const getProduct = (h: string): Promise<Product | null> => impl().getProduct(h);
export const getFeatured = (k: Featured): Promise<Product[]> => impl().getFeatured(k);
export const searchProducts = (q: string): Promise<Product[]> => impl().searchProducts(q);
export const getPage = (slug: string) => impl().getPage(slug);
export const checkout = (lines: { variantId: string; quantity: number }[]) =>
  shopify.shopifyEnabled() ? shopify.createCheckout(lines) : Promise.resolve({ error: "Modo exemplo: a loja ainda não está ligada à Shopify." } as const);

export { applyQuery, parseQuery } from "./query";
export type { Query } from "./query";
export type * from "./types";
