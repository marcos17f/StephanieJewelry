"use client";
import { useState } from "react";
import { waLink } from "@/data/site";

// Mesmo padrão dos outros sites: o nome vira a primeira mensagem e a conversa segue no WhatsApp.
export function FooterForm() {
  const [nome, setNome] = useState("");
  return (
    <form
      className="sm:col-span-2 lg:col-span-1"
      onSubmit={(e) => {
        e.preventDefault();
        const n = nome.trim();
        window.open(waLink(`Hello! ${n ? `I'm ${n}. ` : ""}I'd like to know about the new arrivals at Stephanie Jewelry.`), "_blank", "noopener,noreferrer");
      }}
    >
      <h2 className="text-xs font-medium uppercase tracking-[0.25em] text-gold">Receba os lançamentos</h2>
      <p className="mt-4 text-sm">Diga seu nome e continue a conversa pelo WhatsApp.</p>
      <div className="mt-4 flex gap-2">
        <label htmlFor="footer-nome" className="sr-only">Seu nome</label>
        <input id="footer-nome" value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Seu nome" autoComplete="given-name" className="min-w-0 flex-1 border border-ink/30 bg-cream px-4 py-2.5 text-sm" />
        <button type="submit" className="btn btn-solid px-5 py-2.5 text-sm">+ Enviar</button>
      </div>
    </form>
  );
}
