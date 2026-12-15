import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/shop";
import { Placeholder } from "./Placeholder";
import { QuickAdd } from "./QuickAdd";

export function ProductCard({ product: p }: { product: Product }) {
  const img = p.images[0];
  return (
    <div>
      <Link href={`/products/${p.handle}`} className="group block">
        <div className="relative aspect-[4/5] overflow-hidden bg-beige">
          {img ? (
            <Image
              src={img.url}
              alt={img.alt}
              fill
              sizes="(min-width:1024px) 25vw, 50vw"
              className={`object-cover transition duration-500 group-hover:scale-105 ${p.available ? "" : "opacity-60"}`}
            />
          ) : (
            <Placeholder label={p.title} />
          )}
          {!p.available && (
            <span className="absolute left-2 top-2 bg-ink px-2 py-1 text-[11px] uppercase tracking-widest text-cream">Esgotado</span>
          )}
        </div>
        <h3 className="mt-3 font-serif text-lg leading-tight">{p.title}</h3>
        <p className={`mt-1 text-sm ${p.available ? "" : "text-ink/50 line-through"}`}>{formatPrice(p.price)}</p>
      </Link>
      <QuickAdd product={p} />
    </div>
  );
}
