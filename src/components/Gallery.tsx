"use client";
import Image from "next/image";
import { useState } from "react";
import type { Image as Img } from "@/lib/shop";
import { Placeholder } from "./Placeholder";

export function Gallery({ images, title, soldOut }: { images: Img[]; title: string; soldOut: boolean }) {
  const [i, setI] = useState(0);
  const cur = images[i];
  return (
    <div>
      <div className="relative aspect-[4/5] overflow-hidden rounded-[32px] bg-beige">
        {cur ? (
          <Image src={cur.url} alt={cur.alt || title} fill priority sizes="(min-width:768px) 50vw, 100vw" className={`object-cover ${soldOut ? "opacity-60" : ""}`} />
        ) : (
          <Placeholder label={title} />
        )}
        {soldOut && <span className="absolute left-4 top-4 rounded-full bg-ink px-4 py-1.5 text-xs uppercase tracking-widest text-cream">Esgotado</span>}
      </div>
      {images.length > 1 && (
        <ul className="mt-3 flex gap-2">
          {images.map((im, n) => (
            <li key={im.url}>
              <button type="button" onClick={() => setI(n)} aria-label={`Foto ${n + 1}`} aria-current={n === i} className={`relative block h-20 w-16 overflow-hidden rounded-2xl border-2 ${n === i ? "border-gold" : "border-transparent"}`}>
                <Image src={im.url} alt="" fill sizes="64px" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
