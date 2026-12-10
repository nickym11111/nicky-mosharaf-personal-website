"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Window, { type WinState } from "./Window";
import { useDrag } from "./useDrag";
import {
  AboutWindow,
  ContactWindow,
  PhotosWindow,
  ForgeWindow,
  SchoolWindow,
  STORY,
  WorkWindow,
  type WinId,
} from "./windows";

const WIDTHS: Record<WinId, number> = { about: 620, school: 560, forge: 600, work: 440, photos: 620, contact: 520 };
/** Rough window heights, used to find an empty spot before a window has rendered. */
const HEIGHTS: Record<WinId, number> = { about: 310, school: 620, forge: 620, work: 420, photos: 520, contact: 470 };

// On load, About me and Experience sit side by side, centred in the space left of the icons
// (620 + 24 gap + 440 = 1084px wide; the icon column takes ~140px on the right).
const LEFT = "max(24px, calc((100vw - 140px - 1084px) / 2))";
const AUTO_POS: Partial<Record<WinId, { x: string; y: string }>> = {
  about: { x: LEFT, y: "72px" },
  work: { x: `calc(${LEFT} + 644px)`, y: "72px" },
};
const OPEN_AT_START: Partial<Record<WinId, number>> = { about: 1, work: 2 };

const initialWindows = (): Record<WinId, WinState> =>
  Object.fromEntries(
    STORY.map(({ id }) => [id, { open: id in OPEN_AT_START, min: false, z: OPEN_AT_START[id] ?? 0, x: null, y: null }]),
  ) as Record<WinId, WinState>;

const isShowing = (id: WinId) => (document.getElementById(`win-${id}`)?.offsetWidth ?? 0) > 0;

/**
 * Find the first spot (scanning top-left to bottom-right) where a window of this size
 * overlaps none of the windows on screen, the icon column or the dock.
 * If the desktop is full, cascade from the frontmost window instead.
 */
function findSpot(id: WinId, others: WinId[]): { x: number; y: number } {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const w = Math.min(WIDTHS[id], vw - 32);
  const h = Math.min(HEIGHTS[id], vh - 34 - 110);
  const gap = 16;
  const taken = others
    .map((o) => document.getElementById(`win-${o}`))
    .filter((el): el is HTMLElement => !!el && el.offsetWidth > 0)
    .map((el) => el.getBoundingClientRect());
  const right = vw - 140; // keep clear of the desktop icons
  const bottom = vh - 96; // keep clear of the dock
  const free = (x: number, y: number) =>
    taken.every((r) => x + w + gap <= r.left || x >= r.right + gap || y + h + gap <= r.top || y >= r.bottom + gap);
  for (let y = 50; y + h <= bottom; y += 24) {
    for (let x = 24; x + w <= right; x += 24) {
      if (free(x, y)) return { x, y };
    }
  }
  const last = taken.at(-1);
  return last
    ? { x: Math.min(last.left + 36, vw - w - 16), y: Math.min(last.top + 36, vh - h - 60) }
    : { x: 24, y: 50 };
}

function BostonClock() {
  const [now, setNow] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/New_York",
      weekday: "short",
      hour: "numeric",
      minute: "2-digit",
    });
    const tick = () => setNow(fmt.format(new Date()));
    const first = setTimeout(tick, 0);
    const t = setInterval(tick, 20_000);
    return () => {
      clearTimeout(first);
      clearInterval(t);
    };
  }, []);
  return <span className="tabular-nums">{now ?? " "}</span>;
}

function FolderIcon() {
  return (
    <svg width="52" height="44" viewBox="0 0 52 44" aria-hidden="true">
      <path d="M2 8a4 4 0 0 1 4-4h14l5 5h21a4 4 0 0 1 4 4v25a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4z" className="fill-folder" />
      <path d="M2 15h48" className="stroke-folder-edge" strokeWidth="2" />
    </svg>
  );
}

