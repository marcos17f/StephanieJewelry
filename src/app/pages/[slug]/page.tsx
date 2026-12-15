import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { instagram } from "@/data/site";
import { getPage } from "@/lib/shop";

// Textos fixos só onde a cliente já definiu o conteúdo; políticas vêm sempre da Shopify.
const known: Record<string, { title: string; fallback?: React.ReactNode }> = {
  "sobre-nos": {
    title: "Sobre nós",
    fallback: (
      <>
        <p>Somos apaixonadas por joias. Cada peça é escolhida com qualidade e carinho para quem compra.</p>
        <p className="mt-4 font-serif text-2xl text-gold">Obrigada por fazer parte da nossa história.</p>
      </>
    ),
  },
  contato: {
    title: "Contato",
    fallback: (
      <p>
        Fale com a gente pelo Instagram:{" "}
        <a className="underline decoration-gold underline-offset-4" href={instagram} rel="noopener noreferrer">@stephaniejewelry</a>.
      </p>
    ),
  },
  envio: { title: "Envio" },
  reembolso: { title: "Reembolso" },
  privacidade: { title: "Privacidade" },
};

export function generateStaticParams() {
  return Object.keys(known).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/pages/[slug]">): Promise<Metadata> {
  return { title: known[(await params).slug]?.title };
}

export default async function InfoPage({ params }: PageProps<"/pages/[slug]">) {
  const { slug } = await params;
  const info = known[slug];
  if (!info) notFound();
  const page = await getPage(slug).catch(() => null);

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="font-serif text-4xl sm:text-5xl">{page?.title ?? info.title}</h1>
      <div className="mt-8 space-y-4">
        {page ? (
          // Conteúdo HTML do próprio painel da Shopify (fonte confiável).
          <div dangerouslySetInnerHTML={{ __html: page.html }} />
        ) : (
          info.fallback ?? <p>Este texto é carregado da Shopify quando a loja for conectada.</p>
        )}
      </div>
    </div>
  );
}
