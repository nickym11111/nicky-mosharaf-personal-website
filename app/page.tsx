import Image from "next/image";
import Sky from "@/components/sunset/Sky";
import ContactForm from "@/components/sunset/ContactForm";
import CloudCard, { CloudCardStyles } from "@/components/sunset/CloudCard";
import TimeCard from "@/components/sunset/TimeCard";
import TravelGlobe from "@/components/sunset/TravelGlobe";
import ForgeTimeline, { type ForgePhoto } from "@/components/sunset/ForgeTimeline";
import { education, experiences, hobbies, places } from "@/lib/content";

const work = experiences.filter((e) => e.kind === "work");
const forge = experiences.find((e) => e.company === "Forge at Northeastern");
// Photos pinned around the Forge timeline, in this order: one above the line in the middle, then
// one below the line on the left and one on the right.
const FORGE_PHOTOS: ForgePhoto[] = [
  { src: "/images/forge_talk_room.jpg", alt: "Nicky presenting the software leadership team to a full room", caption: "Introducing the Software Branch", width: 300, height: 172, brightness: 0.85 },
  { src: "/images/forge_team.jpg", alt: "The KitchenCloud team at Forge", caption: "The KitchenCloud Team", width: 300, height: 205 },
  { src: "/images/forge_talk_mic.jpg", alt: "Nicky speaking into a microphone", caption: "Mic Closeup", width: 150, height: 225 },
];

// small tilts so the time cards in the rack look hand-placed
const TILTS = [-1.2, 0.8, -0.6, 1.1];
const gpa = education.stats.find((s) => s.label === "GPA");
const honors = education.stats.filter((s) => s.label !== "GPA");
const [sunsets] = hobbies;

const NAV = [
  { href: "#school", label: "Education" },
  { href: "#work", label: "Work" },
  { href: "#forge", label: "Forge" },
  { href: "#life", label: "Life" },
  { href: "#hi", label: "Say hi" },
];

/**
 * One time of day. `sky` is the background the page blends to while this section is on screen.
 * `via` lists colours to pass through on the way to the next section's sky, and `blend` stretches
 * that change over more scrolling (in screens); see Sky.
 */
function Hour({
  id,
  sky,
  via,
  blend,
  time,
  dark = false,
  children,
}: {
  id: string;
  sky: string;
  via?: string[];
  blend?: number;
  time: string;
  dark?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      data-sky={sky}
      data-via={via?.join(",")}
      data-blend={blend}
      data-dark={dark || undefined}
      data-time={time}
      aria-label={time}
      className={`scroll-mt-16 px-[6%] py-16 sm:py-20 ${dark ? "text-[#f7eedf]" : "text-[#2a2320]"}`}
      // Light text needs a dark background of its own, not just the scroll-driven sky behind it
      // (which is still light when the page first loads, or if scripts don't run). It fades in
      // over the empty top padding. Once the sky is running it takes over (Sky turns this off), so
      // the dark doesn't rise up under the golden-hour sky as a block of its own.
      style={dark ? { background: `linear-gradient(to bottom, transparent, ${sky} 6rem)` } : undefined}
    >
      <div className="mx-auto flex max-w-[1120px] flex-col gap-7">{children}</div>
    </section>
  );
}

const Heading = ({ children }: { children: React.ReactNode }) => (
  <h2 className="font-display text-4xl leading-tight sm:text-5xl">{children}</h2>
);


