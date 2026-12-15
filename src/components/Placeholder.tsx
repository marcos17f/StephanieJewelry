export function Placeholder({ label }: { label?: string }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-beige text-gold" role="img" aria-label={label ?? "Foto em breve"}>
      <svg viewBox="0 0 40 20" className="h-6 w-12" fill="currentColor" aria-hidden="true">
        <path d="M3 17 1 5l9 6 10-9 10 9 9-6-2 12z" />
      </svg>
      <span className="text-xs tracking-widest text-ink/60">FOTO EM BREVE</span>
    </div>
  );
}