const ICONS: { id: WinId; label: string; icon: React.ReactNode }[] = [
  { id: "work", label: "Experience", icon: <FolderIcon /> },
  { id: "photos", label: "Interests", icon: <FolderIcon /> },
  { id: "school", label: "Northeastern", icon: <FolderIcon /> },
  { id: "forge", label: "Forge", icon: <FolderIcon /> },
  {
    id: "about",
    label: "About me.txt",
    icon: (
      <svg width="40" height="48" viewBox="0 0 40 48" aria-hidden="true">
        <path d="M3 4a3 3 0 0 1 3-3h20l11 11v31a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3z" className="fill-win" stroke="#a59d8f" strokeWidth="1.5" />
        <path d="M26 1v11h11" fill="none" stroke="#a59d8f" strokeWidth="1.5" />
        <path d="M10 24h20M10 30h20M10 36h13" className="stroke-ink" strokeWidth="2" />
      </svg>
    ),
  },
  {
    id: "contact",
    label: "Contact",
    icon: (
      <svg width="48" height="40" viewBox="0 0 48 40" aria-hidden="true">
        <rect x="2" y="4" width="44" height="32" rx="5" className="fill-win" stroke="#a59d8f" strokeWidth="1.5" />
        <path d="M4 7l20 15L44 7" fill="none" className="stroke-ink" strokeWidth="2.5" />
      </svg>
    ),
  },
];

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.8 } as const;
const DOCK: { id: WinId; label: string; glyph: React.ReactNode }[] = [
  { id: "about", label: "About me", glyph: <span className="font-serif text-lg">NM</span> },
  {
    id: "work",
    label: "Experience",
    glyph: (
      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" {...stroke}>
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" />
      </svg>
    ),
  },
  {
    id: "school",
    label: "Northeastern",
    glyph: (
      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" {...stroke}>
        <path d="M2 9l10-5 10 5-10 5z" />
        <path d="M6 11v5c3 2 9 2 12 0v-5" />
      </svg>
    ),
  },
  {
    id: "forge",
    label: "Forge",
    glyph: (
      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" {...stroke}>
        <path d="M4 9h11l5 3H4z" />
        <path d="M8 12v3h6v-3M7 20h8l-1-5H8z" />
      </svg>
    ),
  },
  {
    id: "photos",
    label: "Interests",
    glyph: (
      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" {...stroke}>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <circle cx="9" cy="10" r="2" />
        <path d="M21 16l-5-5-8 8" />
      </svg>
    ),
  },
  {
    id: "contact",
    label: "Contact",
    glyph: (
      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" {...stroke}>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M3 7l9 6 9-6" />
      </svg>
    ),
  },
];

