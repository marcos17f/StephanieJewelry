import type { Featured, Product } from "./types";

// Modo Shopify (Storefront API). Credenciais só por variáveis de ambiente.
const VERSION = process.env.SHOPIFY_API_VERSION || "2026-10";
export type Creds = { domain: string; token: string };
export const envCreds = (): Creds => ({
  domain: process.env.SHOPIFY_STORE_DOMAIN ?? "",
  token: process.env.SHOPIFY_STOREFRONT_TOKEN ?? "",
});
export const shopifyEnabled = () => {
  const c = envCreds();
  return !!(c.domain && c.token);
};

async function gql<T>(query: string, variables: object = {}, c: Creds = envCreds()): Promise<T> {
  const res = await fetch(`https://${c.domain}/api/${VERSION}/graphql.json`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Shopify-Storefront-Access-Token": c.token },
    body: JSON.stringify({ query, variables }),
    next: { revalidate: 60 },
  });
  if (!res.ok) throw new Error(`Shopify respondeu ${res.status}`);
  const json = await res.json();
  if (json.errors) throw new Error(`Shopify: ${JSON.stringify(json.errors).slice(0, 200)}`);
  return json.data as T;
}

const PRODUCT = `
  id handle title description availableForSale tags
  images(first: 6) { nodes { url altText } }
  collections(first: 10) { nodes { handle } }
  priceRange { minVariantPrice { amount } }
  variants(first: 20) { nodes { id title availableForSale price { amount } } }
`;

type Node = {
  id: string; handle: string; title: string; description: string; availableForSale: boolean; tags: string[];
  images: { nodes: { url: string; altText: string | null }[] };
  collections: { nodes: { handle: string }[] };
  priceRange: { minVariantPrice: { amount: string } };
  variants: { nodes: { id: string; title: string; availableForSale: boolean; price: { amount: string } }[] };
};

const toPrice = (amount: string) => {
  const n = Number(amount);
  return Number.isFinite(n) && n > 0 ? n : null;
};

export function mapProduct(n: Node): Product {
  const price = toPrice(n.priceRange.minVariantPrice.amount);
  return {
    id: n.id,
    handle: n.handle,
    title: n.title,
    description: n.description,
    images: n.images.nodes.map((i) => ({ url: i.url, alt: i.altText || n.title })),
    price,
    currency: "USD",
    available: n.availableForSale,
    collections: n.collections.nodes.map((c) => c.handle),
    tags: n.tags,
    variants: n.variants.nodes.map((v) => ({ id: v.id, title: v.title, available: v.availableForSale, price: toPrice(v.price.amount) })),
    ...(price === null && { priceNote: "Preço a confirmar" }),
  };
}

/** Deixa só letras, números e espaço (e preserva OR) para não injetar sintaxe de busca. */
export const cleanSearch = (q: string) => q.replace(/[^\p{L}\p{N}\s]/gu, "").replace(/\s+/g, " ").trim();

export async function getProducts(opts: { collection?: string } = {}): Promise<Product[]> {
  const c = opts.collection;
  if (!c || c === "all") {
    const d = await gql<{ products: { nodes: Node[] } }>(`query { products(first: 250) { nodes { ${PRODUCT} } } }`);
    return d.products.nodes.map(mapProduct);
  }
  const d = await gql<{ collection: { products: { nodes: Node[] } } | null }>(
    `query($h: String!) { collection(handle: $h) { products(first: 250) { nodes { ${PRODUCT} } } } }`, { h: c });
  return (d.collection?.products.nodes ?? []).map(mapProduct);
}

export async function getProduct(handle: string): Promise<Product | null> {
  const d = await gql<{ product: Node | null }>(`query($h: String!) { product(handle: $h) { ${PRODUCT} } }`, { h: handle });
  return d.product ? mapProduct(d.product) : null;
}

export async function getFeatured(kind: Featured): Promise<Product[]> {
  let list: Product[];
  if (kind === "mens-chains") list = await getProducts({ collection: "correntes-masculinas" });
  else if (kind === "fake-piercing") list = await getProducts({ collection: "piercing-fake" });
  else {
    const sort = kind === "new" ? "CREATED_AT" : "BEST_SELLING";
    const d = await gql<{ products: { nodes: Node[] } }>(
      `query($s: ProductSortKeys) { products(first: 24, sortKey: $s, reverse: ${kind === "new"}) { nodes { ${PRODUCT} } } }`, { s: sort });
    list = d.products.nodes.map(mapProduct);
  }
  return list.filter((p) => p.available);
}

export async function searchProducts(q: string): Promise<Product[]> {
  const t = cleanSearch(q);
  if (!t) return [];
  const d = await gql<{ products: { nodes: Node[] } }>(
    `query($q: String!) { products(first: 48, query: $q) { nodes { ${PRODUCT} } } }`, { q: `title:*${t}*` });
  return d.products.nodes.map(mapProduct);
}

const POLICY: Record<string, string> = { envio: "shippingPolicy", reembolso: "refundPolicy", privacidade: "privacyPolicy" };

/** Páginas (Sobre nós, Contato) e políticas vêm da Shopify; nada é inventado aqui. */
export async function getPage(slug: string): Promise<{ title: string; html: string } | null> {
  const policy = POLICY[slug];
  if (policy) {
    const d = await gql<{ shop: Record<string, { title: string; body: string } | null> }>(`query { shop { ${policy} { title body } } }`);
    const p = d.shop[policy];
    return p ? { title: p.title, html: p.body } : null;
  }
  const d = await gql<{ page: { title: string; body: string } | null }>(`query($h: String!) { page(handle: $h) { title body } }`, { h: slug });
  return d.page ? { title: d.page.title, html: d.page.body } : null;
}

/** Cria o carrinho na Shopify e devolve a URL do checkout. */
export async function createCheckout(
  lines: { variantId: string; quantity: number }[],
  c: Creds = envCreds(),
): Promise<{ url: string } | { error: string }> {
  if (!c.domain || !c.token) return { error: "Shopify não configurada (modo exemplo)." };
  try {
    const d = await gql<{ cartCreate: { cart: { checkoutUrl: string } | null; userErrors: { message: string }[] } }>(
      `mutation($lines: [CartLineInput!]!) { cartCreate(input: { lines: $lines }) { cart { checkoutUrl } userErrors { message } } }`,
      { lines: lines.map((l) => ({ merchandiseId: l.variantId, quantity: l.quantity })) }, c);
    const { cart, userErrors } = d.cartCreate;
    if (!cart) return { error: userErrors[0]?.message ?? "Não foi possível criar o checkout." };
    return { url: cart.checkoutUrl };
  } catch {
    return { error: "Não foi possível falar com a loja agora. Tente de novo em instantes." };
  }
}
