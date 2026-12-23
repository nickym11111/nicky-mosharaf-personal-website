import Image from "next/image";
import Link from "next/link";
import type { Experience } from "@/lib/content";

/**
 * One job drawn as a paper time card standing in the rack: a "TIME CARD | FALL 2026" strip,
 * the company logo, company and role, the short bullets and tools, and a polaroid pinned to the
 * bottom edge. `tilt` (degrees) gives each card in the rack a slightly different angle.
 *
 * A job with its own page is one big link: the card grows a little on hover or keyboard focus,
 * and a quiet "See what I built →" line says where it goes on touch screens, which have no hover.
 */
export default function TimeCard({ job, tilt }: { job: Experience; tilt: number }) {
  const photo = job.imagePaths.find((p): p is string => !!p);
  const bullets = job.summary ?? job.highlights ?? [];

  const card = (
    <article
      className={`sun-shadow relative rounded-[4px] border border-[#e7dcc6] bg-[#fffdf6] ${
        job.caseStudy
          ? "transition-[scale] duration-200 ease-out group-hover:scale-[1.04] group-focus-visible:scale-[1.04] group-focus-visible:outline group-focus-visible:outline-2 group-focus-visible:outline-offset-4 group-focus-visible:outline-[#3e5c76] motion-reduce:transition-none"
          : ""
      }`}
      style={{ rotate: `${tilt}deg` }}
    >
      <div className="flex justify-between border-t-2 border-b border-[#2a2320] px-3.5 py-1.5 font-mono text-[10px] font-semibold tracking-[2px]">
        <span>TIME CARD</span>
        <span>{(job.term ?? job.period).toUpperCase()}</span>
      </div>

      <div className="flex flex-col gap-2.5 px-4 pb-[64px] pt-3.5 text-center">
        {job.logo && (
          <Image
            src={job.logo}
            alt={`${job.company} logo`}
            width={120}
            height={48}
            className={`mx-auto h-12 w-[120px] rounded-lg border border-[#e7dcc6] bg-white ${
              job.logoFit === "contain" ? "object-contain" : "object-cover"
            }`}
          />
        )}
        <div>
          <h3 className="font-display text-[21px] leading-tight">{job.company}</h3>
          <p className="mt-0.5 text-xs text-[#5a4e44]">{job.role}</p>
        </div>
        <ul className="flex flex-col gap-1.5 text-left text-[12.5px] leading-[19px] text-[#3a2e26]">
          {bullets.map((b) => (
            <li key={b} className="pl-3 -indent-2.5">
              • {b}
            </li>
          ))}
        </ul>
        <p className="border-t border-dashed border-[#e7dcc6] pt-2 text-[11px] text-[#5a4e44]">{job.tags.join(" · ")}</p>
        {job.caseStudy && (
          <span className="self-center text-[12.5px] font-semibold text-[#3e5c76] underline underline-offset-4 group-hover:decoration-2">
            See what I built{" "}
            <span aria-hidden="true" className="inline-block transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none">
              →
            </span>
          </span>
        )}
      </div>

      {photo && (
        // polaroid pinned to the bottom edge, tilted against the card
        <div
          className="sun-shadow absolute -bottom-[108px] left-1/2 z-10 -ml-[86px] bg-[#fffaf0] px-1.5 pb-[26px] pt-1.5"
          style={{ transform: `rotate(${-tilt * 3}deg)` }}
        >
          <span
            aria-hidden="true"
            className="absolute -top-1.5 left-1/2 -ml-[7px] h-3.5 w-3.5 rounded-full bg-[#3e5c76] shadow-[0_2px_3px_rgba(0,0,0,0.3),inset_-3px_-3px_0_rgba(0,0,0,0.18)]"
          />
          <Image
            src={photo}
            alt={`At ${job.company}`}
            width={160}
            height={120}
            sizes="160px"
            className="h-[120px] w-40 object-cover"
            style={{ objectPosition: job.photoFocus ?? "center" }}
          />
        </div>
      )}
    </article>
  );

  if (!job.caseStudy) return card;
  return (
    <Link
      href={job.caseStudy}
      className="group relative block rounded-[4px] hover:z-20 focus-visible:z-20 focus-visible:outline-none"
    >
      {card}
    </Link>
  );
}
