"use client";

import Image from "next/image";
import { useState } from "react";
import { education, experiences, hobbies } from "@/lib/content";

export type WinId = "about" | "school" | "forge" | "work" | "photos" | "contact";

/** Every window, in the order they appear in menus and the dock. */
export const STORY: { id: WinId; title: string; label: string }[] = [
  { id: "about", title: "About me", label: "About" },
  { id: "work", title: "Experience", label: "Experience" },
  { id: "school", title: "Northeastern", label: "Northeastern" },
  { id: "forge", title: "Forge", label: "Forge" },
  { id: "photos", title: "Interests", label: "Interests" },
  { id: "contact", title: "Contact", label: "Contact" },
];

export function AboutWindow() {
  return (
    <>
      <div className="flex flex-col gap-[30px] px-6 py-7 sm:flex-row sm:px-8 sm:pt-[30px] sm:pb-8">
        <div className="shrink-0 self-start -rotate-1 border border-[#e6e0d4] bg-white p-[7px] pb-[26px] shadow-[0_4px_14px_rgba(26,26,26,0.10)]">
          <Image
            src="/images/headshot.jpg"
            alt="Portrait of Nicky Mosharaf"
            width={190}
            height={236}
            sizes="190px"
            preload
            className="h-[236px] w-[190px] object-cover object-top"
          />
        </div>
        <div className="flex min-w-0 flex-col gap-3.5">
          <h1 className="font-serif text-[50px] font-semibold leading-none tracking-[-1px]">
            Nicky
            <br />
            <span className="italic">Mosharaf.</span>
          </h1>
          <p className="text-[13px] tracking-[0.3px] text-muted">Software engineer · Boston, MA</p>
          <p className="text-base leading-[1.55] text-[#333]">
            I&apos;m a Computer Science student at Northeastern University, energized by hard problems and good
            people.
          </p>
        </div>
      </div>
    </>
  );
}

const work = experiences.filter((e) => e.kind === "work");
const forge = experiences.find((e) => e.company === "Forge at Northeastern");
const practicum = experiences.find((e) => e.company === "Northeastern University");

