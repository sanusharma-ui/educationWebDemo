export const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Courses", href: "/courses" },
  { label: "Faculty", href: "/faculty" },
  { label: "Admissions", href: "/admissions" },
  { label: "Results", href: "/results" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const courses = [
  {
    slug: "jee",
    title: "JEE",
    badge: "Engineering",
    gradient: "from-cyan-400 via-blue-500 to-violet-600",
    summary:
      "Concept-first preparation for JEE Main and Advanced with testing, analytics, and doubt support.",
    duration: "18 months",
    fees: "Rs. 74,999",
    seats: "80 demo seats",
    syllabus: ["Physics mechanics and waves", "Organic and inorganic chemistry", "Calculus and algebra", "Full-length CBT mocks"],
    outcomes: ["Weekly rank predictor", "Advanced problem labs", "Parent performance dashboard"],
  },
  {
    slug: "neet",
    title: "NEET",
    badge: "Medical",
    gradient: "from-emerald-400 via-teal-500 to-cyan-600",
    summary:
      "NCERT-mapped medical entrance coaching with biology mastery, speed drills, and revision loops.",
    duration: "16 months",
    fees: "Rs. 69,999",
    seats: "90 demo seats",
    syllabus: ["Human physiology", "Genetics and ecology", "Physical and organic chemistry", "Physics formula sprint"],
    outcomes: ["Daily NCERT recall", "OMR mock analysis", "Micro-batch mentoring"],
  },
  {
    slug: "boards",
    title: "Boards",
    badge: "Class 9-12",
    gradient: "from-amber-300 via-orange-500 to-rose-500",
    summary:
      "CBSE and state-board support focused on exam writing, chapter clarity, and reliable marks improvement.",
    duration: "12 months",
    fees: "Rs. 34,999",
    seats: "120 demo seats",
    syllabus: ["Math and science core chapters", "English writing formats", "Sample paper practice", "Practical viva prep"],
    outcomes: ["Answer-writing clinic", "Chapter rescue classes", "Monthly report cards"],
  },
  {
    slug: "programming",
    title: "Programming",
    badge: "Future Skills",
    gradient: "from-lime-300 via-green-500 to-slate-800",
    summary:
      "Hands-on coding track covering Python, web development, AI basics, and project portfolio building.",
    duration: "6 months",
    fees: "Rs. 29,999",
    seats: "40 demo seats",
    syllabus: ["Python foundations", "HTML, CSS, and Next.js", "Databases and APIs", "AI project studio"],
    outcomes: ["GitHub portfolio", "Demo day projects", "Interview-style challenges"],
  },
];

export const teachers = [
  { name: "Dr. Aanya Mehta", role: "NEET Biology Lead", exp: "12 yrs", stat: "8 AIR top-500 mentors", focus: "Memory maps and NCERT precision" },
  { name: "Raghav Sinha", role: "JEE Physics Mentor", exp: "10 yrs", stat: "14K+ doubts solved", focus: "Visualization, mechanics, and test strategy" },
  { name: "Nisha Kapoor", role: "Boards Academic Head", exp: "9 yrs", stat: "96% average board result", focus: "Answer presentation and chapter recovery" },
  { name: "Arjun Rao", role: "Programming Coach", exp: "7 yrs", stat: "180+ student projects", focus: "Python, web apps, and AI prototypes" },
];

export const testimonials = [
  { name: "Priya Sharma", text: "The weekly analytics made my weak chapters obvious. My NEET mock score jumped by 118 marks.", score: "NEET 672" },
  { name: "Kabir Malhotra", text: "Apex turned JEE prep from panic into a system. The problem labs were intense but addictive.", score: "JEE 99.4%ile" },
  { name: "Anika Verma", text: "Boards classes were crisp and practical. I finally learned how to write answers that score.", score: "Class 12 95%" },
];

export const toppers = [
  { name: "Ishaan Gupta", result: "JEE Advanced AIR 812", course: "JEE", year: "2026" },
  { name: "Meera Joshi", result: "NEET 696/720", course: "NEET", year: "2026" },
  { name: "Tanmay Arora", result: "CBSE 97.8%", course: "Boards", year: "2026" },
  { name: "Sara Khan", result: "Built AI Study Planner", course: "Programming", year: "2026" },
];

export const articles = [
  { slug: "jee-revision-system", title: "A 30-day JEE revision system that keeps stress measurable", tag: "Strategy", time: "5 min read" },
  { slug: "neet-ncert-active-recall", title: "How NEET aspirants can convert NCERT lines into active recall cards", tag: "NEET", time: "4 min read" },
  { slug: "boards-answer-writing", title: "Board exam answer-writing habits that silently add marks", tag: "Boards", time: "3 min read" },
  { slug: "students-ai-projects", title: "Why every student should ship one AI-assisted project in 2026", tag: "Programming", time: "6 min read" },
];
