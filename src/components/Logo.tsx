// Logo provisório (texto serifado + coroa). Trocar por este único arquivo quando a cliente enviar o original.
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex flex-col items-center leading-none ${className}`}>
      <svg viewBox="0 0 40 20" className="h-4 w-8 text-gold" fill="currentColor" aria-hidden="true">
        <path d="M3 17 1 5l9 6 10-9 10 9 9-6-2 12z" />
      </svg>
      <span className="mt-1 font-serif text-xl tracking-[0.28em] sm:text-2xl">STEPHANIE JEWELRY</span>
    </span>
  );
}
