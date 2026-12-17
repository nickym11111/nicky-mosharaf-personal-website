import type { Metadata } from "next";
import Image from "next/image";
import ScreenDeck from "@/components/studio3e8/ScreenDeck";
import Link from "next/link";
import PledgeChart from "@/components/studio3e8/PledgeChart";
import YouTubeFacade from "@/components/studio3e8/YouTubeFacade";

export const metadata: Metadata = {
  title: "studio 3e8",
  description:
    "Software Engineer Co-op at studio 3e8, Fall 2026: a computer vision check that catches failed metal prints, a rebuilt printer touchscreen, and the Mesa 1 launch.",
};

/** Touchscreen before/after pairs (screenshots with internal names, addresses and serials covered). */
const SCREENS = [
  {
    name: "Home",
    file: "home",
    before: "empty material slots and a status table",
    after: "material levels and both live camera feeds",
  },
  {
    name: "Print details",
    file: "prints",
    before: "a text list with a half-screen detail pane",
    after: "a popup with the part in 3D, material slots, layers, crucible and a print/sinter time split",
  },
  {
    name: "Machine controls",
    file: "controls",
    before: "a wall of colored buttons",
    after: "a map of the machine you can tap: LED ring, both nozzles, gantry, lid and furnace",
  },
] as const;

const LAUNCH_FILM_ID = "ggmTSVNf9PA";
// The Kickstarter teaser (365K+ views). The films card plays it and links to the launch film.
const TEASER_ID: string | null = "SRKj_QPDHXw";

const STATS = [
  { value: "$265K+", label: "pledged on Kickstarter, 86% of goal in 2 weeks" },
  { value: "20K+", label: "visitors to the site I rebuilt solo" },
  { value: "365K+", label: "views on the teaser I co-wrote" },
  { value: "50+", label: "automated print alerts across 5 printers" },
];

const RESERVATION = [
  { value: "44", label: "reservations" },
  { value: "11", label: "countries" },
  { value: "1 in 4", label: "became backers" },
  { value: "$40K+", label: "in pledges" },
];

const card = "rounded-lg border border-[#e7dcc6] bg-[#fffdf6]";
const bullets = "flex flex-col gap-2 text-[15px] leading-normal text-[#3a2e26]";
const bullet = "pl-4 -indent-3";

