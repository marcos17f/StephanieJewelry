import { describe, expect, it } from "vitest";
import { getFeatured, getProduct, getProducts, searchProducts } from "./index";

describe("adaptador (modo exemplo)", () => {
  it("destaques nunca trazem produto esgotado", async () => {
    for (const k of ["new", "best", "mens-chains", "fake-piercing"] as const) {
      const items = await getFeatured(k);
      expect(items.every((p) => p.available)).toBe(true);
    }
  });
  it("lançamentos e mais vendidos não ficam vazios", async () => {
    expect((await getFeatured("new")).length).toBeGreaterThan(3);
    expect((await getFeatured("best")).length).toBeGreaterThan(3);
  });
  it("coleção filtra por handle e sem coleção devolve tudo", async () => {
    expect((await getProducts()).length).toBeGreaterThan(40);
    const aneis = await getProducts({ collection: "aneis" });
    expect(aneis.length).toBeGreaterThan(0);
    expect(aneis.every((p) => p.collections.includes("aneis"))).toBe(true);
  });
  it("produto inexistente devolve null", async () => {
    expect(await getProduct("nao-existe")).toBeNull();
  });
  it("busca vazia devolve lista vazia e ignora acento e caixa", async () => {
    expect(await searchProducts("   ")).toEqual([]);
    expect((await searchProducts("aneis")).length).toBeGreaterThan(0);
    expect((await searchProducts("ANÉIS")).length).toBeGreaterThan(0);
  });
  it("piercing fake aparece como preço a confirmar", async () => {
    const p = await getProduct("piercing-fake");
    expect(p?.price).toBeNull();
    expect(p?.priceNote).toBe("Preço a confirmar");
  });
});
