import { describe, expect, it } from "vitest";
import { applyQuery, parseQuery } from "./query";
import type { Product } from "./types";

const p = (handle: string, price: number | null, available = true): Product => ({
  id: handle, handle, title: handle, description: "", images: [], price, currency: "USD",
  available, collections: [], tags: [], variants: [],
});
const list = [p("a", 10), p("b", 5, false), p("c", 40), p("d", null)];

describe("parseQuery", () => {
  it("lê valores válidos", () => {
    expect(parseQuery({ available: "1", min: "5", max: "20", sort: "price-asc" })).toEqual({ available: true, min: 5, max: 20, sort: "price-asc" });
  });
  it("ignora valores inválidos", () => {
    expect(parseQuery({ min: "abc", max: "-3", sort: "hack" })).toEqual({ available: false });
  });
  it("ignora min > max", () => {
    expect(parseQuery({ min: "50", max: "10" })).toEqual({ available: false });
  });
  it("aceita array no parâmetro (usa o primeiro)", () => {
    expect(parseQuery({ min: ["5", "9"] }).min).toBe(5);
  });
});

describe("applyQuery", () => {
  it("filtra por disponibilidade", () => {
    expect(applyQuery(list, { available: true }).map((x) => x.handle)).toEqual(["a", "c", "d"]);
  });
  it("filtra por preço e esconde 'preço a confirmar' quando há filtro", () => {
    expect(applyQuery(list, { min: 6, max: 40 }).map((x) => x.handle)).toEqual(["a", "c"]);
  });
  it("ordena por preço, sem preço por último", () => {
    expect(applyQuery(list, { sort: "price-asc" }).map((x) => x.handle)).toEqual(["b", "a", "c", "d"]);
    expect(applyQuery(list, { sort: "price-desc" }).map((x) => x.handle)).toEqual(["c", "a", "b", "d"]);
  });
  it("não altera a lista original", () => {
    applyQuery(list, { sort: "price-desc" });
    expect(list.map((x) => x.handle)).toEqual(["a", "b", "c", "d"]);
  });
});
