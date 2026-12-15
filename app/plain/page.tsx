import type { Metadata } from "next";
import Link from "next/link";
import { education, experiences, hobbies, skills } from "@/lib/content";
import { EMAIL, GITHUB, LINKEDIN } from "@/lib/sendMessage";

export const metadata: Metadata = {
  title: "Plain version",
  description: "Nicky Mosharaf's experience, education and projects as one simple page.",
};

const work = experiences.filter((e) => e.kind === "work");
const forge = experiences.find((e) => e.company === "Forge at Northeastern");

const H2 = ({ children }: { children: React.ReactNode }) => (
  <h2 className="mb-4 mt-14 border-b border-stone-200 pb-2 font-display text-2xl">{children}</h2>
);

// Everything on the home page as one quiet, text-first page: quick to skim and screen-reader friendly.
export default function PlainPage() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-16 text-[#2a2320]">
      <Link href="/" className="text-sm text-stone-600 underline underline-offset-4">
        ← Back to the full site
      </Link>
      <h1 className="mt-8 font-display text-4xl">Nicky Mosharaf</h1>
      <p className="mt-2 text-stone-600">Software engineer · Boston, MA</p>
      <p className="mt-4 leading-relaxed">
        I&apos;m a Computer Science student at Northeastern University, energized by hard problems and good people.
      </p>
      <p className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm">
        <a href={`mailto:${EMAIL}`} className="underline underline-offset-4">{EMAIL}</a>
        <a href={LINKEDIN} className="underline underline-offset-4">LinkedIn</a>
        <a href={GITHUB} className="underline underline-offset-4">GitHub</a>
      </p>

      <H2>Experience</H2>
      <ul className="flex flex-col gap-8">
        {work.map((e) => (
          <li key={e.company}>
            <h3 className="font-semibold">
              {e.role}, {e.company}
            </h3>
            <p className="text-sm text-stone-600">
              {e.location} · {e.period}
            </p>
            {e.highlights && (
              <ul className="mt-2 list-disc pl-5 leading-relaxed">
                {e.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            )}
            <p className="mt-2 text-sm text-stone-600">{e.tags.join(" · ")}</p>
          </li>
        ))}
      </ul>

      <H2>Skills</H2>
      <p className="leading-relaxed">
        <span className="font-semibold">Languages:</span> {skills.languages.join(", ")}
      </p>
      <p className="mt-1 leading-relaxed">
        <span className="font-semibold">Tools and libraries:</span> {skills.tools.join(", ")}
      </p>

      <H2>Education</H2>
      <h3 className="font-semibold">
        {education.school}, {education.college}
      </h3>
      <p className="text-sm text-stone-600">
        {education.degree}, {education.concentration} · {education.expected}
      </p>
      <p className="mt-2 leading-relaxed">{education.stats.map((s) => `${s.label}: ${s.value}`).join(" · ")}</p>
      <h4 className="mt-5 font-semibold">
        Capstone: {education.capstone.name} ({education.capstone.period})
      </h4>
      <p className="mt-1 leading-relaxed">{education.capstone.summary}</p>
      <h4 className="mt-5 font-semibold">
        {education.residentAssistant.title}, {education.residentAssistant.org}
      </h4>
      <p className="text-sm text-stone-600">{education.residentAssistant.period}</p>
      <ul className="mt-1 list-disc pl-5 leading-relaxed">
        {education.residentAssistant.highlights.map((h) => (
          <li key={h}>{h}</li>
        ))}
      </ul>
      <h4 className="mt-5 font-semibold">Coursework</h4>
      <p className="mt-1 leading-relaxed">{education.coursework.join(" · ")}</p>
      <p className="mt-1 leading-relaxed">
        Built in {education.classProject.course}:{" "}
        <a href={education.classProject.url} className="underline underline-offset-4">
          {education.classProject.name}
        </a>
      </p>

      {forge?.roles && (
        <>
          <H2>Forge at Northeastern</H2>
          <ul className="flex flex-col gap-6">
            {forge.roles.map((r) => (
              <li key={r.title}>
                <h3 className="font-semibold">{r.title}</h3>
                <p className="text-sm text-stone-600">{r.period}</p>
                <ul className="mt-2 list-disc pl-5 leading-relaxed">
                  {r.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                {r.project && r.projectUrl && (
                  <a href={r.projectUrl} className="mt-1 inline-block text-sm underline underline-offset-4">
                    {r.project} on GitHub
                  </a>
                )}
              </li>
            ))}
          </ul>
        </>
      )}

      <H2>Outside work</H2>
      <p className="leading-relaxed">
        {hobbies.map((h) => h.title).join(", ")}. Places I&apos;ve been:{" "}
        {hobbies.find((h) => h.title === "Travel")?.captions?.filter(Boolean).join(", ")}.
      </p>
    </main>
  );
}