export default function Home() {
  return (
    <div className="relative font-sans">
      <Sky />
      <CloudCardStyles />

      <nav
        aria-label="Sections"
        className="fixed left-4 top-4 z-50 flex items-center gap-4 rounded-full bg-white/80 px-4 py-1.5 text-[13px] text-[#2a2320] shadow-sm backdrop-blur sm:left-6 sm:top-5"
      >
        <a href="#top" className="font-semibold">
          Nicky Mosharaf
        </a>
        {NAV.map((n) => (
          <a key={n.href} href={n.href} className="hidden hover:underline underline-offset-4 md:inline">
            {n.label}
          </a>
        ))}
      </nav>

      <main>
        {/* 8:04 AM: hello */}
        <Hour id="top" sky="#eef3f7" time="8:04 AM">
          <div className="flex flex-wrap items-center gap-12 pt-10">
            <div className="flex min-w-0 flex-[999_1_440px] flex-col gap-6">
              <h1 className="font-display text-5xl leading-[1.02] tracking-tight sm:text-7xl">
                Good morning.
                <br />
                I&apos;m <em>Nicky Mosharaf.</em>
              </h1>
              <p className="max-w-xl text-lg leading-relaxed text-[#4a4038] sm:text-xl">Spend a day with me.</p>
              <p className="text-sm text-[#5a4e44]">Scroll ↓</p>
            </div>
            <Image
              src="/images/headshot.jpg"
              alt="Portrait of Nicky Mosharaf"
              width={340}
              height={425}
              // smaller on phones, so the headline (not the photo) is the first thing to fill the screen
              sizes="(max-width: 639px) 200px, 340px"
              loading="eager"
              fetchPriority="high"
              className="sun-shadow aspect-[4/5] w-full max-w-[200px] flex-[1_1_200px] rounded-3xl object-cover object-top sm:max-w-[340px] sm:flex-[1_1_280px]"
            />
          </div>
        </Hour>

        {/* 10:30 AM: Northeastern */}
        <Hour id="school" sky="#f7f1e3" time="10:30 AM">
          <Heading>Class is in session</Heading>

          {/* Three cloud cards: Northeastern and RA side by side, the capstone beneath Northeastern */}
          <div className="flex flex-col gap-6 pt-4">
            <div className="grid gap-6 md:grid-cols-[1.1fr_1fr] md:gap-10">
              <CloudCard shape={0} bob={8}>
                <p className="font-display text-2xl">{education.school}</p>
                <p className="mt-1 text-[15px] text-[#4a4038]">
                  {education.degree}
                  <br />
                  {education.concentration}
                </p>
                <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
                  <p className="font-display text-4xl leading-none">
                    {gpa?.value.split(" ")[0]} <span className="font-sans text-sm text-[#5a4e44]">GPA</span>
                  </p>
                  <ul className="flex flex-wrap justify-center gap-1.5" aria-label="Honors">
                    {honors.map((h) => (
                      <li key={h.label} className="rounded-full bg-[#f7f1e3] px-3 py-1 text-[13px]">
                        {h.value}
                      </li>
                    ))}
                  </ul>
                </div>
                <a
                  href={education.classProject.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-block text-[13px] text-[#4a4038] underline underline-offset-4 hover:text-[#2a2320]"
                >
                  Built in class: {education.classProject.name} ↗
                </a>
              </CloudCard>

              <CloudCard shape={1} bob={7.5} className="md:mt-12">
                <p className="text-[11px] uppercase tracking-widest text-[#5a4e44]">On campus</p>
                <h3 className="mt-0.5 font-display text-xl">{education.residentAssistant.title}</h3>
                <ul className="mt-2 flex list-disc flex-col gap-1 pl-5 text-left text-sm leading-relaxed text-[#4a4038]">
                  {education.residentAssistant.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </CloudCard>
            </div>

            <CloudCard shape={2} bob={6.5} className="w-full md:ml-[10%] md:w-[52%]">
              <p className="text-[11px] uppercase tracking-widest text-[#5a4e44]">
                Capstone · {education.capstone.period}
              </p>
              <h3 className="mt-0.5 font-display text-xl">{education.capstone.name}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#4a4038]">{education.capstone.summary}</p>
            </CloudCard>
          </div>
        </Hour>

        {/* 1:15 PM: work */}
        <Hour id="work" sky="#f6deb6" time="1:15 PM">
          <div className="flex flex-col gap-1">
            <Heading>Clocked in</Heading>
            <p className="text-sm text-[#4a4038]">
              Newest to oldest<span className="hidden lg:inline">, left to right</span>
            </p>
          </div>

          {/* the time clock rack: a wooden board the cards stand in, with a rail along the bottom */}
          <div className="relative rounded-[10px] bg-[#c99d6e] px-4 pb-40 pt-8 shadow-[inset_0_0_0_6px_#b48658] sm:px-6">
            <ol className="grid items-start gap-x-8 gap-y-44 sm:grid-cols-2 lg:grid-cols-4">
              {work.map((job, i) => (
                <li key={job.company}>
                  <TimeCard job={job} tilt={TILTS[i % TILTS.length]} />
                </li>
              ))}
            </ol>
            <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-10 rounded-b-[10px] bg-[#a97a4d]" />
          </div>
        </Hour>

        {/* 4:40 PM: Forge */}
        {forge?.roles && (
          <Hour id="forge" sky="#f3c894" time="4:40 PM">
            <div className="flex max-w-2xl flex-col gap-5">
              <Heading>After class: Forge</Heading>
              <p className="text-lg leading-relaxed text-[#3a2e26]">
                Forge at Northeastern is a student-run software studio. I started as a developer, led a project
                team, and now direct the software branch.
              </p>
            </div>
            <ForgeTimeline roles={forge.roles} photos={FORGE_PHOTOS} />
          </Hour>
        )}

        {/* 6:05 PM: life */}
        <Hour id="life" sky="#f1b97a" time="6:05 PM">
          <Heading>Off the clock</Heading>
          <p className="max-w-xl text-lg leading-relaxed text-[#3a2e26]">Usually somewhere new.</p>
          <TravelGlobe places={places} />
        </Hour>

        {/* 7:12 PM: golden hour */}
        {/* dusk passes through rose, plum and violet on its way to night, over a longer stretch */}
        <Hour id="golden" sky="#d96f4e" via={["#c0605f", "#8e4a63", "#5a3757"]} blend={1.8} time="7:12 PM">
          <h2 className="font-display text-5xl text-[#22140f] sm:text-7xl">Golden hour.</h2>
          <p className="max-w-xl text-lg leading-relaxed text-[#22140f]">
            My favourite part of any day. I chase these wherever I am.
          </p>
          <ul className="grid grid-cols-2 gap-3 md:grid-cols-3">
            {sunsets.imagePaths.map((src, i) =>
              src ? (
                <li key={src}>
                  <Image
                    src={src}
                    alt={`Sunset ${i + 1}`}
                    width={360}
                    height={260}
                    sizes="(max-width: 768px) 45vw, 360px"
                    className="sun-shadow aspect-[4/3] w-full rounded-xl object-cover"
                  />
                </li>
              ) : null,
            )}
          </ul>
        </Hour>

        {/* 8:30 PM: dusk */}
        <Hour id="hi" sky="#2e2440" time="8:30 PM" dark>
          <h2 className="font-display text-4xl leading-tight sm:text-6xl">
            Before it gets dark, <em>say hi.</em>
          </h2>
          <ContactForm />
          <p className="pt-10 text-sm text-[#b3a8c6]">
            <a href="/plain" className="underline underline-offset-4 hover:text-[#f7eedf]">
              Plain version
            </a>
          </p>
        </Hour>
      </main>
    </div>
  );
}
