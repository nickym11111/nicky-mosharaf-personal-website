import Link from "next/link";

/**
 * The pieces every case study page (/work/...) is built from, so the pages stay alike:
 * one column read top to bottom, a story per piece of work, and the same closing.
 * Write "I" for my work and "we" for the team's results, and give each number once.
 */

/** The page around the stories: the warm background and one 720px column. */
export function CaseStudyPage({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#f6deb6] font-sans text-[#2a2320]">
      <main className="mx-auto flex max-w-[720px] flex-col gap-20 px-[6%] pb-24 pt-10 sm:px-0 sm:pt-14">{children}</main>
    </div>
  );
}

/** The link back to the home page, at the top of every case study. */
export function BackLink() {
  return (
    <Link href="/#work" className="self-start text-[14px] font-semibold underline-offset-4 hover:underline">
      ← Back to the day
    </Link>
  );
}

/** One story: an optional small label (like "PART 1 OF 3"), a heading with its number, a short paragraph or two, then one picture. */
export function Story({
  id,
  label,
  title,
  stat,
  children,
  media,
}: {
  id: string;
  label?: string;
  title: string;
  stat: string;
  children: React.ReactNode;
  media: React.ReactNode;
}) {
  return (
    <section id={id} className="flex scroll-mt-16 flex-col gap-5">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
        <div className="flex flex-col gap-1">
          {label && <span className="font-mono text-[11px] font-semibold tracking-[2px] text-[#5a4e44]">{label}</span>}
          <h2 className="font-display text-[32px] leading-tight sm:text-[36px]">{title}</h2>
        </div>
        <p className="shrink-0 font-display text-xl text-[#8a4f22] sm:pb-1.5">{stat}</p>
      </div>
      <div className="flex flex-col gap-4 text-[17px] leading-[1.7] text-[#3a2e26]">{children}</div>
      <div className="mt-2">{media}</div>
    </section>
  );
}

/**
 * The end of every case study: what it was built with, and one button to the contact form.
 * `topic` fills in the form's subject ("About <topic>"), so I know which page someone wrote from.
 */
export function Closing({ tools, topic }: { tools: string[]; topic: string }) {
  return (
    <footer className="flex flex-col gap-8 border-t border-[#d9c7a6] pt-8">
      <p className="text-[15px] text-[#3a2e26]">
        <span className="font-mono text-[11px] font-semibold tracking-[2px] text-[#5a4e44]">BUILT WITH</span>
        <br />
        {tools.join(", ")}
      </p>
      <Link
        href={`/?about=${encodeURIComponent(topic)}#hi`}
        className="self-start rounded-full bg-[#2a2320] px-5 py-2.5 text-[14px] font-semibold text-[#fff8ec] hover:bg-black"
      >
        Ask me about this →
      </Link>
    </footer>
  );
}
