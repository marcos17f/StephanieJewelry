import Image from "next/image";
import Link from "next/link";
import { menu } from "@/data/menu";
import { Placeholder } from "./Placeholder";

// Foto de cada categoria; sem foto = placeholder.
const photo: Record<string, number> = {
  "cosmeticos-brasileiros": 49, colares: 7, "colares-rivieras": 29, chokers: 98, braceletes: 64,
  pulseiras: 11, brincos: 13, aneis: 3, "relogios-inspiracao": 96,
};

export function CategoryGrid() {
  const items = menu.filter((m) => m.handle !== "all" && m.handle !== "login");
  return (
    <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
      {items.map((m) => (
        <li key={m.handle}>
          <Link href={m.href} className="group block">
            <div className="relative aspect-square overflow-hidden rounded-[28px] bg-beige">
              {photo[m.handle] ? (
                <Image src={`/media/i${photo[m.handle]}.webp`} alt="" fill sizes="(min-width:1024px) 18vw, 45vw" className="object-cover transition duration-500 group-hover:scale-105" />
              ) : (
                <Placeholder />
              )}
            </div>
            <span className="mt-2 block text-center font-serif text-lg">{m.label}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
