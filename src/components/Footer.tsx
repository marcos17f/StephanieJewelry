import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { instagram, phoneLabel, waLink } from "@/data/site";

const ICON = "size-4 fill-none stroke-current [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.8]";
const link = "text-white/75 transition-colors hover:text-rose";

function Social({ href, label, children }: { href: string; label: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="grid size-9 place-items-center rounded-full border border-white/20 text-white/80 transition hover:border-rose hover:text-rose">
      {children}
    </a>
  );
}

const columns = [
  { title: "Loja", links: [["Ver tudo", "/collections/all"], ["Anéis", "/collections/aneis"], ["Colares", "/collections/colares"], ["Brincos", "/collections/brincos"], ["Relógios", "/collections/relogios-inspiracao"]] },
  { title: "Ajuda", links: [["Sobre nós", "/pages/sobre-nos"], ["Envio", "/pages/envio"], ["Reembolso", "/pages/reembolso"], ["Privacidade", "/pages/privacidade"]] },
];

// Rodapé no estilo do site de RH: painel de vidro arredondado sobre grade de pontos (halftone).
export function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden bg-ink px-3 pb-3 pt-24 text-white/85 md:px-4 md:pb-4">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [background-image:radial-gradient(circle,var(--color-rose)_2.4px,transparent_3px)] [background-size:15px_15px] [mask-image:linear-gradient(to_bottom,transparent,black_85%)]"
      />
      <div className="relative mx-auto max-w-6xl rounded-[2rem] border border-white/15 bg-gradient-to-b from-gold/35 to-ink/80 p-7 shadow-2xl backdrop-blur-sm md:p-12">
        <div className="grid gap-12 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <Image src="/media/logo.png" alt="Stephanie Jewelry" width={1044} height={312} className="h-12 w-auto rounded-lg bg-cream px-3 py-2" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/75">Semijoias que eternizam momentos. Aço inox, banhadas e à prova d&apos;água.</p>
            <div className="mt-6 flex gap-2.5">
              <Social href={instagram} label="Instagram">
                <svg viewBox="0 0 24 24" className={ICON} aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></svg>
              </Social>
              <Social href={waLink("Hello! I'd like to know more about your jewelry.")} label="WhatsApp">
                <svg viewBox="0 0 24 24" className={ICON} aria-hidden="true"><path d="M3 21l1.65-4.9A9 9 0 1 1 8 19.4zM9 10c0 3 2 5 5 5l1.5-1.5-2-1-1 .8c-.8-.4-1.4-1-1.8-1.8l.8-1-1-2z" /></svg>
              </Social>
            </div>
            <p className="mt-8 text-sm text-white/70">© Stephanie Jewelry. Todos os direitos reservados.</p>
            <p className="mt-1 text-sm text-white/70">Desenvolvido por <b className="font-semibold text-white/85">MarcosLab</b></p>
          </div>

          {columns.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <p className="text-sm font-bold text-white">{c.title}</p>
              <ul className="mt-4 space-y-3 text-sm">
                {c.links.map(([label, href]) => (
                  <li key={href}><Link href={href} className={link}>{label}</Link></li>
                ))}
              </ul>
            </nav>
          ))}

          <div>
            <p className="text-sm font-bold text-white">Contato</p>
            <ul className="mt-4 space-y-3 text-sm">
              <li><a href={waLink("Hello! I'd like to know more about your jewelry.")} target="_blank" rel="noopener noreferrer" className={link}>WhatsApp {phoneLabel}</a></li>
              <li><a href={instagram} target="_blank" rel="noopener noreferrer" className={link}>@stephaniejewelry</a></li>
              <li><Link href="/pages/contato" className={link}>Fale com a gente</Link></li>
              <li><a href="#topo" className={link}>Voltar ao topo ↑</a></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
