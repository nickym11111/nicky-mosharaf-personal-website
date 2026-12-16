import Image from "next/image";
import type { Role } from "@/lib/content";

/**
 * Forge roles on a to-scale timeline from January 2025 to now.
 *
 * Wide screens (xl+): one horizontal line with a bar for each role (as long as the role lasted),
 * text cards joined to their bars by short stems (alternating above and below the line), and
 * pinned photos in the open space. Narrower screens: a vertical line down the left with the roles
 * in date order, then the photos.
 */
const MONTHS = 24; // the line runs Jan 2025 → Dec 2026
const pct = (m: number) => `${(m / MONTHS) * 100}%`;

const LINE_Y = 300; // px from the top of the wide timeline
const HEIGHT = 640;

// width/height are the size shown; a different shape from the file crops it (from the centre).
// brightness below 1 dims a photo that's too bright next to the others.
export type ForgePhoto = { src: string; alt: string; caption: string; width: number; height: number; brightness?: number };

function RoleCard({ role, className = "", style }: { role: Role; className?: string; style?: React.CSSProperties }) {
  return (
    <article
      className={`sun-shadow flex w-[300px] max-w-full flex-col gap-1.5 rounded-[10px] bg-white px-[18px] py-4 ${className}`}
      style={style}
    >
      <span className="font-mono text-[10.5px] font-semibold tracking-[2px] text-[#5a4234]">{role.term ?? role.period}</span>
      <h3 className="font-display text-xl">{role.title}</h3>
      <p className="text-[13px] leading-normal text-[#3a2e26]">{role.summary ?? role.highlights[0]}</p>
      {role.project && role.projectUrl && (
        <a
          href={role.projectUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[13px] font-semibold underline underline-offset-[3px]"
        >
          {role.project} on GitHub ↗
        </a>
      )}
    </article>
  );
}

/** A pinned photo. Pass its positioning ("absolute" on the wide timeline, "relative" in the stack). */
function Pinned({ photo, className, style }: { photo: ForgePhoto; className: string; style?: React.CSSProperties }) {
  return (
    <figure className={`sun-shadow m-0 bg-[#fffaf0] px-2 pb-9 pt-2 ${className}`} style={style}>
      <span
        aria-hidden="true"
        className="absolute -top-[7px] left-1/2 -ml-2 h-4 w-4 rounded-full bg-[#3e5c76] shadow-[0_2px_3px_rgba(0,0,0,0.3)]"
      />
      <Image
        src={photo.src}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        sizes={`${photo.width}px`}
        className="block object-cover"
        style={{ width: photo.width, height: photo.height, filter: photo.brightness ? `brightness(${photo.brightness})` : undefined }}
      />
      <figcaption className="absolute inset-x-0 bottom-[10px] text-center text-xs text-[#5a4234]">{photo.caption}</figcaption>
    </figure>
  );
}

export default function ForgeTimeline({ roles, photos }: { roles: Role[]; photos: ForgePhoto[] }) {
  // oldest first, along the line from left to right
  const ordered = [...roles].filter((r) => r.span).sort((a, b) => a.span![0] - b.span![0]);
  // see FORGE_PHOTOS in app/page.tsx for the order
  const [room, team, mic] = photos;

  return (
    <>
      {/* wide screens: horizontal timeline */}
      <div className="relative hidden xl:block" style={{ height: HEIGHT }}>
        <div aria-hidden="true" className="absolute inset-x-0 h-0.5 bg-[#7a5a3a]" style={{ top: LINE_Y - 1 }} />
        {[
          { m: 0, label: "2025" },
          { m: 12, label: "2026" },
        ].map((t) => (
          <span
            key={t.label}
            className="absolute font-mono text-[11px] font-semibold tracking-[2px] text-[#5a4234]"
            style={{ left: pct(t.m), top: LINE_Y + 8 }}
          >
            {t.label}
          </span>
        ))}
        <span aria-hidden="true" className="absolute right-0 h-3.5 w-3.5 rounded-full bg-[#7a5a3a]" style={{ top: LINE_Y - 7 }} />
        <span className="absolute right-0 font-mono text-[11px] font-semibold tracking-[2px] text-[#5a4234]" style={{ top: LINE_Y + 8 }}>
          NOW
        </span>

        {ordered.map((role, i) => {
          const [start, end] = role.span!;
          const above = i % 2 === 0;
          const last = i === ordered.length - 1;
          return (
            <div key={role.title}>
              {/* the role's bar on the line */}
              <div
                aria-hidden="true"
                className="absolute h-2.5 rounded-full bg-[#3e5c76]"
                style={{ left: pct(start), width: pct(end - start), top: LINE_Y - 5 }}
              />
              {/* stem from bar to card */}
              <div
                aria-hidden="true"
                className="absolute w-0.5 bg-[#3e5c76]"
                style={{
                  left: `calc(${pct(start)} + 12px)`,
                  top: above ? LINE_Y - 24 : LINE_Y + 5,
                  height: above ? 19 : 35,
                }}
              />
              <RoleCard
                role={role}
                className="absolute"
                style={{
                  ...(last ? { right: 0 } : { left: `max(0px, calc(${pct(start)} - 12px))` }),
                  ...(above ? { bottom: HEIGHT - LINE_Y + 24 } : { top: LINE_Y + 40 }),
                }}
              />
            </div>
          );
        })}

        {room && <Pinned photo={room} className="absolute -rotate-2" style={{ left: "38%", bottom: HEIGHT - LINE_Y + 40 }} />}
        {team && <Pinned photo={team} className="absolute rotate-2" style={{ left: 8, top: LINE_Y + 52 }} />}
        {mic && <Pinned photo={mic} className="absolute -rotate-3" style={{ right: 64, top: LINE_Y + 52 }} />}
      </div>

      {/* narrower screens: vertical timeline, then the photos */}
      <div className="flex flex-col gap-10 xl:hidden">
        <ol className="relative flex flex-col gap-6 border-l-2 border-[#7a5a3a] pl-7">
          {ordered.map((role) => (
            <li key={role.title} className="relative">
              <span aria-hidden="true" className="absolute -left-[37px] top-5 h-3.5 w-3.5 rounded-full bg-[#3e5c76]" />
              <RoleCard role={role} className="w-full sm:w-[420px]" />
            </li>
          ))}
        </ol>
        <div className="flex flex-wrap justify-center gap-8">
          {photos.map((p, i) => (
            <Pinned key={p.src} photo={p} className={`relative ${i % 2 ? "rotate-2" : "-rotate-2"}`} />
          ))}
        </div>
      </div>
    </>
  );
}
