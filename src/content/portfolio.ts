// All portfolio copy lives here so the page layout never needs editing to change the words.
export const profile = {
  name: "Karishma Banu",
  role: "Computer Data Science student",
  classOf: "Class of 2028",
  location: "Chennai, India",
  email: "karishma@example.com",
  intro:
    "I'm a third-year student who likes turning messy numbers into clear answers people can act on. Currently looking for a summer internship in data analysis.",
  about: [
    "I got hooked on data when I charted my own class's attendance and spotted a pattern nobody had noticed. Since then I've loved the whole journey: cleaning a dataset, asking it good questions and explaining what it says in plain words.",
    "Outside lectures I mentor first-year students in Python and statistics, help run our campus data club, and read far too much about how charts can mislead.",
  ],
} as const;

export const facts = [
  { label: "CGPA out of 10", value: "8.9" },
  { label: "Certifications", value: "6" },
  { label: "Hackathons", value: "5" },
] as const;

export const education = [
  {
    period: "2024 — 2028",
    title: "B.Sc, Computer Data Science",
    place: "Meridian College of Arts and Science, Chennai",
    note: "Coursework: statistics, machine learning, databases, data visualisation, Python programming.",
  },
  {
    period: "2022 — 2024",
    title: "Higher Secondary, Computer Science stream",
    place: "St. Anne's Higher Secondary School, Chennai",
    note: "Graduated with 94%. School topper in computer science.",
  },
] as const;

export const skills = [
  { group: "Languages", items: ["Python", "SQL", "R", "Java"] },
  { group: "Data", items: ["Pandas", "NumPy", "scikit-learn", "Statistics", "Machine learning"] },
  { group: "Tools", items: ["Power BI", "Tableau", "Excel", "Jupyter", "Git"] },
  { group: "Strengths", items: ["Problem solving", "Teamwork", "Clear writing", "Mentoring"] },
] as const;

export const achievements = [
  { year: "2026", text: "Finalist, Smart Campus Datathon — 140 teams" },
  { year: "2025", text: "Dean's List for academic excellence, two semesters" },
  { year: "2025", text: "Coordinator, campus Data Club — 8 workshops" },
  { year: "2024", text: "Google Data Analytics certificate" },
] as const;
