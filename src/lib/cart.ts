export type Line = {
  variantId: string;
  productHandle: string;
  title: string;
  price: number;
  image?: string;
  available: boolean;
  quantity: number;
};

export type Action =
  | { type: "add"; line: Omit<Line, "quantity">; quantity?: number }
  | { type: "remove"; variantId: string }
  | { type: "qty"; variantId: string; quantity: number }
  | { type: "load"; lines: Line[] }
  | { type: "clear" };

const clamp = (n: number) => (Number.isFinite(n) ? Math.min(99, Math.max(1, Math.trunc(n))) : 1);

export function cartReducer(state: Line[], a: Action): Line[] {
  switch (a.type) {
    case "add": {
      if (!a.line.available) return state;
      const n = clamp(a.quantity ?? 1);
      const hit = state.find((l) => l.variantId === a.line.variantId);
      if (hit) return state.map((l) => (l === hit ? { ...l, quantity: clamp(l.quantity + n) } : l));
      return [...state, { ...a.line, quantity: n }];
    }
    case "remove":
      return state.filter((l) => l.variantId !== a.variantId);
    case "qty":
      return state.map((l) => (l.variantId === a.variantId ? { ...l, quantity: clamp(a.quantity) } : l));
    case "load":
      return a.lines;
    case "clear":
      return [];
  }
}

export const cartTotal = (lines: Line[]) => lines.reduce((s, l) => s + l.price * l.quantity, 0);
export const hasUnavailable = (lines: Line[]) => lines.some((l) => !l.available);

const isLine = (x: unknown): x is Line => {
  const l = x as Line;
  return !!l && typeof l.variantId === "string" && typeof l.title === "string" && typeof l.price === "number" && typeof l.quantity === "number";
};

/** Lê o carrinho salvo no navegador; qualquer coisa inválida vira carrinho vazio. */
export function parseStored(raw: string | null): Line[] {
  if (!raw) return [];
  try {
    const v = JSON.parse(raw);
    return Array.isArray(v) && v.every(isLine) ? v.map((l) => ({ ...l, quantity: clamp(l.quantity) })) : [];
  } catch {
    return [];
  }
}
