import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Filters } from "@/components/Filters";
import { ProductGrid } from "@/components/ProductGrid";
import { menu } from "@/data/menu";
import { applyQuery, getProducts, parseQuery } from "@/lib/shop";

const find = (handle: string) => menu.find((m) => m.handle === handle && m.href.startsWith("/collections/"));

export async function generateMetadata({ params }: PageProps<"/collections/[handle]">): Promise<Metadata> {
  const { handle } = await params;
  return { title: find(handle)?.label ?? "Coleção" };
}

export default async function CollectionPage({ params, searchParams }: PageProps<"/collections/[handle]">) {
  const { handle } = await params;
  const col = find(handle);
  if (!col) notFound();
  const q = parseQuery(await searchParams);
  const products = applyQuery(await getProducts({ collection: handle }), q);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="font-serif text-4xl sm:text-5xl">{col.label}</h1>
      <p className="mt-2 text-sm">{products.length} {products.length === 1 ? "produto" : "produtos"}</p>
      <div className="mt-8">
        <Filters q={q} />
        {products.length ? (
          <ProductGrid products={products} />
        ) : (
          <p className="py-16 text-center">Nenhum produto encontrado com esses filtros.</p>
        )}
      </div>
    </div>
  );
}
