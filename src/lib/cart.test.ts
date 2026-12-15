import { describe, expect, it } from "vitest";
import { cartReducer, cartTotal, hasUnavailable, type Line } from "./cart";

const l = (id: string, price = 10, available = true): Omit<Line, "quantity"> => ({
  variantId: id, productHandle: id, title: id, price, available,
});

describe("cartReducer", () => {
  it("soma a quantidade ao adicionar a mesma variante", () => {
    let s = cartReducer([], { type: "add", line: l("a") });
    s = cartReducer(s, { type: "add", line: l("a") });
    expect(s).toHaveLength(1);
    expect(s[0].quantity).toBe(2);
  });
  it("adiciona a quantidade pedida e respeita o limite de 99", () => {
    let s = cartReducer([], { type: "add", line: l("a"), quantity: 3 });
    expect(s[0].quantity).toBe(3);
    s = cartReducer(s, { type: "add", line: l("a"), quantity: 500 });
    expect(s[0].quantity).toBe(99);
    expect(cartReducer([], { type: "add", line: l("b"), quantity: Number.NaN })[0].quantity).toBe(1);
  });
  it("remove a linha", () => {
    const s = cartReducer(cartReducer([], { type: "add", line: l("a") }), { type: "remove", variantId: "a" });
    expect(s).toEqual([]);
  });
  it("quantidade mínima é 1 e máxima 99", () => {
    const s = cartReducer([], { type: "add", line: l("a") });
    expect(cartReducer(s, { type: "qty", variantId: "a", quantity: 0 })[0].quantity).toBe(1);
    expect(cartReducer(s, { type: "qty", variantId: "a", quantity: 500 })[0].quantity).toBe(99);
    expect(cartReducer(s, { type: "qty", variantId: "a", quantity: Number.NaN })[0].quantity).toBe(1);
  });
  it("não adiciona item esgotado", () => {
    expect(cartReducer([], { type: "add", line: l("a", 10, false) })).toEqual([]);
  });
  it("total soma preço x quantidade", () => {
    let s = cartReducer([], { type: "add", line: l("a", 10) });
    s = cartReducer(s, { type: "add", line: l("a", 10) });
    s = cartReducer(s, { type: "add", line: l("b", 5) });
    expect(cartTotal(s)).toBe(25);
  });
  it("detecta item que ficou esgotado", () => {
    const s: Line[] = [{ ...l("a"), quantity: 1 }, { ...l("b", 5, false), quantity: 1 }];
    expect(hasUnavailable(s)).toBe(true);
    expect(hasUnavailable([s[0]])).toBe(false);
  });
  it("carrinho salvo inválido é descartado", async () => {
    const { parseStored } = await import("./cart");
    expect(parseStored("não é json")).toEqual([]);
    expect(parseStored('[{"x":1}]')).toEqual([]);
    expect(parseStored(null)).toEqual([]);
  });
});
