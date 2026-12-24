// Shared site content, used by the home page (/) and the plain version (/plain).
// Job details follow Nicky's December 2026 résumé (v2).

export type Role = {
  title: string;
  period: string;
  /** Short dates for the Forge timeline, e.g. "FALL 2025". */
  term?: string;
  /** One-line summary for the Forge timeline card. */
  summary?: string;
  /** Where the role sits on the Forge timeline, in months after January 2025 (start, end). */
  span?: [number, number];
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
  /** Short term for the home page, e.g. "Fall 2026"; `period` keeps the exact months for /plain. */
  term?: string;
  /** Full bullets, as on the résumé (used on /plain). */
  highlights?: string[];
  /** One-line versions for the home page; falls back to `highlights`. */
  summary?: string[];
  tags: string[];
  imagePaths: (string | null)[];
  /** Company logo (public/images/logos), shown on the time cards. */
  logo?: string;
  /** "contain" for logos with their own white margin, "cover" (default) to fill the tile. */
  logoFit?: "cover" | "contain";
  /** Where to centre the cropped photo on the home page (CSS object-position), e.g. on faces. */
  photoFocus?: string;
  /** Path of this job's case study page, linked from its time card. */
  caseStudy?: string;
};

export const experiences: Experience[] = [
  {
    role: "Software Engineer Co-op",
    company: "Studio 3e8",
    kind: "work",
    location: "Somerville, MA",
    period: "August – December 2026",
    term: "Fall 2026",
    highlights: [
      "Proposed and built a computer vision quality check that lays a test material pattern, measures coverage against expected thresholds, and alerts the team through a Slack bot when a run drifts out of spec, replacing manual operator inspection across 200+ R&D print runs",
      "Redesigned and rebuilt 5 pages of the printer's touchscreen UI in React and TypeScript, with backend fixes in Rust, shipping new features and fixing bugs to improve reliability",
      "Owned the product's public launch: rebuilt the company website (20K+ visitors), built and launched the Kickstarter campaign ($100K pledged on day one), and secured $10K in non-dilutive funding through the Google × Kickstarter Next Wave fund",
    ],
    summary: [
      "Built a computer vision check that flags bad print runs over Slack, replacing manual inspection across 200+ prints",
      "Rebuilt 5 pages of the printer's touchscreen UI in React and TypeScript",
      "Drove the product launch: a new website (20K+ visitors), a Kickstarter ($100K on day one), and $10K from Google × Kickstarter",
    ],
    tags: ["Computer Vision", "Rust", "Python", "JavaScript", "Hardware"],
    photoFocus: "center 30%",
    caseStudy: "/work/studio-3e8",
    logo: "/images/logos/studio3e8.png",
    imagePaths: ["/images/studio3e8_team.jpg", "/images/studio3e8_icecream.jpg"],
  },
  {
    role: "Software Engineer Intern",
    company: "Capital One",
    kind: "work",
    location: "Richmond, VA",
    period: "June – August 2026",
    term: "Summer 2026",
    highlights: [
      "Built a member ID autofill feature spanning 22 partner loyalty programs in Miles Transfer using Go and Angular, eliminating manual entry of airline and hotel loyalty IDs during rewards transfers",
      "Independently conceived and shipped a regex-based validation system that surfaces partner-specific format hints across all 22 programs, reducing input errors and improving form completion",
      "Caught and fixed 2 pre-existing bugs in Capital One's web app while building the autofill UI, beyond the assigned scope",
    ],
    summary: [
      "Built member ID autofill across 22 partner loyalty programs in Go and Angular, so customers no longer type airline and hotel IDs by hand",
      "Independently proposed and shipped validation that shows each partner's ID format, cutting input errors and improving form completion across all 22 programs",
      "Caught and fixed 2 existing bugs in Capital One's web app while building the autofill UI, beyond my assigned scope",
    ],
    tags: ["Go", "Angular", "PostgreSQL"],
    photoFocus: "center 12%",
    logo: "/images/logos/capitalone.png",
    imagePaths: ["/images/me_at_capital_one.jpg", "/images/CapitalOneTeam.JPEG"],
    caseStudy: "/work/capital-one",
  },
  {
    role: "Machine Learning Co-op",
    company: "GSK",
    kind: "work",
    location: "Cambridge, MA",
    period: "September – December 2025",
    term: "Fall 2025",
    highlights: [
      "Refined an Embedder model in PyTorch Lightning to recover from checkpoints and log multiple runs to an interactive TensorBoard dashboard of loss, R² and parameter results",
      "Developed a GraphBatchSampler targeting low-2D, high-3D similarity molecule clusters, reaching 6x representation of targeted molecules in the test set",
      "Created a vector database workflow that uploads large embedding datasets to BigQuery, so chemists can run fast cross-library 3D similarity searches",
    ],
    summary: [
      "Refined an Embedder model in PyTorch Lightning so training recovers from checkpoints, with multiple runs tracked live in a TensorBoard dashboard",
      "Built a sampler targeting molecules with low 2D but high 3D similarity, giving them 6x more representation in the test set",
      "Built a BigQuery vector database workflow for large embedding datasets, so chemists can run fast 3D similarity searches across libraries",
    ],
    tags: ["Python", "PyTorch Lightning", "BigQuery", "TensorBoard"],
    photoFocus: "center 28%",
    logo: "/images/logos/gsk.png",
    logoFit: "contain",
    imagePaths: ["/images/gsk_co_ops.jpg"],
    caseStudy: "/work/gsk",
  },
  {
    company: "Forge at Northeastern",
    kind: "campus",
    location: "Boston, MA",
    period: "January 2025 – Present",
    roles: [
      {
        title: "Software Director",
        period: "July 2026 – Present",
        term: "JUL 2026 – NOW",
        summary: "Hire and lead project leads (12 so far) and set engineering standards for 60+ student developers",
        span: [18, 23.5],
        highlights: [
          "Hire and onboard project leads (12 to date), directing a cumulative 60+ student developers across Forge software projects",
          "Run design and code reviews and set engineering standards across teams: documentation, git workflow and deployment",
        ],
      },
      {
        title: "Software Project Lead",
        period: "September – December 2025",
        term: "FALL 2025",
        summary: "Led 8 developers building KitchenCloud, a mobile tool for shared kitchens, and ran code and design reviews",
        span: [8, 11.5],
        highlights: [
          "Led 8 developers building KitchenCloud, a mobile tool for tracking, cost-splitting and receipt-parsed inventory in shared kitchens",
          "Owned the roadmap and led code and design reviews",
        ],
        project: "KitchenCloud",
        projectUrl: "https://github.com/nickym11111/forge_fall_25_project",
      },
      {
        title: "Software Developer",
        period: "January – April 2025",
        term: "JAN – APR 2025",
        summary: "Built key screens and the rewards and leaderboard experience for Moosement, a workplace wellness app",
        span: [0, 3.5],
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
      "/images/forge_team.jpg",
      "/images/AboutUsTeamPhoto-CG5U9Uto.jpg",
      "/images/forge_showcase.jpeg",
      "/images/me_speaking_@_forge.jpeg",
    ],
  },
  {
    role: "Software Engineer Intern",
    company: "NewGrid Inc",
    kind: "work",
    location: "Somerville, MA",
    period: "June – August 2025",
    term: "Summer 2025",
    highlights: [
      "Created optimization software that significantly increases the transfer capacity of the electricity transmission grid without new hardware, by re-routing flow around congested bottlenecks",
      "Built caches that cut process run time by 45% in Python, and developed 4 full-stack pages in TypeScript and Vue.js to make grid analysis easier to use",
    ],
    summary: [
      "Built optimization software that raises the grid's transfer capacity without new hardware",
      "Cut run time 45% with caching, and built 4 full-stack pages in TypeScript and Vue.js",
    ],
    tags: ["Python", "TypeScript", "Vue.js", "Optimization"],
    photoFocus: "center 62%",
    logo: "/images/logos/newgrid.png",
    logoFit: "contain",
    imagePaths: ["/images/Women_of_GTL.jpg"],
  },
  {
    role: "ServiceNow Practicum",
    company: "Northeastern University",
    kind: "campus",
    location: "Boston, MA",
    period: "Spring 2026",
    highlights: [
      "Designed approval workflows with branching, looping, and error handling",
      "Built custom UI for overtime logging, monthly views, and approval tracking",
      "Automated payroll and HR email notifications",
    ],
    tags: ["ServiceNow", "Flow Designer", "UI Builder", "Automated Test Framework"],
    imagePaths: ["/images/servicenow_team.jpg", "/images/servicenow_full_group.jpeg"],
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
];


// From Nicky's résumé (education details unchanged between the September and December 2026 versions).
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
  classProject: {
    name: "Connect-4 AI agent",
    course: "Artificial Intelligence",
    url: "https://github.com/ZainabImadulla/Connect-4-Agent",
  },
  capstone: {
    name: "ServiceNow Practicum",
    period: "Spring 2026",
    summary:
      "An end-to-end overtime management system on ServiceNow, with Flow Designer approval workflows, custom UI Builder interfaces, and automated payroll and HR notifications.",
  },
  residentAssistant: {
    title: "Resident Assistant",
    org: "Residential Life",
    period: "September 2024 – Present",
    highlights: [
      "Organized and hosted 20+ student events, including a 48‑hour student hackathon",
      "Oversaw 75+ residents",
      "Created 15+ bulletin boards promoting campus resources",
    ],
  },
};

export const skills = {
  languages: ["Python", "Java", "Racket", "TypeScript", "JavaScript", "Go", "Rust", "SQL"],
  tools: ["Git", "React", "Angular", "Node.js", "Vue.js", "TailwindCSS", "PostgreSQL", "JUnit", "Jest", "NumPy", "Scikit-learn"],
};

export type Place = {
  name: string;
  region: "Americas" | "Europe" | "Middle East & Africa" | "Oceania";
  /** Where the pin goes: [latitude, longitude], usually the main city. */
  location: [number, number];
  /** Photo in public/images. Places without one are left off the globe until they get one. */
  photo?: string;
  /** Set for landscape photos; the globe's pop-up is portrait by default. */
  wide?: boolean;
};

// Every place I've been. Only places with a photo go on the globe (see `places` below); the rest
// are waiting for photos. To add one, put the photo in public/images and set `photo`: it then
// shows up on the globe by itself.
export const allPlaces: Place[] = [
  { name: "Canada", region: "Americas", location: [45.5, -73.57], photo: "/images/travel_montreal.jpg" },
  { name: "New York City", region: "Americas", location: [40.71, -74.01] },
  { name: "Los Angeles", region: "Americas", location: [34.05, -118.24] },
  { name: "Utah", region: "Americas", location: [37.47, -112.55], photo: "/images/travel_utah.jpg", wide: true }, // between Zion and Bryce Canyon
  { name: "Mexico", region: "Americas", location: [20.63, -87.08], photo: "/images/travel_mexico.jpg" }, // Playa del Carmen
  { name: "Puerto Rico", region: "Americas", location: [18.47, -66.11] },
  { name: "Costa Rica", region: "Americas", location: [9.93, -84.08], photo: "/images/travel_costa_rica.jpg" },
  { name: "Brazil", region: "Americas", location: [-22.91, -43.17], photo: "/images/travel_brazil.jpg" },
  { name: "Ireland", region: "Europe", location: [53.3, -8.6], photo: "/images/travel_dublin.jpg" }, // mid-Ireland, not Dublin: keeps the pin clear of London's
  { name: "England", region: "Europe", location: [51.51, -0.13], photo: "/images/london_me.jpg" },
  { name: "Spain", region: "Europe", location: [41.39, 2.17], photo: "/images/travel_barcelona.jpg" },
  { name: "Italy", region: "Europe", location: [41.9, 12.5], photo: "/images/travel_italy.jpg" },
  { name: "Austria", region: "Europe", location: [48.21, 16.37] },
  { name: "Czech Republic", region: "Europe", location: [50.08, 14.44] },
  { name: "Albania", region: "Europe", location: [41.33, 19.82], photo: "/images/travel_albania.jpg" },
  { name: "Greece", region: "Europe", location: [37.98, 23.73] },
  { name: "Istanbul", region: "Middle East & Africa", location: [41.01, 28.98], photo: "/images/travel_istanbul.jpg" },
  { name: "Iran", region: "Middle East & Africa", location: [32.65, 51.67], photo: "/images/travel_iran.jpg" }, // Isfahan
  { name: "Morocco", region: "Middle East & Africa", location: [31.63, -7.99], photo: "/images/travel_morocco.jpg" },
  { name: "Australia", region: "Oceania", location: [-33.87, 151.21] },
];

/** The places on the globe: the ones with a photo. */
export const places = allPlaces.filter((p) => p.photo);

/**
 * Waiting for photos, so not on the globe yet: New York City, Los Angeles, Puerto Rico, Austria,
 * Czech Republic, Greece and Australia.
 */
export const placesWithoutPhotos = allPlaces.filter((p) => !p.photo);
