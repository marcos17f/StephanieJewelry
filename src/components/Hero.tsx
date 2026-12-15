import Image from "next/image";
import Link from "next/link";

// Banner editorial: texto à esquerda e três fotos em mosaico escalonado (sem vídeo).
export function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 lg:grid-cols-[1fr_1.2fr] lg:py-20">
      <div className="text-center lg:text-left">
        <p className="text-xs uppercase tracking-[0.35em] text-gold">Brazilian Jewelry</p>
        <h1 className="mt-4 font-serif text-5xl leading-[1.05] sm:text-6xl lg:text-7xl">Semijoias que eternizam momentos</h1>
        <p className="mx-auto mt-5 max-w-md text-base lg:mx-0">Aço inox, banhadas e à prova d&apos;água, com o carinho de quem ama joias.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
          <Link href="/collections/all" className="bg-ink px-7 py-3 text-sm tracking-wide text-cream hover:bg-gold">Ver tudo</Link>
          <Link href="/collections/colares-rivieras" className="border border-ink px-7 py-3 text-sm tracking-wide hover:border-gold hover:text-gold">Rivieras</Link>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3">
        <div className="relative aspect-[3/5] self-end overflow-hidden">
          <Image src="/media/i79.webp" alt="Colar azul e brincos" fill priority sizes="(min-width:1024px) 20vw, 30vw" className="object-cover" />
        </div>
        <div className="relative aspect-[3/5] overflow-hidden">
          <Image src="/media/i1.webp" alt="Colar gota de prata" fill priority sizes="(min-width:1024px) 20vw, 30vw" className="object-cover" />
        </div>
        <div className="relative aspect-[3/5] self-end overflow-hidden">
          <Image src="/media/i35.webp" alt="Riviera lilás" fill priority sizes="(min-width:1024px) 20vw, 30vw" className="object-cover" />
        </div>
      </div>
    </section>
  );
}
