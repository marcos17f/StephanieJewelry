import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/shop";
import { Placeholder } from "./Placeholder";
import { QuickAdd } from "./QuickAdd";

export function ProductCard({ product: p }: { product: Product }) {
  const img = p.images[0];
  return (
    <div className="rounded-[28px] bg-white/55 p-2.5 ring-1 ring-beige transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_-18px_rgb(63_28_30_/_0.35)]">
      <Link href={`/products/${p.handle}`} className="group block">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[22px] bg-beige">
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
            <span className="absolute left-3 top-3 rounded-full bg-ink px-3 py-1 text-[11px] uppercase tracking-widest text-cream">Esgotado</span>
          )}
        </div>
        <h3 className="mt-3 px-1.5 font-serif text-lg leading-tight">{p.title}</h3>
        <p className={`mt-1 px-1.5 pb-1 text-sm ${p.available ? "" : "text-ink/50 line-through"}`}>{formatPrice(p.price)}</p>
      </Link>
      <QuickAdd product={p} />
    </div>
  );
}
