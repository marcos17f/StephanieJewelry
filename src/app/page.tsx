import { CategoryGrid } from "@/components/CategoryGrid";
import { Hero } from "@/components/Hero";
import { NewsletterForm } from "@/components/NewsletterForm";
import { PaymentStrip } from "@/components/PaymentStrip";
import { ProductGrid } from "@/components/ProductGrid";
import { Section } from "@/components/Section";
import { Story } from "@/components/Story";
import { getFeatured } from "@/lib/shop";

export default async function Home() {
  const [novos, vendidos, correntes, piercing] = await Promise.all([
    getFeatured("new"),
    getFeatured("best"),
    getFeatured("mens-chains"),
    getFeatured("fake-piercing"),
  ]);
  return (
    <>
      <Hero />
      <Section title="Categorias"><CategoryGrid /></Section>
      <Section title="Lançamentos" href="/collections/all"><ProductGrid products={novos.slice(0, 8)} /></Section>
      <Section title="Mais vendidos" href="/collections/all"><ProductGrid products={vendidos.slice(0, 8)} /></Section>
      <Section title="Correntes masculinas" href="/collections/correntes-masculinas"><ProductGrid products={correntes.slice(0, 4)} /></Section>
      <Section title="Piercing fake" href="/collections/piercing-fake"><ProductGrid products={piercing.slice(0, 4)} /></Section>
      <PaymentStrip />
      <Story />
      <NewsletterForm />
    </>
  );
}
