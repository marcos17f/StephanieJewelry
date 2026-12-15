export const siteName = "Stephanie Jewelry";

// Avisos do topo. O prazo das joias finas está a confirmar com a cliente.
export const announcements = [
  "We ship nationwide",
  "We accept Venmo",
  "Pague em 4x com AfterPay, Klarna e Affirm",
  "GOD BLESS YOU",
  "Joias finas têm prazo de envio maior (texto a confirmar)",
];

export const instagram = "https://www.instagram.com/stephaniejewelry/";

// WhatsApp da loja (+1 754 971-4847), só dígitos, com DDI.
export const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP ?? "17549714847";
export const phoneLabel = "+1 (754) 971-4847";
export const waLink = (text: string) => `https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}`;
