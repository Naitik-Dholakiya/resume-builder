export const ACCENT_PRESETS = [
  { name: "Cobalt", value: "#2150e8" },
  { name: "Teal", value: "#0f766e" },
  { name: "Burgundy", value: "#9f1d3d" },
  { name: "Graphite", value: "#1f2937" },
  { name: "Indigo", value: "#4338ca" },
  { name: "Copper", value: "#b45309" }
];

export const TEMPLATES = [
  { key: "modern", name: "Modern", blurb: "Bold header, accent timeline, skill chips" },
  { key: "executive", name: "Executive", blurb: "Classic serif, centred, boardroom-ready" },
  { key: "minimal", name: "Minimal", blurb: "Compact two-column grid, maximum content" }
];

export const defaultSettings = {
  template: "modern",
  accent: "#2150e8",
  showSkillLevel: false,
  density: "comfortable"
};

export const defaultResumeData = {
  personalInfo: {
    fullName: "",
    jobTitle: "",
    email: "",
    phone: "",
    location: "",
    linkedin: "",
    website: ""
  },
  summary: "",
  experience: [],
  education: [],
  skills: [],
  settings: defaultSettings
};

/** Merge anything saved by an older version of the app with the current shape. */
export const hydrateResume = (saved = {}) => ({
  ...defaultResumeData,
  ...saved,
  personalInfo: { ...defaultResumeData.personalInfo, ...(saved.personalInfo || {}) },
  settings: { ...defaultSettings, ...(saved.settings || {}) },
  experience: Array.isArray(saved.experience) ? saved.experience : [],
  education: Array.isArray(saved.education) ? saved.education : [],
  skills: Array.isArray(saved.skills) ? saved.skills : []
});

export const sampleResume = {
  personalInfo: {
    fullName: "Naitik Dholakiya",
    jobTitle: "Senior Full-Stack Engineer",
    email: "naitik.dholakiya@email.com",
    phone: "+91 98765 43210",
    location: "Bengaluru, India",
    linkedin: "linkedin.com/in/naitikdholakiya",
    website: "naitikdholakiya.dev"
  },
  summary:
    "Full-stack engineer with 7+ years building high-traffic web platforms in React, Node.js and Laravel. Led the rebuild of a checkout flow that lifted conversion by 18%, and mentor a team of five engineers. Passionate about performance, accessibility and shipping work that moves business metrics.",
  experience: [
    {
      jobTitle: "Senior Software Engineer",
      company: "Northwind Commerce",
      location: "Bengaluru",
      startDate: "Mar 2022",
      endDate: "Present",
      description:
        "Led a 5-person squad that rebuilt the checkout flow in React, increasing conversion by 18%\nCut API p95 latency from 820ms to 240ms by introducing Redis caching and query tuning\nDesigned a feature-flag platform used by 12 teams to ship 40% more releases per quarter\nMentored 4 junior engineers; 3 were promoted within 18 months"
    },
    {
      jobTitle: "Software Engineer",
      company: "Brightpath Labs",
      location: "Pune",
      startDate: "Jul 2019",
      endDate: "Feb 2022",
      description:
        "Built a Laravel + MySQL analytics dashboard serving 25,000 monthly active users\nAutomated deployments with GitHub Actions, reducing release time from 2 hours to 15 minutes\nIntroduced component testing, raising coverage from 31% to 82%"
    }
  ],
  education: [
    {
      degree: "B.E. in Computer Engineering",
      school: "Gujarat Technological University",
      location: "Ahmedabad",
      startDate: "2015",
      endDate: "2019",
      details: "First Class with Distinction · Winner, Inter-college Hackathon 2018"
    }
  ],
  skills: [
    { name: "React", level: "Expert" },
    { name: "Node.js", level: "Expert" },
    { name: "TypeScript", level: "Intermediate" },
    { name: "Laravel", level: "Expert" },
    { name: "MySQL", level: "Intermediate" },
    { name: "REST APIs", level: "Expert" },
    { name: "Git", level: "Expert" },
    { name: "Redis", level: "Intermediate" }
  ],
  settings: defaultSettings
};
