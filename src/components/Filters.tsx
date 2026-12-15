import type { Query } from "@/lib/shop";

// Formulário GET: o estado fica na URL e funciona sem JavaScript.
export function Filters({ q }: { q: Query }) {
  return (
    <form method="get" className="mb-8 flex flex-wrap items-end gap-x-6 gap-y-4 border-y border-beige py-4 text-sm">
      <label className="flex items-center gap-2">
        <input type="checkbox" name="available" value="1" defaultChecked={q.available} className="h-4 w-4 accent-[#a9813f]" />
        Só disponíveis
      </label>
      <label className="flex flex-col gap-1">
        Preço mín. (US$)
        <input type="number" name="min" min={0} step={1} defaultValue={q.min} className="w-28 border border-ink/30 bg-cream px-2 py-1" />
      </label>
      <label className="flex flex-col gap-1">
        Preço máx. (US$)
        <input type="number" name="max" min={0} step={1} defaultValue={q.max} className="w-28 border border-ink/30 bg-cream px-2 py-1" />
      </label>
      <label className="flex flex-col gap-1">
        Ordenar
        <select name="sort" defaultValue={q.sort ?? ""} className="border border-ink/30 bg-cream px-2 py-1">
          <option value="">Destaques</option>
          <option value="price-asc">Menor preço</option>
          <option value="price-desc">Maior preço</option>
        </select>
      </label>
      <button className="bg-ink px-5 py-2 text-cream hover:bg-gold">Aplicar</button>
    </form>
  );
}
