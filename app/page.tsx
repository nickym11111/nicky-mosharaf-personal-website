import Image from "next/image";
import Sky from "@/components/sunset/Sky";
import ContactForm from "@/components/sunset/ContactForm";
import { education, experiences, hobbies, skills } from "@/lib/content";

const work = experiences.filter((e) => e.kind === "work");
const forge = experiences.find((e) => e.company === "Forge at Northeastern");
const practicum = experiences.find((e) => e.company === "Northeastern University");
const [sunsets, travel, food] = hobbies;

const NAV = [
  { href: "#school", label: "Education" },
  { href: "#work", label: "Work" },
  { href: "#forge", label: "Forge" },
  { href: "#life", label: "Life" },
  { href: "#hi", label: "Say hi" },
];

/** One time of day. `sky` is the background the page blends to while this section is on screen. */
function Hour({
  id,
  sky,
  time,
  dark = false,
  children,
}: {
  id: string;
  sky: string;
  time: string;
  dark?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      data-sky={sky}
      data-time={time}
      aria-label={time}
      className={`scroll-mt-16 px-[6%] py-24 sm:py-32 ${dark ? "text-[#f7eedf]" : "text-[#2a2320]"}`}
    >
      <div className="mx-auto flex max-w-[1120px] flex-col gap-7">{children}</div>
    </section>
  );
}

const Heading = ({ children }: { children: React.ReactNode }) => (
  <h2 className="font-display text-4xl leading-tight sm:text-5xl">{children}</h2>
);

const Tags = ({ tags }: { tags: string[] }) => (
  <ul className="flex flex-wrap gap-1.5" aria-label="Tools">
    {tags.map((t) => (
      <li key={t} className="rounded-full bg-white/60 px-2.5 py-1 text-xs">
        {t}
      </li>
    ))}
  </ul>
);

