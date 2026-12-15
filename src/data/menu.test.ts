import { describe, expect, it } from "vitest";
import { menu } from "./menu";

describe("menu", () => {
  it("tem os 17 itens da spec", () => {
    expect(menu).toHaveLength(17);
  });
  it("não repete rótulo nem handle", () => {
    expect(new Set(menu.map((m) => m.label)).size).toBe(menu.length);
    expect(new Set(menu.map((m) => m.handle)).size).toBe(menu.length);
  });
  it("usa acentos corretos", () => {
    expect(menu.map((m) => m.label)).toContain("Anéis");
  });
  it("handles são slugs sem acento nem espaço", () => {
    for (const m of menu) expect(m.handle).toMatch(/^[a-z0-9-]+$/);
  });
});
