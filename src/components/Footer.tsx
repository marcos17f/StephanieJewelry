import Link from "next/link";
import { instagram } from "@/data/site";
import { Logo } from "./Logo";

const links = [
  ["Sobre nós", "/pages/sobre-nos"],
  ["Contato", "/pages/contato"],
  ["Envio", "/pages/envio"],
  ["Reembolso", "/pages/reembolso"],
  ["Privacidade", "/pages/privacidade"],
];

export function Footer() {
  return (
    <footer className="mt-24 bg-beige">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 py-12 text-center">
        <Logo />
        <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
          {links.map(([l, h]) => (
            <li key={h}><Link href={h} className="hover:text-gold">{l}</Link></li>
          ))}
          <li><a href={instagram} className="hover:text-gold" rel="noopener noreferrer">Instagram</a></li>
        </ul>
        <p className="font-serif text-lg">GOD BLESS YOU</p>
        <p className="text-xs">© Stephanie Jewelry</p>
      </div>
    </footer>
  );
}