function TrackHeading({ n, title, tools }: { n: string; title: string; tools: string }) {
  return (
    <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b-2 border-[#2a2320] pb-2.5">
      <span className="font-mono text-[13px] font-semibold tracking-[2px]">{n}</span>
      <h2 className="font-display text-[32px] leading-tight sm:text-[38px]">{title}</h2>
      <span className="text-[13px] text-[#5a4e44] sm:ml-auto">{tools}</span>
    </div>
  );
}

export default function Studio3e8() {
  return (
    <div className="min-h-screen bg-[#f6deb6] font-sans text-[#2a2320]">
      <main className="mx-auto flex max-w-[1120px] flex-col gap-14 px-[6%] pb-24 pt-10 sm:pt-14 xl:px-0">
        {/* header */}
        <header className="flex flex-col gap-5">
          <Link
            href="/#work"
            className="self-start rounded-full bg-[#fff8ec] px-3 py-1.5 text-[13px] font-semibold tracking-[1px] hover:underline underline-offset-4"
          >
            ← 1:15 PM · Clocked in
          </Link>
          <div className="grid items-end gap-8 lg:grid-cols-[1fr_480px]">
            <div className="flex flex-col gap-3">
              <p className="font-mono text-[13px] font-semibold tracking-[2px] text-[#3e5c76]">FALL 2026 · SOFTWARE ENGINEER CO-OP</p>
              <h1 className="font-display text-5xl leading-[1.02] sm:text-[64px]">studio 3e8</h1>
              <p className="text-lg leading-relaxed text-[#3a2e26] sm:text-[19px]">
                A small team in Somerville building the Mesa 1, a metal 3D printer for your desk. I worked on both halves of
                it: the software running on the machine, and the launch that sold it.
              </p>
            </div>
            <Image
              src="/images/studio3e8/kickstarter-cover.jpg"
              alt="The Mesa 1 printer on a workbench with its crucibles, printed metal parts and powder cartridges, with the Kickstarter Project We Love and Next Wave Fund badges"
              width={1400}
              height={787}
              // smaller on phones, so the intro text (not the photo) is the first big thing to paint
              sizes="(min-width: 1024px) 480px, (min-width: 640px) 88vw, 260px"
              loading="eager"
              fetchPriority="high"
              className="h-auto w-full max-w-[260px] rounded-md shadow-[0_12px_26px_rgba(120,90,40,0.16)] sm:max-w-none"
            />
          </div>
        </header>

        {/* stat strip */}
        <section aria-label="Results" className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.value} className={`${card} flex flex-col gap-1 px-5 py-4`}>
              <span className="font-display text-[32px] leading-tight sm:text-4xl">{s.value}</span>
              <span className="text-[13.5px] text-[#5a4e44]">{s.label}</span>
            </div>
          ))}
        </section>

        {/* 01: on the machine */}
        <section className="flex flex-col gap-10">
          <TrackHeading n="01" title="On the machine" tools="Python · OpenCV · Rust · React/TypeScript" />

          <article className="grid items-start gap-8 lg:grid-cols-[1fr_520px] lg:gap-12">
            <div className="flex flex-col gap-3.5">
              <h3 className="font-display text-[28px] leading-tight">A print that checks itself</h3>
              <p className="text-base leading-relaxed text-[#3a2e26]">
                My idea: print two small test squares beside every part, and swap their materials each layer. If the camera
                sees the swap, both materials are arriving. If it doesn&apos;t, something has failed, and the team hears about it
                before the print is wasted.
              </p>
              <ul className={bullets}>
                <li className={bullet}>• Compares each square with its own last layer, so lighting changes don&apos;t trip it</li>
                <li className={bullet}>• Spots metal landing where scaffold should be, and posts the photo to the team chat</li>
                <li className={bullet}>• Ran for 8 weeks on 5 printers and raised 50+ alerts; 13 tests caught 2 bugs before they shipped</li>
              </ul>
            </div>
            <figure className="m-0 flex flex-col gap-2">
              <Image
                src="/images/studio3e8/slack-alert.jpg"
                alt="A real alert from the squares check in the team chat: would have paused at layer 20, metal is landing in square B, which should be scaffold. Largest clump 225 px, metal pixels 256 px, with the camera's photo of the layer."
                width={1000}
                height={698}
                sizes="(min-width: 1024px) 520px, 88vw"
                className="h-auto w-full rounded-lg border border-[#e7dcc6] shadow-[0_12px_26px_rgba(120,90,40,0.14)]"
              />
              <figcaption className="text-xs text-[#5a4e44]">A real alert from the team chat.</figcaption>
            </figure>
          </article>

          <article className="grid items-start gap-8 lg:grid-cols-[600px_1fr] lg:gap-12">
            <ScreenDeck pairs={SCREENS} start={1} />
            <div className="flex flex-col gap-3.5 lg:order-none">
              <h3 className="font-display text-[28px] leading-tight">From debug screen to product</h3>
              <p className="text-base leading-relaxed text-[#3a2e26]">
                I rebuilt 5 pages of the printer&apos;s touchscreen, from Rust to React: status tables became live camera feeds, a
                progress ring became a stage bar, and a wall of buttons became a map of the machine you can tap.
              </p>
              <ul className={bullets}>
                <li className={bullet}>• Hold-to-confirm on cancel and delete, so one stray tap can&apos;t end a print</li>
                <li className={bullet}>• A jog joystick that coasts 11 mm after release instead of 31 mm</li>
                <li className={bullet}>• Failed prints now record the real reason, not &quot;Manually cancelled&quot;</li>
              </ul>
            </div>
          </article>
        </section>

        {/* 02: the launch */}
        <section className="flex flex-col gap-10">
          <TrackHeading n="02" title="The launch" tools="Kickstarter · Stripe · Vercel · Mailchimp" />

          <article className="grid items-start gap-8 lg:grid-cols-[1fr_560px] lg:gap-12">
            <div className="flex flex-col gap-3.5">
              <h3 className="font-display text-[28px] leading-tight">$100K on day one</h3>
              <p className="text-base leading-relaxed text-[#3a2e26]">
                I built and launched the Kickstarter: the campaign page, the story graphics, and the reward setup. It was
                picked as a Kickstarter &quot;Project We Love&quot;, and won $10K from the Google × Kickstarter Next Wave Fund.
              </p>
              <ul className="mt-2 flex flex-col gap-3 text-[19px] leading-snug text-[#2a2320]">
                {["31 backers in 24 hours", "83 backers by day 13", "$10K Next Wave Fund"].map((t) => (
                  <li key={t} className="pl-5 -indent-4">
                    • {t}
                  </li>
                ))}
              </ul>
            </div>
            <PledgeChart />
          </article>

          <article className={`${card} grid items-center gap-8 p-6 sm:p-8 lg:grid-cols-2 lg:gap-10`}>
            <div className="flex flex-col gap-2.5">
              <p className="font-mono text-xs font-semibold tracking-[2px] text-[#3e5c76]">MY IDEA</p>
              <h3 className="font-display text-[28px] leading-tight">A $50 spot in line</h3>
              <p className="text-base leading-relaxed text-[#3a2e26]">
                Before launch, people who found us had nothing to do but wait. I proposed a refundable $50 reservation and
                built it with Stripe. On launch day, each reservation became a secret early-bird reward.
              </p>
            </div>
            <dl className="grid grid-cols-2 gap-3">
              {RESERVATION.map((r) => (
                <div key={r.label} className="flex flex-col-reverse border-t-2 border-[#2a2320] pt-2">
                  <dt className="text-[13.5px] text-[#5a4e44]">{r.label}</dt>
                  <dd className="font-display text-[32px] leading-tight">{r.value}</dd>
                </div>
              ))}
            </dl>
          </article>

          <div className="grid gap-5 md:grid-cols-3">
            <article className={`${card} flex flex-col overflow-hidden`}>
              <div className="relative aspect-[16/10] w-full bg-white">
                <Image
                  src="/images/studio3e8/website-estimator.jpg"
                  alt="The What you can make section of studio3e8.com: 12 signet rings, a benchy and 4 rooks in copper, each with its cost and print time"
                  fill
                  sizes="(min-width: 768px) 360px, 88vw"
                  className="object-contain"
                />
              </div>
              <div className="flex flex-1 flex-col gap-2 px-5 pb-5 pt-4">
                <h3 className="font-display text-[22px]">The website</h3>
                <p className="text-[14.5px] leading-relaxed text-[#3a2e26]">
                  Sole developer. Moved the site off Wix, and built the reservation page, the FAQ and a &quot;what you can
                  make&quot; cost estimator.
                </p>
                <p className="font-display text-2xl">
                  20K+ <span className="font-sans text-[13px] text-[#5a4e44]">visitors</span>
                </p>
                <a
                  href="https://studio3e8.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto self-start text-[13px] font-semibold underline underline-offset-4"
                >
                  Visit studio3e8.com ↗<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
            </article>

            <article className={`${card} flex flex-col overflow-hidden`}>
              <div className="relative aspect-[16/10] w-full bg-[#ead3ac]">
                <Image
                  src="/images/studio3e8/launch-email.jpg"
                  alt="The top of a launch email: You reserved a Mesa 1. Get ready to claim your early-bird kit."
                  fill
                  sizes="(min-width: 768px) 360px, 88vw"
                  className="object-cover object-top"
                />
              </div>
              <div className="flex flex-1 flex-col gap-2 px-5 pb-5 pt-4">
                <h3 className="font-display text-[22px]">The emails</h3>
                <p className="text-[14.5px] leading-relaxed text-[#3a2e26]">
                  Designed and hand-coded about 15 launch emails, from the first reservation note to the final countdown.
                </p>
                <p className="font-display text-2xl">
                  34.7% <span className="font-sans text-[13px] text-[#5a4e44]">open rate</span>
                </p>
              </div>
            </article>

            <article className={`${card} flex flex-col overflow-hidden`}>
              <YouTubeFacade
                id={TEASER_ID ?? LAUNCH_FILM_ID}
                title={TEASER_ID ? "Mesa 1 Kickstarter teaser" : "The Mesa 1 is live on Kickstarter: launch film"}
              />
              <div className="flex flex-1 flex-col gap-2 px-5 pb-5 pt-4">
                <h3 className="font-display text-[22px]">The films</h3>
                <p className="text-[14.5px] leading-relaxed text-[#3a2e26]">Co-wrote the scripts for the teaser and the launch film.</p>
                <p className="font-display text-2xl">
                  365K+ <span className="font-sans text-[13px] text-[#5a4e44]">teaser views · 30K+ launch film</span>
                </p>
                {TEASER_ID && (
                  <a
                    href={`https://www.youtube.com/watch?v=${LAUNCH_FILM_ID}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto self-start text-[13px] font-semibold underline underline-offset-4"
                  >
                    Watch the launch film ↗<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                )}
              </div>
            </article>
          </div>
        </section>
      </main>
    </div>
  );
}
