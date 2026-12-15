import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = { title: "Login" };

export default function AccountPage() {
  const domain = process.env.SHOPIFY_STORE_DOMAIN;
  if (domain) redirect(`https://${domain}/account`);
  return (
    <div className="mx-auto max-w-xl px-4 py-16 text-center">
      <h1 className="font-serif text-4xl">Login</h1>
      <p className="mt-4">O login usa a conta da Shopify e fica disponível quando a loja for conectada.</p>
    </div>
  );
}
