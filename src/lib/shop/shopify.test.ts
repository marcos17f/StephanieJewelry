import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanSearch, mapProduct, createCheckout } from "./shopify";

const node = (over: object = {}) => ({
  id: "gid://shopify/Product/1", handle: "anel", title: "Anel", description: "d", availableForSale: true, tags: ["new"],
  images: { nodes: [{ url: "https://cdn/x.jpg", altText: null }] },
  collections: { nodes: [{ handle: "aneis" }] },
  priceRange: { minVariantPrice: { amount: "10.0" } },
  variants: { nodes: [{ id: "gid://shopify/ProductVariant/9", title: "Único", availableForSale: true, price: { amount: "10.0" } }] },
  ...over,
});

describe("mapProduct", () => {
  it("converte preço para número e imagens com alt", () => {
    const p = mapProduct(node());
    expect(p.price).toBe(10);
    expect(p.images[0]).toEqual({ url: "https://cdn/x.jpg", alt: "Anel" });
    expect(p.collections).toEqual(["aneis"]);
    expect(p.available).toBe(true);
  });
  it("esgotado fica indisponível", () => {
    expect(mapProduct(node({ availableForSale: false })).available).toBe(false);
  });
  it("preço zero ou ausente vira 'preço a confirmar'", () => {
    const p = mapProduct(node({ priceRange: { minVariantPrice: { amount: "0.0" } } }));
    expect(p.price).toBeNull();
    expect(p.priceNote).toBe("Preço a confirmar");
  });
  it("produto sem imagem não quebra", () => {
    expect(mapProduct(node({ images: { nodes: [] } })).images).toEqual([]);
  });
});

describe("cleanSearch", () => {
  it("remove caracteres especiais da busca", () => {
    expect(cleanSearch('anel" OR (x:y)')).toBe("anel OR xy");
  });
});

describe("createCheckout", () => {
  afterEach(() => vi.unstubAllGlobals());
  it("sem credenciais devolve erro claro, sem chamar a rede", async () => {
    const f = vi.fn();
    vi.stubGlobal("fetch", f);
    const r = await createCheckout([{ variantId: "a", quantity: 1 }], { domain: "", token: "" });
    expect(r).toEqual({ error: expect.stringContaining("Shopify") });
    expect(f).not.toHaveBeenCalled();
  });
  it("erro de rede vira mensagem, não exceção", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("boom")));
    const r = await createCheckout([{ variantId: "a", quantity: 1 }], { domain: "x.myshopify.com", token: "t" });
    expect("error" in r).toBe(true);
  });
  it("devolve a checkoutUrl da Shopify", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, json: async () => ({ data: { cartCreate: { cart: { checkoutUrl: "https://x/checkout" }, userErrors: [] } } }) }));
    const r = await createCheckout([{ variantId: "a", quantity: 2 }], { domain: "x.myshopify.com", token: "t" });
    expect(r).toEqual({ url: "https://x/checkout" });
  });
});
