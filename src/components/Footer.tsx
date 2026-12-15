import Image from "next/image";
import Link from "next/link";
import { instagram, phoneLabel, waLink } from "@/data/site";

const cols = [
  { title: "Loja", links: [["Ver tudo", "/collections/all"], ["Anéis", "/collections/aneis"], ["Colares", "/collections/colares"], ["Brincos", "/collections/brincos"], ["Relógios", "/collections/relogios-inspiracao"]] },
  { title: "Ajuda", links: [["Sobre nós", "/pages/sobre-nos"], ["Contato", "/pages/contato"], ["Envio", "/pages/envio"], ["Reembolso", "/pages/reembolso"], ["Privacidade", "/pages/privacidade"]] },
];

// Rodapé no padrão dos outros sites: colunas, contato, créditos e wordmark gigante cortado na base.
export function Footer() {
  return (
    <footer className="mt-24 overflow-hidden bg-beige">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 pt-14 pb-6 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Image src="/media/logo.png" alt="Stephanie Jewelry" width={1044} height={312} className="h-12 w-auto" />
          <p className="mt-4 font-serif text-xl">GOD BLESS YOU</p>
          <p className="mt-2 text-sm">Semijoias que eternizam momentos.</p>
        </div>
        {cols.map((c) => (
          <nav key={c.title} aria-label={c.title}>
            <h2 className="text-xs font-medium uppercase tracking-[0.25em] text-gold">{c.title}</h2>
            <ul className="mt-4 space-y-2 text-sm">
              {c.links.map(([l, h]) => (
                <li key={h}><Link href={h} className="hover:text-gold">{l}</Link></li>
              ))}
            </ul>
          </nav>
        ))}
        <div>
          <h2 className="text-xs font-medium uppercase tracking-[0.25em] text-gold">Fale com a gente</h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li><a href={waLink("Hello! I'd like to know more about your jewelry.")} target="_blank" rel="noopener noreferrer" className="hover:text-gold">WhatsApp {phoneLabel}</a></li>
            <li><a href={instagram} target="_blank" rel="noopener noreferrer" className="hover:text-gold">Instagram @stephaniejewelry</a></li>
          </ul>
        </div>
      </div>
      <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 pb-6 text-xs sm:flex-row sm:justify-between">
        <span>© Stephanie Jewelry · Brazilian Jewelry · We ship nationwide</span>
        <span>Desenvolvido por MarcosLab</span>
      </div>
      <div aria-hidden className="select-none whitespace-nowrap text-center font-serif leading-[0.8] tracking-[0.12em] text-ink/10 text-[16vw] translate-y-[8%]">
        STEPHANIE
      </div>
    </footer>
  );
}
