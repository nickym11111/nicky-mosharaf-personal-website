"use client";

import Link from "next/link";
import PhotoStack from "./PhotoStack";

import { experiences } from "@/lib/content";

const OBJECT_POSITIONS: Record<string, string> = {
  "/images/servicenow_team.jpg": "30% center",
};

export default function Experience() {
  return (
    <section id="experience" className="pt-28 pb-16 px-8">
      <div className="max-w-5xl mx-auto">
        <div className="mb-2 border-b border-stone-200 pb-8">
          <p className="text-xs uppercase tracking-widest text-stone-400 mb-3">
            At work
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-stone-900">
            Experience
          </h2>
        </div>

        <div className="divide-y divide-stone-100">
          {experiences.map((exp) => (
            <div key={`${exp.company}-${exp.period}`} className="py-10">
              <div className="grid md:grid-cols-12 gap-8">
                {/* Left — meta */}
                <div className="md:col-span-3 shrink-0">
                  <p className="text-sm text-stone-400 tracking-wide mb-1">
                    {exp.period}
                  </p>
                  <p className="text-base font-medium text-green">{exp.company}</p>
                  <p className="text-sm text-stone-400 mt-0.5">{exp.location}</p>
                  {exp.upcoming && (
                    <span className="inline-block mt-3 text-[10px] uppercase tracking-widest border border-green text-green px-2 py-0.5">
                      Incoming
                    </span>
                  )}
                </div>

                {/* Right — details */}
                <div className="md:col-span-9 flex flex-col sm:flex-row sm:items-start gap-6 justify-between">
                  <div className="flex-1 min-w-0">
                    {exp.roles ? (
                      <div className="space-y-6 mb-5">
                        {exp.roles.map((r) => (
                          <div key={r.title}>
                            <div className="flex items-baseline gap-3 mb-2">
                              <h3 className="font-serif text-lg font-semibold text-stone-900">
                                {r.title}
                              </h3>
                              <span className="text-xs text-stone-400">{r.period}</span>
                            </div>
                            <ul className="space-y-2 mb-2">
                              {r.highlights.map((h) => (
                                <li key={h} className="flex items-start gap-3 text-sm text-stone-500">
                                  <span className="text-green mt-1 shrink-0 text-xs leading-none">·</span>
                                  {h}
                                </li>
                              ))}
                            </ul>
                            {r.project && (
                              r.projectUrl ? (
                                <a
                                  href={r.projectUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-xs text-green hover:text-green-hover border-b border-green pb-px transition-colors duration-200"
                                >
                                  {r.project} →
                                </a>
                              ) : (
                                <span className="text-xs text-stone-400">{r.project}</span>
                              )
                            )}
                          </div>
                        ))}
                      </div>
                    ) : (
                      <>
                        <h3 className="font-serif text-xl font-semibold text-stone-900 mb-4">
                          {exp.role}
                        </h3>
                        <ul className="space-y-2 mb-5">
                          {exp.highlights?.map((h) => (
                            <li key={h} className="flex items-start gap-3 text-sm text-stone-500">
                              <span className="text-green mt-1 shrink-0 text-xs leading-none">·</span>
                              {h}
                            </li>
                          ))}
                        </ul>
                      </>
                    )}
                    <div className="flex flex-wrap gap-x-3 gap-y-1">
                      {exp.tags.map((tag, i) => (
                        <span key={tag} className="text-xs text-stone-400">
                          {tag}{i < exp.tags.length - 1 ? " ·" : ""}
                        </span>
                      ))}
                    </div>
                  </div>
                  <PhotoStack
                    imagePaths={exp.imagePaths}
                    aspect={exp.imageAspect}
                    width={exp.imageWidth}
                    objectPositions={OBJECT_POSITIONS}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 flex justify-center">
          <Link
            href="/interests"
            className="inline-flex items-center gap-2 px-8 py-3 bg-green text-white text-sm font-medium tracking-wide hover:bg-green-hover transition-colors duration-200"
          >
            View my interests →
          </Link>
        </div>
      </div>
    </section>
  );
}