export default function Home() {
  return (
    <div className="relative font-sans">
      <Sky />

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
              <p className="max-w-xl text-lg leading-relaxed text-[#4a4038] sm:text-xl">
                Software engineer in Boston. I study Computer Science at Northeastern University, and I&apos;m
                energized by hard problems and good people.
              </p>
              <p className="text-sm text-[#5a4e44]">Scroll to spend a day with me ↓</p>
            </div>
            <Image
              src="/images/headshot.jpg"
              alt="Portrait of Nicky Mosharaf"
              width={340}
              height={425}
              sizes="(max-width: 640px) 90vw, 340px"
              preload
              className="aspect-[4/5] w-full max-w-[340px] flex-[1_1_280px] rounded-3xl object-cover object-top"
            />
          </div>
        </Hour>

        {/* 10:30 AM: Northeastern */}
        <Hour id="school" sky="#f7f1e3" time="10:30 AM">
          <Heading>Class is in session</Heading>
          <div>
            <p className="text-xl font-semibold">{education.school}</p>
            <p className="text-[#4a4038]">
              {education.college} · {education.degree}, {education.concentration} · {education.expected}
            </p>
          </div>
          <dl className="grid gap-3 sm:grid-cols-3">
            {education.stats.map((s) => (
              <div key={s.label} className="rounded-2xl bg-white/70 px-5 py-4">
                <dt className="text-xs uppercase tracking-widest text-[#5a4e44]">{s.label}</dt>
                <dd className="mt-1 text-lg font-semibold">{s.value}</dd>
              </div>
            ))}
          </dl>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl bg-white/70 p-6">
              <p className="text-xs uppercase tracking-widest text-[#5a4e44]">
                Capstone · {education.capstone.period}
              </p>
              <h3 className="mt-1 font-display text-2xl">{education.capstone.name}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[#4a4038]">{education.capstone.summary}</p>
              {practicum && (
                <div className="mt-3">
                  <Tags tags={practicum.tags} />
                </div>
              )}
            </div>
            <div className="flex flex-col gap-4 rounded-2xl bg-white/70 p-6">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#5a4e44]">On campus</p>
                <h3 className="mt-1 font-display text-2xl">{education.residentAssistant.title}</h3>
                {education.residentAssistant.description && (
                  <p className="mt-2 text-[15px] leading-relaxed text-[#4a4038]">
                    {education.residentAssistant.description}
                  </p>
                )}
              </div>
              <div>
                <p className="mb-2 text-xs uppercase tracking-widest text-[#5a4e44]">Coursework</p>
                <Tags tags={education.coursework} />
              </div>
            </div>
          </div>
        </Hour>

        {/* 1:15 PM: work */}
        <Hour id="work" sky="#f6deb6" time="1:15 PM">
          <Heading>Clocked in</Heading>
          <ul className="grid gap-4 md:grid-cols-2">
            {work.map((e) => {
              const photo = e.imagePaths.find((p): p is string => !!p);
              return (
                <li key={e.company} className="overflow-hidden rounded-2xl bg-[#fff8ec]">
                  {photo && (
                    <Image
                      src={photo}
                      alt={`At ${e.company}`}
                      width={560}
                      height={220}
                      sizes="(max-width: 768px) 90vw, 540px"
                      className="h-48 w-full object-cover"
                    />
                  )}
                  <div className="flex flex-col gap-3 p-6">
                    <div>
                      <h3 className="font-display text-2xl">{e.company}</h3>
                      <p className="text-sm text-[#5a4e44]">
                        {e.role} · {e.location} · {e.period}
                      </p>
                    </div>
                    {e.highlights && (
                      <ul className="list-disc pl-5 text-[15px] leading-relaxed text-[#4a4038]">
                        {e.highlights.map((h) => (
                          <li key={h}>{h}</li>
                        ))}
                      </ul>
                    )}
                    <Tags tags={e.tags} />
                  </div>
                </li>
              );
            })}
          </ul>
          <div className="flex flex-col gap-3 rounded-2xl bg-[#fff8ec] p-6">
            <h3 className="font-display text-xl">Tools I use</h3>
            <div className="flex flex-col gap-2 sm:flex-row sm:gap-4">
              <p className="w-28 shrink-0 text-sm text-[#5a4e44]">Languages</p>
              <Tags tags={skills.languages} />
            </div>
            <div className="flex flex-col gap-2 sm:flex-row sm:gap-4">
              <p className="w-28 shrink-0 text-sm text-[#5a4e44]">Tools &amp; libraries</p>
              <Tags tags={skills.tools} />
            </div>
          </div>
        </Hour>

        {/* 4:40 PM: Forge */}
        {forge?.roles && (
          <Hour id="forge" sky="#f3c894" time="4:40 PM">
            <Heading>After class: Forge</Heading>
            <p className="max-w-2xl text-lg leading-relaxed text-[#3a2e26]">
              Forge at Northeastern is a student-run software studio. I started as a developer, led a project
              team, and now direct the software branch.
            </p>
            <ol className="grid gap-4 md:grid-cols-3">
              {forge.roles.map((r) => (
                <li key={r.title} className="flex flex-col gap-2 rounded-2xl bg-[#fbe6c8] p-6">
                  <p className="text-sm text-[#5a4234]">{r.period}</p>
                  <h3 className="font-display text-xl">{r.title}</h3>
                  <ul className="list-disc pl-5 text-[15px] leading-relaxed text-[#3a2e26]">
                    {r.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                  {r.project && r.projectUrl && (
                    <a
                      href={r.projectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-auto pt-2 text-sm font-semibold underline underline-offset-4"
                    >
                      {r.project} on GitHub ↗
                    </a>
                  )}
                </li>
              ))}
            </ol>
          </Hour>
        )}

        {/* 6:05 PM: life */}
        <Hour id="life" sky="#f1b97a" time="6:05 PM">
          <Heading>Off the clock</Heading>
          <p className="max-w-xl text-lg leading-relaxed text-[#3a2e26]">
            Usually somewhere new, or looking for something good to eat.
          </p>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {travel.imagePaths.map((src, i) =>
              src ? (
                <li key={src}>
                  <figure className="flex flex-col gap-2">
                    <Image
                      src={src}
                      alt={travel.captions?.[i] ?? "Travel photo"}
                      width={220}
                      height={290}
                      sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 210px"
                      className="aspect-[3/4] w-full rounded-xl object-cover"
                    />
                    <figcaption className="text-sm font-medium">{travel.captions?.[i]}</figcaption>
                  </figure>
                </li>
              ) : null,
            )}
          </ul>
          <ul className="grid grid-cols-3 gap-3 sm:grid-cols-6">
            {food.imagePaths.map((src, i) =>
              src ? (
                <li key={src}>
                  <Image
                    src={src}
                    alt={`Food photo ${i + 1}`}
                    width={180}
                    height={180}
                    sizes="(max-width: 640px) 30vw, 180px"
                    className="aspect-square w-full rounded-xl object-cover"
                  />
                </li>
              ) : null,
            )}
          </ul>
        </Hour>

        {/* 7:12 PM: golden hour */}
        <Hour id="golden" sky="#d96f4e" time="7:12 PM">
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
                    className="aspect-[4/3] w-full rounded-xl object-cover"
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
