import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AddToCart } from "@/components/AddToCart";
import { Gallery } from "@/components/Gallery";
import { formatPrice } from "@/lib/format";
import { getProduct } from "@/lib/shop";

export async function generateMetadata({ params }: PageProps<"/products/[handle]">): Promise<Metadata> {
  const p = await getProduct((await params).handle);
  return { title: p?.title ?? "Produto", description: p?.description.slice(0, 160) };
}

export default async function ProductPage({ params }: PageProps<"/products/[handle]">) {
  const p = await getProduct((await params).handle);
  if (!p) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.title,
    description: p.description,
    image: p.images.map((i) => i.url),
    ...(p.price !== null && {
      offers: {
        "@type": "Offer",
        priceCurrency: p.currency,
        price: p.price,
        availability: p.available ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      },
    }),
  };

  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-2">
      <Gallery images={p.images} title={p.title} soldOut={!p.available} />
      <div>
        <h1 className="font-serif text-4xl sm:text-5xl">{p.title}</h1>
        <p className="mt-3 text-xl">{formatPrice(p.price)}</p>
        {p.priceNote && p.price !== null && <p className="text-sm">{p.priceNote}</p>}
        <p className="mt-6">{p.description}</p>
        <div className="mt-8">
          <AddToCart product={p} />
        </div>
        <p className="mt-6 text-xs">We ship nationwide · We accept Venmo · Parcele em 4x</p>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </div>
  );
}
