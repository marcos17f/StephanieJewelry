"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { waLink } from "@/data/site";

// Janelinha de chat que abre sozinha ao carregar (uma vez por visita); ao enviar, a conversa segue no WhatsApp.
export function WhatsAppChat() {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");

  useEffect(() => {
    try { if (sessionStorage.getItem("wa-seen")) return; } catch {}
    const id = window.setTimeout(() => {
      try { if (sessionStorage.getItem("wa-seen")) return; } catch {}
      setOpen(true);
      try { sessionStorage.setItem("wa-seen", "1"); } catch {}
    }, 2500);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", esc);
    return () => removeEventListener("keydown", esc);
  }, [open]);

  const send = (e: { preventDefault(): void }) => {
    e.preventDefault();
    window.open(waLink(text.trim() || "Hello! I came from the website and I'd like to know more about your jewelry."), "_blank", "noopener,noreferrer");
    setText("");
    setOpen(false);
  };

  return (
    <div className="wa">
      {open && (
        <form className="wa-box" onSubmit={send} role="region" aria-label="Conversar no WhatsApp">
          <header>
            <span className="wa-av">SJ</span>
            <div><strong>Stephanie Jewelry</strong><small>Responde pelo WhatsApp</small></div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Fechar">×</button>
          </header>
          <div className="wa-body">
            <p className="wa-msg">Olá! 👋<br />Quer ajuda para escolher uma peça? Escreva sua mensagem e a conversa continua no WhatsApp.</p>
          </div>
          <div className="wa-in">
            <label htmlFor="wa-text" className="sr-only">Sua mensagem</label>
            <textarea
              id="wa-text" value={text} onChange={(e) => setText(e.target.value)} rows={1} placeholder="Escreva sua mensagem..."
              onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) send(e); }}
            />
            <button type="submit" aria-label="Enviar no WhatsApp">➤</button>
          </div>
        </form>
      )}
      <button
        type="button" className="wa-fab" aria-label="Abrir conversa no WhatsApp" aria-expanded={open}
        onClick={() => { setOpen(!open); try { sessionStorage.setItem("wa-seen", "1"); } catch {} }}
      >
        {open ? "×" : <Image src="/whatsapp.svg" alt="" width={28} height={28} />}
      </button>
    </div>
  );
}
