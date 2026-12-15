import Image from "next/image";
import Link from "next/link";

export function Story() {
  return (
    <section className="mx-auto mt-20 grid max-w-6xl items-center gap-10 px-4 md:grid-cols-2">
      <div className="relative aspect-[4/5] overflow-hidden">
        <Image src="/media/i2.webp" alt="Stephanie com colar gota" fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
      </div>
      <div className="text-center md:text-left">
        <h2 className="font-serif text-4xl sm:text-5xl">Nossa história</h2>
        <p className="mt-5">Somos apaixonadas por joias. Cada peça é escolhida com qualidade e carinho para quem compra, do primeiro contato ao pós-venda.</p>
        <p className="mt-4 font-serif text-2xl text-gold">Obrigada por fazer parte da nossa história.</p>
        <Link href="/pages/sobre-nos" className="mt-6 inline-block border border-ink px-6 py-3 text-sm hover:border-gold hover:text-gold">Sobre nós</Link>
      </div>
    </section>
  );
}
