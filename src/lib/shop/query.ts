import type { Product } from "./types";

export type Sort = "price-asc" | "price-desc";
export type Query = { available?: boolean; min?: number; max?: number; sort?: Sort };
type Params = Record<string, string | string[] | undefined>;

const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
const num = (v: string | string[] | undefined) => {
  const s = first(v);
  if (s === undefined || s.trim() === "") return undefined;
  const n = Number(s);
  return Number.isFinite(n) && n >= 0 ? n : undefined;
};

/** Converte os parâmetros da URL em filtros seguros; valores inválidos são ignorados. */
export function parseQuery(sp: Params): Query {
  const q: Query = { available: first(sp.available) === "1" };
  let min = num(sp.min);
  let max = num(sp.max);
  if (min !== undefined && max !== undefined && min > max) min = max = undefined;
  if (min !== undefined) q.min = min;
  if (max !== undefined) q.max = max;
  const sort = first(sp.sort);
  if (sort === "price-asc" || sort === "price-desc") q.sort = sort;
  return q;
}

export function applyQuery(products: Product[], q: Query): Product[] {
  const priced = q.min !== undefined || q.max !== undefined;
  const out = products.filter((p) => {
    if (q.available && !p.available) return false;
    if (priced) {
      if (p.price === null) return false;
      if (q.min !== undefined && p.price < q.min) return false;
      if (q.max !== undefined && p.price > q.max) return false;
    }
    return true;
  });
  if (q.sort) {
    const dir = q.sort === "price-asc" ? 1 : -1;
    out.sort((a, b) => {
      if (a.price === null) return b.price === null ? 0 : 1;
      if (b.price === null) return -1;
      return (a.price - b.price) * dir;
    });
  }
  return out;
}
