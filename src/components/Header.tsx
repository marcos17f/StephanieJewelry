import Link from "next/link";
import { menu } from "@/data/menu";
import { CartLink } from "./CartLink";
import { Logo } from "./Logo";

// Só US$ no modo exemplo; vira lista de países com o Shopify Markets.
function CountrySelect({ id, className = "" }: { id: string; className?: string }) {
  return (
    <div className={className}>
      <label className="sr-only" htmlFor={id}>País e moeda</label>
      <select id={id} className="border border-beige bg-cream px-2 py-1 text-sm" defaultValue="US">
        <option value="US">United States (US$)</option>
      </select>
    </div>
  );
}

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-beige bg-cream/95 backdrop-blur">
      <div className="mx-auto grid max-w-6xl grid-cols-[1fr_auto_1fr] items-center gap-2 px-4 py-3">
        <details className="relative justify-self-start lg:hidden">
          <summary className="cursor-pointer list-none px-1 py-2 text-sm" aria-label="Abrir menu">Menu</summary>
          <nav aria-label="Categorias" className="absolute left-0 top-full mt-3 max-h-[70vh] w-72 overflow-y-auto border border-beige bg-cream p-4 shadow-lg">
            <ul className="space-y-3">
              {menu.map((m) => (
                <li key={m.handle}>
                  <Link href={m.href} className="block py-1">{m.label}</Link>
                </li>
              ))}
            </ul>
            <CountrySelect id="country-m" className="mt-4 border-t border-beige pt-4" />
          </nav>
        </details>
        <span className="hidden lg:block" />

        <Link href="/" aria-label="Stephanie Jewelry — início" className="justify-self-center">
          <Logo className="h-9 sm:h-12" />
        </Link>

        <div className="flex items-center justify-self-end gap-3 text-sm">
          <CountrySelect id="country" className="hidden lg:block" />
          <Link href="/search" className="px-1">Buscar</Link>
          <CartLink />
        </div>
      </div>

      <nav aria-label="Categorias" className="hidden border-t border-beige lg:block">
        <ul className="mx-auto flex max-w-6xl flex-wrap justify-center gap-x-6 gap-y-1 px-4 py-2 text-sm">
          {menu.map((m) => (
            <li key={m.handle}>
              <Link href={m.href} className="hover:text-gold">{m.label}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
