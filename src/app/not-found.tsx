import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="font-serif text-5xl">Página não encontrada</h1>
      <p className="mt-4">Não achamos o que você procurava.</p>
      <Link href="/collections/all" className="mt-8 inline-block bg-ink px-7 py-3 text-sm text-cream hover:bg-gold">Ver todos os produtos</Link>
    </div>
  );
}
