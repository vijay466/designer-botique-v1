export function Marquee({ words }: { words: string[] }) {
  const doubled = [...words, ...words];
  return (
    <div className="overflow-hidden whitespace-nowrap border-y border-gold/25 bg-ink py-5">
      <div className="marquee-track inline-block">
        {doubled.map((w, i) => (
          <span key={i} className="mx-7 inline-flex items-center gap-7">
            <span className="font-display italic text-[22px] text-gold-soft/85">{w}</span>
            <span className="text-rose">•</span>
          </span>
        ))}
      </div>
    </div>
  );
}
