import Link from "next/link";
import { instagram, phoneLabel, waLink } from "@/data/site";
import { FooterForm } from "./FooterForm";

// Rodapé no padrão dos outros sites: colunas + formulário que segue no WhatsApp,
// barra de créditos com "voltar ao topo" e o nome gigante cortado na base.
export function Footer() {
  return (
    <footer className="mt-24 overflow-hidden bg-beige">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 pt-14 pb-8 sm:grid-cols-2 lg:grid-cols-4">
        <nav aria-label="Loja">
          <h2 className="text-xs font-medium uppercase tracking-[0.25em] text-gold">Loja</h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link href="/collections/all" className="hover:text-gold">Ver tudo</Link></li>
            <li><Link href="/collections/aneis" className="hover:text-gold">Anéis</Link></li>
            <li><Link href="/collections/colares" className="hover:text-gold">Colares</Link></li>
            <li><Link href="/collections/brincos" className="hover:text-gold">Brincos</Link></li>
            <li><Link href="/collections/relogios-inspiracao" className="hover:text-gold">Relógios</Link></li>
          </ul>
        </nav>
        <nav aria-label="Atendimento">
          <h2 className="text-xs font-medium uppercase tracking-[0.25em] text-gold">Atendimento</h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li><a href={waLink("Hello! I'd like to know more about your jewelry.")} target="_blank" rel="noopener noreferrer" className="hover:text-gold">WhatsApp {phoneLabel}</a></li>
            <li><Link href="/pages/envio" className="hover:text-gold">Envio</Link></li>
            <li><Link href="/pages/reembolso" className="hover:text-gold">Reembolso</Link></li>
            <li><Link href="/pages/privacidade" className="hover:text-gold">Privacidade</Link></li>
            <li><Link href="/pages/contato" className="hover:text-gold">Contato</Link></li>
          </ul>
        </nav>
        <nav aria-label="Siga">
          <h2 className="text-xs font-medium uppercase tracking-[0.25em] text-gold">Siga</h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li><a href={instagram} target="_blank" rel="noopener noreferrer" className="hover:text-gold">Instagram</a></li>
            <li><Link href="/pages/sobre-nos" className="hover:text-gold">Sobre nós</Link></li>
          </ul>
          <p className="mt-6 font-serif text-xl">GOD BLESS YOU</p>
        </nav>
        <FooterForm />
      </div>

      <div className="mx-auto flex max-w-6xl flex-col gap-2 border-t border-ink/15 px-4 py-5 text-xs sm:flex-row sm:items-center sm:justify-between">
        <span>© Stephanie Jewelry. Todos os direitos reservados.</span>
        <span className="opacity-70">Desenvolvido por <b>MarcosLab</b></span>
        <a href="#topo" className="hover:text-gold">[ Voltar ao topo ]</a>
      </div>

      <div aria-hidden className="flex select-none flex-col items-center pt-4">
        <svg viewBox="0 0 40 20" className="h-[5vw] w-[10vw] text-ink/10" fill="currentColor"><path d="M3 17 1 5l9 6 10-9 10 9 9-6-2 12z" /></svg>
        <div className="-mb-[2vw] font-serif text-[14.5vw] leading-[0.85] tracking-[0.06em] text-ink/10">STEPHANIE</div>
      </div>
    </footer>
  );
}