/** A pinned polaroid: drag it around, click it to open that album. */
function Polaroid({
  src,
  caption,
  tilt,
  size,
  anchor,
  pos,
  onMove,
  onOpen,
}: {
  src: string;
  caption: string;
  tilt: number;
  size: { w: number; h: number };
  /** Starting spot, measured from the bottom-left corner, until it is first dragged. */
  anchor: { left: number; bottom: number };
  pos: { x: number; y: number } | null;
  onMove: (x: number, y: number) => void;
  onOpen: () => void;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const { handlers, moved } = useDrag(
    () => pos ?? { x: ref.current?.offsetLeft ?? 0, y: ref.current?.offsetTop ?? 0 },
    onMove,
  );
  const place = pos ? { left: pos.x, top: pos.y } : { left: anchor.left, bottom: anchor.bottom };
  return (
    <button
      ref={ref}
      type="button"
      {...handlers}
      onClick={() => !moved() && onOpen()}
      aria-label={`Open ${caption} photos`}
      style={{ ...place, transform: `rotate(${tilt}deg)` }}
      className="absolute z-10 hidden cursor-grab touch-none bg-white p-2 pb-[30px] shadow-[0_6px_18px_rgba(0,0,0,0.18)] transition-shadow hover:shadow-[0_12px_26px_rgba(0,0,0,0.22)] active:cursor-grabbing md:block"
    >
      <Image
        src={src}
        alt=""
        width={size.w}
        height={size.h}
        sizes={`${size.w}px`}
        draggable={false}
        style={{ width: size.w, height: size.h }}
        className="object-cover"
      />
      <span className="absolute inset-x-0 bottom-2 text-center text-[11px] text-muted">{caption}</span>
    </button>
  );
}

const PINS = [
  { src: "/images/travel_italy.jpg", caption: "Italy", tilt: -3, album: 1, size: { w: 154, h: 180 }, anchor: { left: 140, bottom: 72 } },
  { src: "/images/sunsets/IMG_1632.jpg", caption: "Sunsets", tilt: 2, album: 0, size: { w: 134, h: 150 }, anchor: { left: 304, bottom: 54 } },
];

export default function Desktop() {
  const [wins, setWins] = useState(initialWindows);
  const [topZ, setTopZ] = useState(2);
  const [album, setAlbum] = useState(0);
  const [pins, setPins] = useState<({ x: number; y: number } | null)[]>(PINS.map(() => null));

  const bump = () => {
    const z = topZ + 1;
    setTopZ(z);
    return z;
  };

  const open = (id: WinId) => {
    const z = bump();
    // A window that's already on screen just comes to the front. A minimized one comes
    // back where it was. Anything else gets an empty spot so windows don't pile up.
    const keepPlace = isShowing(id) || (wins[id].open && wins[id].min && wins[id].x !== null);
    const spot = keepPlace ? null : findSpot(id, STORY.map((s) => s.id).filter((o) => o !== id));
    setWins((w) => ({ ...w, [id]: { ...w[id], open: true, min: false, z, ...(spot ?? {}) } }));
  };
  const focus = (id: WinId) => {
    if (wins[id].z === topZ) return;
    const z = bump();
    setWins((w) => ({ ...w, [id]: { ...w[id], z } }));
  };
  const close = (id: WinId) => setWins((w) => ({ ...w, [id]: { ...w[id], open: false, min: false } }));
  const minimize = (id: WinId) => setWins((w) => ({ ...w, [id]: { ...w[id], min: true } }));
  const move = (id: WinId) => (x: number, y: number) => setWins((w) => ({ ...w, [id]: { ...w[id], x, y } }));

  const visible = STORY.filter(({ id }) => wins[id].open && !wins[id].min);
  const focused = visible.reduce<WinId | null>((top, { id }) => (!top || wins[id].z > wins[top].z ? id : top), null);

  const openAlbum = (i: number) => {
    setAlbum(i);
    open("photos");
  };

  return (
    <div className="relative h-dvh overflow-hidden bg-paper font-sans text-ink">
      {/* menu bar */}
      <header className="relative z-[1000] flex h-[34px] items-center gap-[22px] border-b border-line bg-win/90 px-[18px] text-[13px] backdrop-blur">
        <span className="grid h-5 w-5 place-items-center rounded-[5px] bg-ink font-serif text-[11px] text-win">NM</span>
        <span className="font-semibold">Nicky Mosharaf</span>
        <nav aria-label="Open a window" className="hidden gap-[22px] md:flex">
          {(["about", "work", "school", "forge", "photos", "contact"] as WinId[]).map((id) => (
            <button key={id} type="button" onClick={() => open(id)} className="text-[#333] hover:text-ink hover:underline underline-offset-4">
              {STORY.find((s) => s.id === id)?.label}
            </button>
          ))}
        </nav>
        <span className="flex-1" />
        <span className="hidden text-muted sm:inline">Boston, MA</span>
        <span className="text-muted">
          <BostonClock />
        </span>
        <Link href="/plain" className="hidden text-muted underline-offset-4 hover:text-ink hover:underline md:inline">
          Plain version
        </Link>
      </header>

      {/* desktop icons: a column on the right on desktop, a home-screen grid on phones */}
      <ul className="grid grid-cols-3 gap-y-8 px-6 pt-16 md:absolute md:right-7 md:top-16 md:flex md:w-24 md:flex-col md:items-center md:gap-[22px] md:p-0">
        {ICONS.map((ic) => (
          <li key={ic.id}>
            <button
              type="button"
              onClick={() => open(ic.id)}
              className="mx-auto flex w-24 flex-col items-center gap-1.5 rounded-lg p-1.5 text-xs hover:bg-ink/5 focus-visible:bg-ink/5"
            >
              {ic.icon}
              <span>{ic.label}</span>
            </button>
          </li>
        ))}
      </ul>
      <p className="mt-12 px-8 text-center text-sm text-muted md:hidden">
        Tap <span className="font-medium text-ink">About me</span> to start.
      </p>

      {PINS.map((p, i) => (
        <Polaroid
          key={p.src}
          {...p}
          pos={pins[i]}
          onMove={(x, y) => setPins((ps) => ps.map((q, j) => (j === i ? { x, y } : q)))}
          onOpen={() => openAlbum(p.album)}
        />
      ))}

      {/* windows */}
      {STORY.map(({ id, title }) => (
        <Window
          key={id}
          id={id}
          title={title}
          width={WIDTHS[id]}
          autoPos={AUTO_POS[id]}
          // Experience always opens on load; About me joins it only when there's room for both.
          className={id === "about" && wins.about.x === null ? "md:max-xl:hidden" : ""}
          state={wins[id]}
          focused={focused === id}
          onFocus={() => focus(id)}
          onClose={() => close(id)}
          onMinimize={() => minimize(id)}
          onMove={move(id)}
        >
          {id === "about" && <AboutWindow />}
          {id === "school" && <SchoolWindow />}
          {id === "forge" && <ForgeWindow />}
          {id === "work" && <WorkWindow />}
          {id === "photos" && <PhotosWindow album={album} setAlbum={setAlbum} />}
          {id === "contact" && <ContactWindow />}
        </Window>
      ))}

      {/* dock */}
      <nav
        aria-label="Dock"
        className="absolute bottom-4 left-1/2 z-[1000] hidden -translate-x-1/2 gap-2.5 rounded-[18px] border border-line bg-win/80 px-3 py-[9px] shadow-[0_10px_30px_rgba(26,26,26,0.07)] backdrop-blur md:flex"
      >
        {DOCK.map((d, i) => (
          <button
            key={d.id}
            type="button"
            onClick={() => (focused === d.id ? minimize(d.id) : open(d.id))}
            aria-label={d.label}
            aria-pressed={focused === d.id}
            title={d.label}
            className={`relative grid h-12 w-12 place-items-center rounded-xl transition-transform hover:-translate-y-1 ${
              i === 0 ? "bg-ink text-win" : "border border-[#e6e0d4] bg-win text-ink"
            }`}
          >
            {d.glyph}
            {wins[d.id].open && (
              <span aria-hidden="true" className="absolute -bottom-[7px] h-1 w-1 rounded-full bg-ink" />
            )}
          </button>
        ))}
      </nav>
      <Link
        href="/plain"
        className="absolute inset-x-0 bottom-6 text-center text-sm text-muted underline underline-offset-4 md:hidden"
      >
        Plain version
      </Link>
    </div>
  );
}
