// EDIT THIS FILE to update your site. See HOW-TO.md.
// Every block is { ... }, and blocks are separated by commas.

const PHOTO_CARDS = [
  { photo: "images/about-1.jpg", date: "Add date", place: "Add place", caption: "" },
  { photo: "images/about-2.jpg", date: "Add date", place: "Add place", caption: "" },
  { photo: "images/about-3.jpg", date: "Add date", place: "Add place", caption: "" },
  { photo: "images/about-4.jpg", date: "Add date", place: "Add place", caption: "" },
];

// Newest first
const TIMELINE = [
  { title: "UC Santa Cruz (Baskin Engineering)", role: "Undergraduate Student Researcher", dates: "2026 – Present",
    points: [
      "Annotated 200 generative AI prompts on non-consensual intimate imagery (NCII) and deepfake risks to support PhD research on AI safety and moderation policy",
      "Built a Python/SSLyze scanner to study which TLS cipher suites popular websites offer, and analyzed the results with pandas",
    ] },
  { title: "UC Santa Cruz (Baskin Engineering)", role: "Undergraduate Group Tutor", dates: "Sep 2026 – Dec 2026",
    points: ["Tutored 30 students in CSE 20 (Beginning Programming in Python) over 20 two-hour sessions, covering loops, functions, conditionals and debugging"] },
  { title: "UC Santa Cruz (Baskin Engineering)", role: "Reader", dates: "Sep 2026 – Dec 2026",
    points: ["Graded assigned questions on all 157 CSE 20 midterms and the final, using a consistent rubric for fair scoring"] },
  { title: "University of California, Santa Cruz", role: "B.S. Computer Science", dates: "2025 – 2029 (expected)",
    points: ["Coursework: machine learning, programming abstractions (Python), computer systems and assembly, linear algebra, discrete math"] },
];

// Badminton gear (shown in this order)
const STRINGS_BROKEN = 10;

const GEAR = [
  { name: "Yonex Astrox 100ZZ", detail: "Racket · Kurenai · 2021", photo: "images/racket.jpg" },
  { name: "Yonex Power Cushion Eclipsion Z3 Wide", detail: "Shoes · White/Black · 2023", photo: "images/shoes-eclipsion.jpg" },
  { name: "Yonex Power Cushion Cascade Drive", detail: "Shoes · Unisex, Bright Red · 2022", photo: "images/shoes-cascade.jpg" },
  { name: "Yonex BG66F", detail: "String", photo: "images/string-bg66f.jpg" },
  { name: "Yonex BG66Ultimax", detail: "String", photo: "images/string-bg66um.jpg" },
  { name: "Yonex BG80", detail: "String", photo: "images/string-bg80.jpg" },
  { name: "Yonex Exbolt65", detail: "String", photo: "images/string-exbolt65.jpg" },
];

const PROJECTS = [
  { name: "TeachBack",
    description: "Teach an AI classmate, and it asks follow-ups, grades your explanation and maps the concepts you covered. Built for ForgeHacks 2026.",
    tags: ["Python", "Streamlit", "Groq API", "LLMs"],
    code: "https://github.com/alexus-Huang/teachback", live: "https://teachbackai.streamlit.app" },
  { name: "Slug Bites",
    description: "Helps UCSC students post and find free food on campus, with time windows and servings left.",
    tags: ["Python", "Flask", "PostgreSQL"],
    code: "https://github.com/alexus-Huang/slugbites", live: "https://slugbites.onrender.com/" },
  { name: "SlugStudy",
    description: "A crowdsourced map of UCSC study spots with reviews, photo submissions and a moderation queue.",
    tags: ["Python", "Flask", "SQLite", "JavaScript"],
    code: "https://github.com/alexus-Huang/SlugStudySpots", live: "https://slugstudy.pythonanywhere.com" },
  { name: "Predictive CPU Load Monitor",
    description: "A live dashboard that forecasts CPU load 10 seconds ahead, with 24% less error than assuming the load stays the same.",
    tags: ["Python", "scikit-learn", "Flask", "Chart.js"],
    code: "https://github.com/alexus-Huang/predictive-cpu-load-monitor", live: "" },
  { name: "Gym Workout Analyzer",
    description: "Cleans a messy workout log and charts strength progress across major lifts.",
    tags: ["Python", "Pandas", "Matplotlib", "Seaborn"],
    code: "https://github.com/alexus-Huang/gym-workout-analyzer", live: "" },
];