function Tags({ tags }: { tags: string[] }) {
  return (
    <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Tools">
      {tags.map((t) => (
        <li key={t} className="rounded border border-line px-2 py-1 text-xs">
          {t}
        </li>
      ))}
    </ul>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <p className="text-xs uppercase tracking-widest text-muted">{children}</p>;
}

export function SchoolWindow() {
  const ra = education.residentAssistant;
  return (
    <div className="flex flex-col gap-7 p-6 sm:p-8">
      <div>
        <h3 className="font-serif text-3xl font-semibold">{education.school}</h3>
        <p className="mt-1 text-sm text-muted">{education.college}</p>
        <p className="mt-3 text-sm">
          {education.degree} · {education.concentration}
        </p>
        <p className="text-sm text-muted">{education.expected}</p>
        <dl className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
          {education.stats.map((st) => (
            <div key={st.label} className="rounded-lg bg-bar px-3 py-2.5">
              <dt className="text-[11px] uppercase tracking-widest text-muted">{st.label}</dt>
              <dd className="mt-0.5 text-sm font-semibold">{st.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div>
        <SectionLabel>Capstone project · {education.capstone.period}</SectionLabel>
        <h4 className="mt-1 font-serif text-2xl font-semibold">{education.capstone.name}</h4>
        <p className="mt-2 text-sm leading-relaxed text-[#333]">{education.capstone.summary}</p>
        {practicum?.highlights && (
          <ul className="mt-2 list-disc pl-5 text-sm leading-relaxed text-[#333]">
            {practicum.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        )}
        {practicum && <Tags tags={practicum.tags} />}
      </div>

      <div>
        <SectionLabel>On campus</SectionLabel>
        <h4 className="mt-1 font-serif text-2xl font-semibold">{ra.title}</h4>
        {ra.description && <p className="mt-2 text-sm leading-relaxed text-[#333]">{ra.description}</p>}
      </div>

      <div>
        <SectionLabel>Coursework</SectionLabel>
        <Tags tags={education.coursework} />
      </div>

    </div>
  );
}

export function ForgeWindow() {
  if (!forge?.roles) return null;
  const projects = forge.roles.filter((r) => r.project && r.projectUrl);
  const photos = forge.imagePaths.filter((p): p is string => !!p);
  return (
    <div className="flex flex-col gap-7 p-6 sm:p-8">
      <div>
        <h3 className="font-serif text-3xl font-semibold">Forge at Northeastern</h3>
        <p className="mt-1 text-sm text-muted">
          Students building real products together · {forge.location} · {forge.period}
        </p>
      </div>

      <div>
        <SectionLabel>Roles</SectionLabel>
        <ol className="mt-2 flex flex-col">
          {forge.roles.map((r) => (
            <li key={r.title} className="border-t border-line py-3">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <span className="font-medium">{r.title}</span>
                <span className="text-sm text-muted">{r.period}</span>
              </div>
              <ul className="mt-1 list-disc pl-5 text-sm leading-relaxed text-[#333]">
                {r.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>

      {projects.length > 0 && (
        <div>
          <SectionLabel>Projects</SectionLabel>
          <ul className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {projects.map((r) => (
              <li key={r.project}>
                <a
                  href={r.projectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-full flex-col gap-1 rounded-lg border border-line p-4 hover:border-ink"
                >
                  <span className="font-serif text-lg font-semibold">{r.project} ↗</span>
                  <span className="text-xs text-muted">
                    {r.title} · {r.period}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {photos.length > 0 && (
        <div>
          <SectionLabel>Photos</SectionLabel>
          <ul className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {photos.map((src, i) => (
              <li key={src}>
                <Image
                  src={src}
                  alt={`Forge at Northeastern, photo ${i + 1}`}
                  width={200}
                  height={150}
                  sizes="(max-width: 640px) 50vw, 200px"
                  className="aspect-[4/3] w-full rounded-md object-cover"
                />
              </li>
            ))}
          </ul>
        </div>
      )}
      <Tags tags={forge.tags} />
    </div>
  );
}

/** "January 2025 – Present" → "2025 – now"; "June – August 2026" → "2026". */
function years(period: string) {
  const ys = [...new Set(period.match(/\d{4}/g) ?? [])];
  if (/present/i.test(period)) return `${ys[0]} – now`;
  return ys.join(" – ");
}

export function WorkWindow() {
  const [sel, setSel] = useState<number | null>(null);

  if (sel === null) {
    return (
      <>
        <ul aria-label="Places I've worked" className="flex flex-col px-[18px] pt-2 pb-3.5">
          {work.map((x, i) => (
            <li key={x.company} className="border-b border-[#e6e0d4] last:border-b-0">
              <button
                type="button"
                onClick={() => setSel(i)}
                className="flex w-full items-start justify-between gap-3 py-3 text-left hover:opacity-70"
              >
                <span className="min-w-0">
                  <span className="block text-sm font-semibold">{x.company}</span>
                  <span className="block text-xs text-muted">
                    {x.role ?? x.roles?.[0]?.title} · {x.location}
                  </span>
                </span>
                <span className="whitespace-nowrap text-xs text-muted">{years(x.period)}</span>
              </button>
            </li>
          ))}
        </ul>
      </>
    );
  }

  const e = work[sel];
  const photo = e.imagePaths.find((p): p is string => !!p);
  return (
    <>
      <div className="px-6 pt-4 pb-6">
        <button type="button" onClick={() => setSel(null)} className="mb-4 text-sm text-muted hover:text-ink">
          ← All experience
        </button>
        {photo && (
          <Image
            src={photo}
            alt={e.company}
            width={420}
            height={200}
            sizes="(max-width: 768px) 100vw, 420px"
            className="mb-5 h-44 w-full rounded-lg object-cover"
          />
        )}
        <h3 className="font-serif text-2xl font-semibold">{e.company}</h3>
        <p className="mt-1 text-sm text-muted">
          {e.role ?? e.roles?.[0]?.title} · {e.location} · {e.period}
        </p>
        {e.highlights && (
          <ul className="mt-4 list-disc pl-5 text-sm leading-relaxed text-[#333]">
            {e.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        )}
        {e.roles && (
          <ul className="mt-4 flex flex-col gap-3 text-sm">
            {e.roles.map((r) => (
              <li key={r.title}>
                <span className="font-medium">{r.title}</span> <span className="text-muted">· {r.period}</span>
                <ul className="mt-1 list-disc pl-5 leading-relaxed text-[#333]">
                  {r.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        )}
        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tools">
          {e.tags.map((t) => (
            <li key={t} className="rounded border border-line px-2 py-1 text-xs">
              {t}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export function PhotosWindow({
  album,
  setAlbum,
}: {
  album: number;
  setAlbum: (i: number) => void;
}) {
  const [viewing, setViewing] = useState<number | null>(null);
  const a = hobbies[album];
  const photos = a.imagePaths.filter((p): p is string => !!p);
  const captionFor = (i: number) => a.captions?.[i] ?? null;

  return (
    <>
      <div className="flex items-center gap-1 border-b border-line px-4 py-2" role="tablist" aria-label="Albums">
        {hobbies.map((h, i) => (
          <button
            key={h.title}
            type="button"
            role="tab"
            aria-selected={i === album}
            onClick={() => {
              setAlbum(i);
              setViewing(null);
            }}
            className={`rounded-md px-3 py-1.5 text-sm ${i === album ? "bg-ink text-win" : "hover:bg-bar"}`}
          >
            {h.title}
          </button>
        ))}
      </div>
      {viewing === null ? (
        <ul className="grid grid-cols-2 gap-2 p-4 sm:grid-cols-3">
          {photos.map((src, i) => (
            <li key={src}>
              <button type="button" onClick={() => setViewing(i)} className="group block w-full text-left">
                <Image
                  src={src}
                  alt={captionFor(i) ?? `${a.title} photo ${i + 1}`}
                  width={200}
                  height={200}
                  sizes="(max-width: 640px) 50vw, 200px"
                  className="aspect-square w-full rounded-md object-cover transition-opacity group-hover:opacity-90"
                />
                {captionFor(i) && <span className="mt-1 block text-xs text-muted">{captionFor(i)}</span>}
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <div className="flex flex-col gap-3 p-4">
          <Image
            src={photos[viewing]}
            alt={captionFor(viewing) ?? `${a.title} photo ${viewing + 1}`}
            width={600}
            height={450}
            sizes="(max-width: 768px) 100vw, 600px"
            className="max-h-[55vh] w-full rounded-md object-contain bg-bar"
          />
          <div className="flex items-center justify-between text-sm">
            <button type="button" onClick={() => setViewing(null)} className="text-muted hover:text-ink">
              ← All {a.title.toLowerCase()}
            </button>
            <span className="text-muted">
              {captionFor(viewing) ?? a.title} · {viewing + 1} / {photos.length}
            </span>
            <span className="flex gap-1">
              <button
                type="button"
                aria-label="Previous photo"
                onClick={() => setViewing((viewing - 1 + photos.length) % photos.length)}
                className="rounded-md border border-line px-3 py-1.5 hover:border-ink"
              >
                ←
              </button>
              <button
                type="button"
                aria-label="Next photo"
                onClick={() => setViewing((viewing + 1) % photos.length)}
                className="rounded-md border border-line px-3 py-1.5 hover:border-ink"
              >
                →
              </button>
            </span>
          </div>
        </div>
      )}
    </>
  );
}

const FORMSPREE_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID;
const EMAIL = "nicky.mosharaf@gmail.com";

export function ContactWindow() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    // Without a form service configured, fall back to the visitor's mail app.
    if (!FORMSPREE_ID) {
      const subject = encodeURIComponent(String(data.get("subject") || "Hello from your website"));
      const body = encodeURIComponent(`${data.get("message")}\n\n— ${data.get("email")}`);
      window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      setStatus(res.ok ? "sent" : "error");
      if (res.ok) form.reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <>
      {status === "sent" ? (
        <div className="p-8">
          <p className="font-serif text-2xl font-semibold">Message sent.</p>
          <p className="mt-1 text-sm text-muted">Thanks for saying hi. I&apos;ll get back to you soon.</p>
          <button type="button" onClick={() => setStatus("idle")} className="mt-5 text-sm underline underline-offset-4">
            Write another
          </button>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="flex flex-col text-sm">
          <div className="flex items-center gap-3 border-b border-line px-5 py-3">
            <span className="w-16 text-muted">To</span>
            <span>Nicky Mosharaf &lt;{EMAIL}&gt;</span>
          </div>
          <label className="flex items-center gap-3 border-b border-line px-5 py-3">
            <span className="w-16 text-muted">From</span>
            <input
              type="email"
              name="email"
              required
              placeholder="you@example.com"
              className="min-w-0 flex-1 bg-transparent placeholder:text-[#8a857b] focus:outline-none"
            />
          </label>
          <label className="flex items-center gap-3 border-b border-line px-5 py-3">
            <span className="w-16 text-muted">Subject</span>
            <input
              type="text"
              name="subject"
              placeholder="Hello!"
              className="min-w-0 flex-1 bg-transparent placeholder:text-[#8a857b] focus:outline-none"
            />
          </label>
          <label className="sr-only" htmlFor="contact-message">
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            required
            rows={7}
            placeholder="Say hi…"
            className="resize-none bg-transparent px-5 py-4 placeholder:text-[#8a857b] focus:outline-none"
          />
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-5 py-3">
            <div className="flex gap-4">
              <a href="https://www.linkedin.com/in/nicky-mosharaf/" target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
                LinkedIn
              </a>
              <a href="https://github.com/nickym11111" target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
                GitHub
              </a>
            </div>
            <div className="flex items-center gap-3">
              {status === "error" && (
                <span role="alert" className="text-xs text-muted">
                  Couldn&apos;t send. Try emailing me directly.
                </span>
              )}
              <button
                type="submit"
                disabled={status === "sending"}
                className="rounded-lg bg-ink px-5 py-2.5 font-medium text-win hover:bg-black disabled:opacity-60"
              >
                {status === "sending" ? "Sending…" : "Send"}
              </button>
            </div>
          </div>
        </form>
      )}
    </>
  );
}
