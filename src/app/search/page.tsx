import type { Metadata } from "next";
import { ProductGrid } from "@/components/ProductGrid";
import { searchProducts } from "@/lib/shop";

export const metadata: Metadata = { title: "Buscar" };

export default async function SearchPage({ searchParams }: PageProps<"/search">) {
  const raw = (await searchParams).q;
  const q = (Array.isArray(raw) ? raw[0] : raw)?.slice(0, 80) ?? "";
  const results = q.trim() ? await searchProducts(q) : [];

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="font-serif text-4xl sm:text-5xl">Buscar</h1>
      <form role="search" method="get" className="mt-6 flex max-w-xl gap-3">
        <label htmlFor="q" className="sr-only">O que você procura?</label>
        <input id="q" name="q" defaultValue={q} placeholder="Anéis, colares, relógios..." className="flex-1 border border-ink/30 bg-cream px-4 py-3" />
        <button className="bg-ink px-6 py-3 text-sm text-cream hover:bg-gold">Buscar</button>
      </form>
      <div className="mt-10">
        {!q.trim() ? (
          <p>Digite o nome de uma peça para buscar.</p>
        ) : results.length ? (
          <ProductGrid products={results} />
        ) : (
          <p>Nenhum resultado para &ldquo;{q}&rdquo;.</p>
        )}
      </div>
    </div>
  );
}
