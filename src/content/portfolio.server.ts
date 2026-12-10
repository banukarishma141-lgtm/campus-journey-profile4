// All portfolio copy lives here so the page layout never needs editing to change the words.
// Server-only on purpose: the site is password-locked, so none of this may reach the browser
// bundle. It is sent only by the gated server function in src/lib/gate.functions.ts.
import portrait from "@/assets/karishma-portrait.jpg.asset.json";
import resumeFile from "@/assets/karishma-resume.pdf.asset.json";

export const portraitUrl = portrait.url;

// The resume file and the name it is saved under on the visitor's device.
export const resume = { url: resumeFile.url, filename: "Shaik-Karishma-Bhanu-Resume.pdf" };

export const profile = {
  name: "Shaik Karishma Bhanu",
  role: "CSD student",
  year: "1st year",
  university: "NRI University",
  email: "karishmabanu0813@gmail.com",
  phone: { display: "+91 93462 99381", dial: "+919346299381" },
  // A link without a url is shown as plain text.
  links: [
    {
      kind: "github",
      label: "GitHub",
      value: "banukarishma141-lgtm",
      url: "https://github.com/banukarishma141-lgtm",
    },
    {
      kind: "linkedin",
      label: "LinkedIn",
      value: "Karishma Banu",
      // A people search, not a profile: she has no direct profile link yet.
      url: "https://www.linkedin.com/search/results/people/?keywords=Karishma%20Banu",
    },
  ] as { kind: "github" | "linkedin"; label: string; value: string; url: string | null }[],
  intro:
    "I'm a first-year Computer Science and Data Science student at NRI University. I'm just getting started, learning web development and Python one step at a time.",
  about: [
    "I'm at the very beginning of my journey in tech. Right now I'm building my basics: making simple web pages and writing my first Python programs.",
    "I don't know everything yet, and that's the fun part. I enjoy learning new things, practising every day and slowly turning what I learn into things that work.",
  ],
} as const;

export const facts = [
  { label: "Year", value: "1st" },
  { label: "Branch", value: "CSD" },
  { label: "University", value: "NRI" },
] as const;

export const education = [
  {
    period: "2026 — 2030",
    title: "B.Tech, Computer Science and Data Science (CSD)",
    place: "NRI University",
    note: "Currently in my 1st year, building a strong base in programming.",
  },
] as const;

export const skills = [
  { group: "Web", items: ["Web development", "HTML", "CSS", "JavaScript"] },
  { group: "Programming", items: ["Python"] },
] as const;

export const goals = [
  "Get comfortable with Python by solving small problems every week",
  "Build and publish my first complete website",
  "Learn the basics of working with data",
  "Keep improving my marks and my confidence in coding",
] as const;
