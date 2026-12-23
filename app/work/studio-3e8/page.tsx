import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ScreenDeck from "@/components/studio3e8/ScreenDeck";
import PledgeChart from "@/components/studio3e8/PledgeChart";
import YouTubeFacade from "@/components/studio3e8/YouTubeFacade";

export const metadata: Metadata = {
  title: "Studio 3e8",
  description:
    "Software Engineer Co-op at Studio 3e8, Fall 2026: a computer vision check that catches failed metal prints, a rebuilt printer touchscreen, and the Mesa 1 launch.",
};

const JOB = {
  company: "Studio 3e8",
  intro:
    "A small team in Somerville building the Mesa 1, a metal 3D printer for your desk. I worked on both halves of it: the software running on the machine, and the launch that sold it.",
  spec: [
    { label: "Role", value: "Software Engineer Co\u2011op" },
    { label: "When", value: "Fall 2026, August to December" },
    { label: "Where", value: "Somerville, MA" },
  ],
  tools: ["Python", "OpenCV", "Rust", "React", "TypeScript", "three.js", "Cloudflare Workers", "Vercel", "Mailchimp"],
};

/** Touchscreen before/after pairs (screenshots with internal names, addresses and serials covered). */
const SCREENS = [
  {
    name: "Print details",
    file: "prints",
    before: "a text list with a half-screen detail pane",
    after: "a popup with the part in 3D, material slots, layers, crucible and a print/sinter time split",
  },
  {
    name: "Machine controls",
    file: "controls",
    before: "a list of test controls",
    after: "a map of the machine you can tap: LED ring, both nozzles, gantry, lid and furnace",
  },
  { name: "Home", file: "home", before: "empty material slots and a status table", after: "material levels and both live camera feeds" },
] as const;

/** One story: a heading with its number, a short paragraph or two, then one picture. */
function Story({ id, title, stat, children, media }: { id: string; title: string; stat: string; children: React.ReactNode; media: React.ReactNode }) {
  return (
    <section id={id} className="flex scroll-mt-16 flex-col gap-5">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
        <h2 className="font-display text-[32px] leading-tight sm:text-[36px]">{title}</h2>
        <p className="shrink-0 font-display text-xl text-[#8a4f22]">{stat}</p>
      </div>
      <div className="flex flex-col gap-4 text-[17px] leading-[1.7] text-[#3a2e26]">{children}</div>
      <div className="mt-2">{media}</div>
    </section>
  );
}

/**
 * The Studio 3e8 case study: one column read top to bottom. A fact sheet, then four short stories,
 * each a heading with its number, a paragraph and one picture. Say "I" for my work and "we" for the team's results.
 */
