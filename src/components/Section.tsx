import Link from "next/link";

export function Section({ title, href, linkLabel = "Ver todos", children }: { title: string; href?: string; linkLabel?: string; children: React.ReactNode }) {
  return (
    <section className="mx-auto mt-20 max-w-6xl px-4">
      <div className="mb-8 flex items-end justify-between gap-4">
        <h2 className="font-serif text-3xl sm:text-4xl">{title}</h2>
        {href && (
          <Link href={href} className="text-sm underline decoration-gold underline-offset-4 hover:text-gold">
            {linkLabel}
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}
