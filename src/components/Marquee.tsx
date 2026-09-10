export default function Marquee({ items }: { items: string[] }) {
  const row = [...items, ...items];
  return (
    <div className="overflow-hidden border-y border-line py-3" aria-label={items.join(", ")}>
      <div className="marquee gap-10">
        {row.map((s, i) => (
          <span key={i} className="mono-ink whitespace-nowrap">{s}<span className="ml-10 text-ink-3">✦</span></span>
        ))}
      </div>
    </div>
  );
}
