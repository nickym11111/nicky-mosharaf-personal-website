import type { Metadata } from "next";
import Image from "next/image";
import BeforeAfter from "@/components/casestudy/BeforeAfter";
import { BackLink, CaseStudyPage, Closing, Story } from "@/components/casestudy/CaseStudy";

export const metadata: Metadata = {
  title: "Capital One",
  description:
    "Software Engineer Intern at Capital One, Summer 2026: membership number autofill and format hints across 22 partner loyalty programs in Miles Transfer.",
};

const JOB = {
  company: "Capital One",
  intro:
    "I spent the summer on Capital One's Miles Transfer team. My project was autofill for loyalty membership numbers. Once it was done, I pitched two more ideas of my own and saw them through: format hints for the form, and a transfer history you can actually read.",
  tools: ["Go", "Angular", "TypeScript", "PostgreSQL"],
};

/** Screenshots come from test accounts: the names, numbers and codes in them aren't real customers'. */
export default function CapitalOne() {
  return (
    <CaseStudyPage>
      <header className="flex flex-col gap-8">
        <BackLink />
        <div className="grid items-center gap-10 sm:grid-cols-[1fr_220px]">
          <div className="flex flex-col gap-4">
            <h1 className="font-display text-5xl leading-[1.02] sm:text-[64px]">{JOB.company}</h1>
            <p className="text-lg leading-relaxed text-[#3a2e26]">{JOB.intro}</p>
          </div>
          <div className="mx-auto w-[200px] -rotate-[3deg] bg-[#fffaf0] px-2 pb-9 pt-2 shadow-[0_12px_26px_rgba(80,50,20,0.28)] sm:w-[220px]">
            <Image
              src="/images/me_at_capital_one.jpg"
              alt="Nicky standing in front of the Capital One Hall sign"
              width={2934}
              height={4089}
              sizes="220px"
              priority
              className="aspect-[4/5] h-auto w-full object-cover"
              style={{ objectPosition: "center 20%" }}
            />
          </div>
        </div>
      </header>

      <Story
        id="autofill"
        title="No more typing your ID"
        stat="22 partner programs"
        media={
          <figure className="m-0 flex flex-col gap-2">
            <Image
              src="/images/capitalone/autofill.jpg"
              alt="The Transfer Your Miles form with the Aeroplan membership number already filled in, last used on 07/23/2026, and the Next button ready"
              width={1030}
              height={1516}
              sizes="(min-width: 768px) 340px, 90vw"
              className="mx-auto h-auto w-full max-w-[340px] rounded-lg border border-[#e7dcc6]"
            />
            <figcaption className="text-center text-sm text-[#5a4e44]">A repeat transfer, ready to go. From a test account.</figcaption>
          </figure>
        }
      >
        <p>
          This was the project I was given. Moving miles to an airline or hotel meant typing your loyalty membership number every time,
          for any of 22 partner programs. I built autofill for it in Go and Angular: the number you used last is saved and filled in, with
          the date you last used it, so a repeat transfer is one tap on Next.
        </p>
        <p>While building the form I also found and fixed 2 bugs that were already in the web app, outside the work I was given.</p>
      </Story>

      <Story
        id="hints"
        title="Hints instead of errors"
        stat="1 field instead of 2"
        media={
          <BeforeAfter
            before={{
              src: "/images/capitalone/id-before.jpg",
              width: 1041,
              height: 1552,
              alt: "The old form: a locked cardholder name box, a membership number field with the error Please verify your Membership #, and a second field to confirm the number",
            }}
            after={{
              src: "/images/capitalone/id-after.jpg",
              width: 1020,
              height: 1509,
              alt: "The new form: the cardholder name as plain text and one membership number field with the hint Membership # should be 9 or 11 digits",
            }}
          />
        }
      >
        <p>
          Working on autofill, I kept seeing the same problem in the form around it. It asked for the number twice and only said
          &ldquo;Please verify your Membership #&rdquo; once it was already wrong, even though every partner formats its numbers
          differently. That wasn&apos;t part of my project, so I pitched a fix to the team and built it: a pattern for each of the 22
          programs that tells you what to enter before you get it wrong, like &ldquo;Membership # should be 9 or 11 digits&rdquo;.
        </p>
        <p>With the hint doing the checking, the confirm field could go, and the cardholder name became plain text instead of a locked box.</p>
      </Story>

      <Story
        id="history"
        title="Transfers you can follow"
        stat="3 statuses"
        media={
          <BeforeAfter
            stack
            before={{
              src: "/images/capitalone/history-before.jpg",
              width: 1460,
              height: 981,
              alt: "The old Pending Transfers list, where every transfer shows the same labels and the placeholder code CUST-ORD-CATCH-ALL",
            }}
            after={{
              src: "/images/capitalone/history-after.jpg",
              width: 1482,
              height: 1009,
              alt: "The new Recent Transfer History table with partner, date, amount, confirmation code and a Processing, Completed or Failed status for each transfer",
            }}
          />
        }
      >
        <p>
          My second idea came from the step after a transfer. The pending list showed the same labels and a placeholder code for every
          entry, so you couldn&apos;t tell your transfers apart. I proposed replacing it with a proper history and built it with a teammate. Each transfer now
          gets its own row with the partner, date, amount, confirmation code and a status: processing, completed or failed.
        </p>
      </Story>

      <Closing tools={JOB.tools} topic="Capital One" />
    </CaseStudyPage>
  );
}
