import { announcements } from "@/data/site";

export function Announcement() {
  return (
    <div className="bg-ink text-cream">
      <ul className="no-scrollbar mx-auto flex max-w-6xl gap-8 overflow-x-auto px-4 py-2 text-xs tracking-wide whitespace-nowrap sm:justify-center">
        {announcements.map((a) => (
          <li key={a}>{a}</li>
        ))}
      </ul>
    </div>
  );
}
