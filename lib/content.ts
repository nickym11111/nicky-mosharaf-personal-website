// Shared site content: used by the desktop (/) and the plain version (/plain).

export type Role = {
  title: string;
  period: string;
  highlights: string[];
  project?: string;
  projectUrl?: string;
};

export type Experience = {
  /** "work": jobs, internships and co-ops. "campus": Northeastern courses and clubs. */
  kind: "work" | "campus";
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

export const experiences: Experience[] = [
  {
    role: "Software Engineer Co-op",
    company: "studio 3e8",
    kind: "work",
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
    kind: "work",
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
    kind: "work",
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
    kind: "campus",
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
    kind: "work",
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
    kind: "campus",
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

export const hobbies: {
  title: string;
  imagePaths: (string | null)[];
  captions?: (string | null)[];
}[] = [
  {
    title: "Sunsets",
    imagePaths: [
      "/images/sunsets/IMG_1632.jpg",
      "/images/sunsets/IMG_2432.jpg",
      "/images/sunsets/IMG_2630.jpg",
      "/images/sunsets/IMG_5287.jpg",
      "/images/sunsets/IMG_5772.jpg",
      "/images/sunsets/IMG_7946.jpg",
    ],
  },
  {
    title: "Travel",
    imagePaths: [
      "/images/travel_barcelona.jpg",
      "/images/travel_albania.jpg",
      "/images/london_me.jpg",
      "/images/travel_brazil.jpg",
      "/images/travel_costa_rica.jpg",
      "/images/travel_montreal.jpg",
      "/images/travel_dublin.jpg",
      "/images/travel_italy.jpg",
      "/images/travel_morocco.jpg",
    ],
    captions: [
      "Spain",
      "Albania",
      "England",
      "Brazil",
      "Costa Rica",
      "Canada",
      "Ireland",
      "Italy",
      "Morocco",
    ],
  },
  {
    title: "Food",
    imagePaths: [
      "/images/food_IMG_2726.jpg",
      "/images/food_IMG_1652.jpg",
      "/images/food_IMG_1396.jpg",
      "/images/food_IMG_0877.jpg",
      "/images/food_IMG_0945.jpg",
      "/images/food_IMG_1921.jpg",
    ],
  },
];


// From Nicky's September 2026 résumé.
export const education = {
  school: "Northeastern University",
  college: "Khoury College of Computer Sciences",
  degree: "B.S. in Computer Science",
  concentration: "Concentration in Artificial Intelligence",
  expected: "Expected May 2027",
  stats: [
    { label: "GPA", value: "3.94 / 4.0" },
    { label: "Honors", value: "John Martinson Honors Program" },
    { label: "Recognition", value: "Dean's List" },
  ],
  coursework: [
    "Graduate Algorithms",
    "Object Oriented Design",
    "Artificial Intelligence",
    "Linear Algebra",
    "Computer Systems",
    "Foundations of Data Science",
    "Machine Learning and Data Mining 1",
  ],
  capstone: {
    name: "ServiceNow Practicum",
    period: "Spring 2026",
    summary:
      "An end-to-end overtime management system on ServiceNow, with Flow Designer approval workflows, custom UI Builder interfaces, and automated payroll and HR notifications.",
  },
  residentAssistant: {
    title: "Resident Assistant",
    // TODO(Nicky): add a sentence or two about the RA role; the section shows the title only until then.
    description: "",
  },
};
