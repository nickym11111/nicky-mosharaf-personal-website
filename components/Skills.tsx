const skillGroups = [
  {
    category: "Frontend",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Vue.js", "Svelte", "HTML & CSS"],
  },
  {
    category: "Backend",
    skills: ["Node.js", "Python", "Go", "FastAPI", "Express", "GraphQL", "REST APIs"],
  },
  {
    category: "Data & Storage",
    skills: ["PostgreSQL", "Redis", "Supabase", "MongoDB", "Kafka", "BigQuery", "Prisma"],
  },
  {
    category: "Cloud & Infrastructure",
    skills: ["AWS", "GCP", "Docker", "Kubernetes", "Terraform", "Cloudflare", "Vercel"],
  },
  {
    category: "Tooling & Workflow",
    skills: ["Git", "GitHub Actions", "Jest", "Playwright", "Figma", "Linear", "Datadog"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-28 px-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-16 border-b border-stone-200 pb-8">
          <p className="text-xs uppercase tracking-widest text-stone-400 mb-3">
            Toolkit
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-stone-900">
            Skills
          </h2>
        </div>

        {/* Skill groups */}
        <div className="space-y-10">
          {skillGroups.map((group) => (
            <div key={group.category} className="grid md:grid-cols-12 gap-4 items-start">
              <div className="md:col-span-3">
                <span className="text-xs uppercase tracking-widest text-stone-400">
                  {group.category}
                </span>
              </div>
              <div className="md:col-span-9 flex flex-wrap gap-3">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-sm text-stone-700 border border-stone-200 px-3 py-1.5 hover:border-green hover:text-green transition-colors duration-200 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Footnote */}
        <p className="mt-16 text-xs text-stone-400 border-t border-stone-200 pt-8">
          Always learning. Currently exploring Rust and LLM application development.
        </p>
      </div>
    </section>
  );
}
