export type Image = { url: string; alt: string };
export type Variant = { id: string; title: string; available: boolean; price: number | null };

export type Product = {
  id: string;
  handle: string;
  title: string;
  description: string;
  images: Image[];
  /** null = preço a confirmar (ver priceNote) */
  price: number | null;
  currency: "USD";
  available: boolean;
  collections: string[];
  tags: string[];
  variants: Variant[];
  priceNote?: string;
};

export type CartLine = { variantId: string; productHandle: string; title: string; price: number; image?: Image; quantity: number };
export type Featured = "new" | "best" | "mens-chains" | "fake-piercing";
