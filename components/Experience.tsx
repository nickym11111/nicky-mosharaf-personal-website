"use client";

import Link from "next/link";
import PhotoStack from "./PhotoStack";

type Role = {
  title: string;
  period: string;
  highlights: string[];
  project?: string;
  projectUrl?: string;
};

type Experience = {
  role?: string;
  roles?: Role[];
  company: string;
  location: string;
  period: string;
  upcoming: boolean;
  highlights?: string[];
  tags: string[];
  imagePaths: (string | null)[];
  imageAspect?: string;
  imageWidth?: string;
};

const experiences: Experience[] = [
  {
    role: "Software Engineer Co-op",
    company: "studio 3e8",
    location: "Somerville, MA",
    period: "August – December 2026",
    upcoming: false,
    highlights: [
      "Rebuilding the operator UI end to end for a breakthrough metal 3D printer",
      "Building a computer vision system to detect and stop faulty prints early",
    ],
    tags: ["Full-Stack", "Computer Vision", "Hardware", "Rust"],
    imagePaths: ["/images/studio3e8_icecream.jpg"],
    imageAspect: "aspect-[16/9]",
    imageWidth: "w-64",
  },
  {
    role: "Software Engineer Intern",
    company: "Capital One",
    location: "Richmond, VA",
    period: "June – August 2026",
    upcoming: false,
    highlights: [
      "Built a Go/Angular autofill feature spanning 22 partner loyalty programs",
      "Proposed and shipped an end-to-end regex validation system",
      "Caught and fixed 2 pre-existing bugs in Capital One's web app",
    ],
    tags: ["Go", "Angular", "PostgreSQL"],
    imagePaths: ["/images/me_at_capital_one.jpg", "/images/CapitalOneTeam.JPEG"],
    imageWidth: "w-48",
  },
  {
    role: "Machine Learning Co-op",
    company: "GSK",
    location: "Cambridge, MA",
    period: "September – December 2025",
    upcoming: false,
    highlights: [
      "Trained an Embedder model with checkpoint recovery and Tensorboard tracking",
      "Built a GraphBatchSampler achieving 6x representation of targeted molecules in test sets",
      "Delivered a BigQuery embedding pipeline enabling fast 3D similarity search",
    ],
    tags: ["Python", "PyTorch Lightning", "BigQuery", "Tensorboard"],
    imagePaths: ["/images/gsk_co_ops.jpg"],
    imageAspect: "aspect-[4/3]",
    imageWidth: "w-56",
  },
  {
    company: "Forge at Northeastern",
    location: "Boston, MA",
    period: "January 2025 – Present",
    upcoming: false,
    roles: [
      {
        title: "Software Director",
        period: "July 2026 – Present",
        highlights: [
          "Mentor 4 project leads, guiding 35+ students across every project",
          "Set documentation, git workflow, and deployment standards org-wide",
        ],
      },
      {
        title: "Software Project Lead",
        period: "September – December 2025",
        highlights: [
          "Led 8 developers building a shared-kitchen app in one semester",
          "Owned the roadmap and led code and design reviews",
        ],
        project: "KitchenCloud",
        projectUrl: "https://github.com/nickym11111/forge_fall_25_project",
      },
      {
        title: "Software Developer",
        period: "January – April 2025",
        highlights: [
          "Built key screens for a workplace wellness app",
          "Designed the rewards and leaderboard experience",
        ],
        project: "Moosement",
        projectUrl: "https://github.com/victoriachinn/Forge25",
      },
    ],
    tags: ["React Native", "TypeScript", "Python", "FastAPI", "Supabase", "MongoDB", "Jira"],
    imagePaths: [
      "/images/AboutUsTeamPhoto-CG5U9Uto.jpg",
      "/images/forge_showcase.jpeg",
      "/images/me_speaking_@_forge.jpeg",
    ],
    imageAspect: "aspect-[4/3]",
    imageWidth: "w-56",
  },
  {
    role: "Software Engineer Intern",
    company: "NewGrid Inc",
    location: "Somerville, MA",
    period: "June – August 2025",
    upcoming: false,
    highlights: [
      "Reduced process run time by 45% through Python caching",
      "Delivered 4 full-stack pages on internal grid analysis tooling",
    ],
    tags: ["Python", "TypeScript", "Vue.js"],
    imagePaths: ["/images/climate_tech_stock_photo.jpeg", "/images/Women_of_GTL.jpg"],
    imageAspect: "aspect-[16/9]",
    imageWidth: "w-64",
  },
  {
    role: "ServiceNow Practicum",
    company: "Northeastern University",
    location: "Boston, MA",
    period: "Spring 2026",
    upcoming: false,
    highlights: [
      "Designed approval workflows with branching, looping, and error handling",
      "Built custom UI for overtime logging, monthly views, and approval tracking",
      "Automated payroll and HR email notifications",
    ],
    tags: ["ServiceNow", "Flow Designer", "UI Builder", "Automated Test Framework"],
    imagePaths: ["/images/servicenow_team.jpg", "/images/servicenow_full_group.jpeg"],
    imageAspect: "aspect-[3/2]",
    imageWidth: "w-56",
  },
];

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
