"use client";
import { useState } from "react";

// Ainda não envia: será ligado ao cadastro de clientes da Shopify.
export function NewsletterForm() {
  const [done, setDone] = useState(false);
  return (
    <section className="mx-auto mt-20 max-w-xl px-4 text-center">
      <h2 className="font-serif text-3xl sm:text-4xl">Receba novidades</h2>
      <p className="mt-2 text-sm">Lançamentos e promoções direto no seu e-mail.</p>
      {done ? (
        <p role="status" className="mt-6 text-gold">Obrigada! Cadastro em breve.</p>
      ) : (
        <form
          className="mt-6 flex flex-col gap-3 sm:flex-row"
          onSubmit={(e) => {
            e.preventDefault();
            setDone(true);
          }}
        >
          <label htmlFor="nl-email" className="sr-only">E-mail</label>
          <input id="nl-email" type="email" required placeholder="seu@email.com" className="flex-1 border border-ink/30 bg-cream px-4 py-3" />
          <button className="bg-ink px-6 py-3 text-sm tracking-wide text-cream hover:bg-gold">Cadastrar</button>
        </form>
      )}
    </section>
  );
}
