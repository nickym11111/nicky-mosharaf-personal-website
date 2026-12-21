/**
 * The page's map: the project at the top, branching into its two tracks, each listing its items.
 * Every item links to its section further down, with its key number under it.
 * On wide screens the two tracks sit side by side under one connector; on phones they stack.
 */

export type Track = {
  n: string;
  id: string;
  title: string;
  tools: string;
  /** line and accent colour, and a darker shade of it for text */
  line: string;
  ink: string;
  items: { id: string; title: string; stat: string }[];
};

export default function TrackMap({ root, tracks }: { root: string; tracks: Track[] }) {
  return (
    <nav aria-label="What's on this page" className="flex flex-col items-center">
      {/* the root and its connectors only show side by side; on phones the page title above does that job */}
      <p className="hidden rounded-full border-2 border-[#2a2320] bg-[#fffdf6] px-5 py-2 font-display text-xl md:block">
        {root}
      </p>
      {/* stem from the root down to the split */}
      <div aria-hidden="true" className="hidden h-6 w-0.5 bg-[#2a2320] md:block" />
      {/* the split: a bracket whose two feet land on the centre of each column (wide screens only) */}
      <div aria-hidden="true" className="hidden h-6 w-1/2 rounded-t-lg border-x-2 border-t-2 border-[#2a2320] md:block" />

      <ol className="grid w-full gap-8 md:grid-cols-2 md:gap-0">
        {tracks.map((t) => (
          <li key={t.id} className="flex flex-col items-center md:px-5">
            <a
              href={`#${t.id}`}
              className="group flex w-full max-w-[380px] flex-col items-center gap-1 rounded-lg border-2 bg-[#fffdf6] px-5 py-3 text-center"
              style={{ borderColor: t.line }}
            >
              <span className="font-mono text-[13px] font-semibold tracking-[2px]" style={{ color: t.ink }}>
                {t.n}
              </span>
              <span className="font-display text-2xl leading-tight underline-offset-4 group-hover:underline">{t.title}</span>
              <span className="text-[13px] text-[#5a4e44]">{t.tools}</span>
            </a>

            <div className="w-full max-w-[380px]">
              <ul className="ml-6 flex flex-col">
                {t.items.map((item, i) => (
                  <li key={item.id} className="relative pb-4 pl-7 pt-4 last:pb-0">
                    {/* the trunk: runs on past every item but the last, where it stops at the tick */}
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 top-0 w-0.5 ${i < t.items.length - 1 ? "h-full" : "h-[31px]"}`}
                      style={{ backgroundColor: t.line }}
                    />
                    {/* branch tick from the trunk to the item */}
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-[30px] h-0.5 w-5"
                      style={{ backgroundColor: t.line }}
                    />
                    <a href={`#${item.id}`} className="group flex flex-col">
                      <span className="font-display text-[19px] leading-snug underline-offset-4 group-hover:underline">
                        {item.title}
                      </span>
                      <span className="text-[13.5px] font-semibold" style={{ color: t.ink }}>
                        {item.stat}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** The small label above each item: which track it belongs to, and the item's name. */
export function Crumb({ track, children }: { track: Track; children: React.ReactNode }) {
  return (
    <p className="font-mono text-xs font-semibold uppercase tracking-[2px]" style={{ color: track.ink }}>
      <a href={`#${track.id}`} className="hover:underline underline-offset-4">
        {track.n} {track.title}
      </a>{" "}
      › {children}
    </p>
  );
}