export default function Studio3e8() {
  return (
    <div className="min-h-screen bg-[#f6deb6] font-sans text-[#2a2320]">
      <main className="mx-auto flex max-w-[720px] flex-col gap-20 px-[6%] pb-24 pt-10 sm:px-0 sm:pt-14">
        <header className="flex flex-col gap-8">
          <Link href="/#work" className="self-start text-[14px] font-semibold underline-offset-4 hover:underline">
            ← Back to the day
          </Link>
          <div className="flex flex-col gap-4">
            <h1 className="font-display text-5xl leading-[1.02] sm:text-[64px]">{JOB.company}</h1>
            <p className="text-lg leading-relaxed text-[#3a2e26]">{JOB.intro}</p>
          </div>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-y border-[#d9c7a6] py-5 sm:grid-cols-3">
            {JOB.spec.map((s) => (
              <div key={s.label} className="flex flex-col gap-1">
                <dt className="font-mono text-[11px] font-semibold tracking-[2px] text-[#5a4e44]">{s.label.toUpperCase()}</dt>
                <dd className="text-[15px]">{s.value}</dd>
              </div>
            ))}
            <div className="col-span-2 flex flex-col gap-1 sm:col-span-3">
              <dt className="font-mono text-[11px] font-semibold tracking-[2px] text-[#5a4e44]">BUILT WITH</dt>
              <dd className="text-[15px]">{JOB.tools.join(", ")}</dd>
            </div>
          </dl>
          <Image
            src="/images/studio3e8/kickstarter-cover.jpg"
            alt="The Mesa 1 printer on a workbench with its crucibles, printed metal parts and powder cartridges, with the Kickstarter Project We Love and Next Wave Fund badges"
            width={1400}
            height={787}
            sizes="(min-width: 768px) 720px, 90vw"
            priority
            className="h-auto w-full rounded-md"
          />
        </header>

        <Story
          id="print-check"
          title="A print that checks itself"
          stat="Tested on 200+ prints"
          media={
            <figure className="m-0 flex flex-col gap-2">
              <Image
                src="/images/studio3e8/slack-alert.jpg"
                alt="A real alert from the squares check in the team chat: metal is landing in square B, which should be scaffold, with the camera's photo of the layer."
                width={1000}
                height={698}
                sizes="(min-width: 768px) 720px, 90vw"
                className="h-auto w-full rounded-lg border border-[#e7dcc6]"
              />
              <figcaption className="text-sm text-[#5a4e44]">A real alert from the team chat.</figcaption>
            </figure>
          }
        >
          <p>
            Failed metal prints were caught by someone checking each run by hand, often too late to save it. My idea was to print 2 small
            test squares beside every part and swap their materials each layer, so the camera has something to compare against.
          </p>
          <p>
            The camera reduces each square to a single saturation (chroma) value and compares it with that square&apos;s previous layer, so
            lighting differences across the bed cancel out. A layer passes if its change reaches 80% of the median from the print&apos;s
            first 6 layers. A second test spots metal in the wrong square from a single photo, and if the scaffold square jumps from under
            20% to over 70% metal in one layer, the printer stops itself and posts the photo to the team chat.
          </p>
          <p>
            The layers below and above the part have no squares, so I added a second check for them. Each scaffold layer is printed at 90°
            to the one below, and an FFT of the photo finds which way its lines run. If they didn&apos;t turn, nothing was deposited.
          </p>
        </Story>

        <Story id="touchscreen" title="From engineering tool to product" stat="5 pages rebuilt" media={<ScreenDeck pairs={SCREENS} />}>
          <p>
            The printer&apos;s touchscreen began as an engineering tool, built for the team to test the machine. As the Mesa 1 moved toward
            customers, I redesigned and rebuilt all 5 of its pages in React and TypeScript for the people who&apos;d use it, with live camera
            feeds, a stage bar, a joystick for moving the gantry and a map of the machine you can tap.
          </p>
          <p>
            The joystick paces each step on the machine&apos;s real acceleration curve, so the gantry stops close to where you let go. Cancel
            and delete need a press and hold, so one stray tap can&apos;t end a print.
          </p>
          <p>
            I also added safeguards in the backend: the printer checks that every axis a print uses is homed before it starts, and a failed print
            now records its exact cause in the print history.
          </p>
        </Story>

        <Story
          id="audience"
          title="Building the audience"
          stat="20K+ site visitors"
          media={
            <div className="flex flex-col gap-4">
              <figure className="m-0 flex flex-col gap-2">
                <a
                  href="https://studio3e8.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-lg transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3e5c76]"
                >
                  <Image
                    src="/images/studio3e8/website-estimator.jpg"
                    alt="The What you can make cost estimator on studio3e8.com. Opens studio3e8.com in a new tab."
                    width={1360}
                    height={700}
                    sizes="(min-width: 768px) 720px, 90vw"
                    className="h-auto w-full rounded-lg border border-[#e7dcc6] bg-white"
                  />
                </a>
                <figcaption className="text-sm text-[#5a4e44]">
                  <a href="https://studio3e8.com" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                    studio3e8.com ↗
                  </a>
                  , 20K+ visitors and 35K+ page views.
                </figcaption>
              </figure>
              <div className="grid gap-4 sm:grid-cols-[1.7fr_1fr]">
                <figure className="m-0 flex flex-col gap-2">
                  <div className="overflow-hidden rounded-lg">
                    <YouTubeFacade id="SRKj_QPDHXw" title="Mesa 1 Kickstarter teaser" />
                  </div>
                  <figcaption className="text-sm text-[#5a4e44]">
                    The teaser, 365K+ views.{" "}
                    <a href="https://www.youtube.com/watch?v=ggmTSVNf9PA" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                      Watch the launch film ↗
                    </a>
                  </figcaption>
                </figure>
                <figure className="m-0 flex flex-col gap-2">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-[#e7dcc6] bg-[#f6f6f4] sm:aspect-auto sm:flex-1">
                    <Image
                      src="/images/studio3e8/launch-email-countdown.jpg"
                      alt="A countdown email: 6 days to lock in the $3,500 early-bird kit, with a photo of the Mesa 1 and a button to reserve one for $50."
                      fill
                      sizes="(min-width: 768px) 270px, 90vw"
                      className="object-cover object-top"
                    />
                  </div>
                  <figcaption className="text-sm text-[#5a4e44]">One of 15 launch emails, 5.9% click rate.</figcaption>
                </figure>
              </div>
            </div>
          }
        >
          <p>
            A Kickstarter goes best when people already want the product on day one, so we spent the months before launch building an
            audience. I made the website, the datasheet and the emails, and drafted and edited the video scripts.
          </p>
          <p>
            I planned, designed and built the new studio3e8.com section by section, from the early-bird kit and material packs to a 3D
            &ldquo;what you can make&rdquo; estimator that prices real parts from slicer data. I moved it off Wix to Vercel and kept old
            links and search results working. Since it went live in October it has had 20K+ visitors, with Google as the biggest source.
          </p>
          <p>
            I also made the Mesa 1&apos;s{" "}
            <a
              href="https://www.studio3e8.com/mesa1-datasheet.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4"
            >
              2-page technical datasheet ↗
            </a>{" "}
            and the launch emails, tagging each email&apos;s Kickstarter link so its pledges showed up in Kickstarter&apos;s reports. Over
            the 90 days around launch, the list grew by 1,194 subscribers. I drafted and edited the scripts for the teaser and the launch
            film.
          </p>
        </Story>

        <Story id="launch" title="$100K on day one" stat="$265K+ in 13 days" media={<PledgeChart />}>
          <p>
            Driving the Kickstarter campaign, I worked on the page, the story graphics and the reward setup. I made the story page from the
            website&apos;s own sections, so specs and prices stayed consistent.
          </p>
          <p>
            I helped put together the early-bird kit (the printer, a crucible, a material starter pack and a sieve), then proposed a
            refundable $50 reservation to lock in its price, and designed the offer and its page; a teammate wired up the Stripe checkout.
            44 people from 11 countries reserved, and about 1 in 4 went on to back the campaign, bringing in $40K+ in pledges, about 1 in
            every 6 dollars raised.
          </p>
          <p>
            We raised $100K, a third of our goal, on the first day. Kickstarter featured the campaign as a Project We Love, and my
            application won $10K from the Google &times; Kickstarter Next Wave Fund.
          </p>
        </Story>

        <footer className="flex flex-wrap items-center gap-3 border-t border-[#d9c7a6] pt-8 text-[14px] font-semibold">
          <Link href="/#work" className="rounded-full bg-[#2a2320] px-5 py-2.5 text-[#fff8ec] hover:bg-black">
            ← Back to the day
          </Link>
          <Link href="/#hi" className="px-2 py-2 underline underline-offset-4">
            Say hi
          </Link>
        </footer>
      </main>
    </div>
  );
}
