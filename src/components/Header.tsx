import Link from "next/link";
import { menu } from "@/data/menu";
import { Logo } from "./Logo";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-beige bg-cream/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <details className="group relative lg:hidden">
          <summary className="cursor-pointer list-none px-2 py-2 text-sm" aria-label="Abrir menu">
            Menu
          </summary>
          <nav
            aria-label="Categorias"
            className="absolute left-0 top-full mt-3 max-h-[70vh] w-72 overflow-y-auto border border-beige bg-cream p-4 shadow-lg"
          >
            <ul className="space-y-3">
              {menu.map((m) => (
                <li key={m.handle}>
                  <Link href={m.href} className="block py-1">{m.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </details>

        <Link href="/" aria-label="Stephanie Jewelry — início">
          <Logo />
        </Link>

        <div className="flex items-center gap-3 text-sm">
          {/* Só US$ no modo exemplo; vira lista de países com o Shopify Markets. */}
          <label className="sr-only" htmlFor="country">País e moeda</label>
          <select id="country" className="border border-beige bg-cream px-2 py-1" defaultValue="US">
            <option value="US">United States (US$)</option>
          </select>
          <Link href="/search" aria-label="Buscar" className="px-1">Buscar</Link>
          <Link href="/cart" aria-label="Carrinho" className="px-1">Carrinho</Link>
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
