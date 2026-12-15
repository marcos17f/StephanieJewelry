import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";
import { Announcement } from "@/components/Announcement";
import { Header } from "@/components/Header";
import { WhatsAppChat } from "@/components/WhatsAppChat";
import { CartDrawer } from "@/components/CartDrawer";
import { CartProvider } from "@/components/CartProvider";
import { Footer } from "@/components/Footer";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});
const jost = Jost({ variable: "--font-jost", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "Stephanie Jewelry", template: "%s · Stephanie Jewelry" },
  description: "Semijoias brasileiras que eternizam momentos: aço inox, banhadas, relógios, biquínis Anami e cosméticos.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${cormorant.variable} ${jost.variable}`}>
      <body id="topo" className="min-h-screen">
        <CartProvider>
          <Announcement />
          <Header />
          <main>{children}</main>
          <Footer />
          <CartDrawer />
          <WhatsAppChat />
        </CartProvider>
      </body>
    </html>
  );
}
