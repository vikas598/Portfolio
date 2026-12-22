/**
 * All copy and links for the site. Edit this file to update the page.
 * Anything marked TODO(vikas) is unconfirmed and is never rendered.
 */

export type Link = { label: string; href: string };

export type Project = {
  slug: string;
  name: string;
  type: string;
  oneLine: string;
  details: { heading: string; text: string }[];
  stack: string[];
  live?: string;
  code: string;
};

export type GraphStep = { id: string; label: string; note: string };

export const site = {
  name: "Vikas Chaturvedi",
  title: "Vikas Chaturvedi | GenAI Engineer",
  description:
    "GenAI engineer in New Delhi building AI agents, backends and interfaces with LangGraph, FastAPI and React. Open to full-time roles and internships.",
  role: "GenAI Engineer",
  location: "New Delhi, India",
  email: "chaturvedivikas38@gmail.com",
  github: "https://github.com/vikas598",
  linkedin: "https://www.linkedin.com/in/vikas-chaturvedi-601803312/",
  /** Shown only when this file exists in /public at build time. Phone number removed from this copy. */
  resumeFile: "/Vikas_Chaturvedi_Resume.pdf",
  photo: {
    src: "/images/vikas-chaturvedi.jpg",
    width: 1200,
    height: 1500,
    alt: "Vikas Chaturvedi smiling, arms folded on a table, in a black shirt with trees behind",
  },
} as const;
// TODO(vikas): domain name, if any. Until then the Vercel URL is used automatically.

export const nav: Link[] = [
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const hero = {
  statement:
    "I build AI agents, the backends that run them and the interfaces people use.",
  availability:
    "Open to full-time roles and internships. Remote, on-site or relocation.",
  primary: "Email me",
  secondary: "See projects",
};

/** The hero diagram: the visitor is the human in the loop and decides on the candidate. */
export const graph = {
  title: "You're the human in the loop",
  request: "Hire Vikas Chaturvedi",
  note: "Just for the page: your choice isn't sent or saved.",
  steps: [
    { id: "request", label: "Request", note: "Hire me" },
    { id: "projects", label: "Projects", note: "3 with live demos" },
    { id: "skills", label: "Skills", note: "GenAI, backend, frontend" },
    { id: "approval", label: "Your call", note: "Waiting for you" },
    { id: "answer", label: "Outcome", note: "Depends on you" },
  ] satisfies GraphStep[],
  waiting: "Paused. This one needs your decision.",
  approved: {
    label: "Approved",
    next: "Let's talk",
    heading: "Good call. Here's what you get.",
    points: [
      "One person for the agent, the backend behind it and the interface people use.",
      "Guardrails and human approval, already built into my LangChain Docs RAG and AutoInsight projects.",
      "People skills: I led placement work for 700+ students and spoke directly with HR teams at 80+ companies.",
      "Flexibility: remote, on-site or relocation.",
    ],
  },
  rejected: {
    label: "Rejected",
    next: "You can still change it",
    heading: "Fair. Here's what you'd be missing.",
    points: [
      "A builder with three AI apps you can open and try today.",
      "A teammate who uses AI heavily and makes sure they understand everything it does.",
      "Someone from the four-person team that took 1st rank in the Smart India Hackathon 2026 internal round.",
      "Someone who wants a new problem to solve every day.",
    ],
  },
};

export const featured = {
  name: "AutoInsight",
  type: "Solo project",
  oneLine: "A multi-agent AI data analyst for PostgreSQL databases.",
  details: [
    {
      heading: "Problem",
      text: "Business users have questions about their data but can't write SQL, and letting an AI change a live database is risky.",
    },
    {
      heading: "What it does",
      text: "Answers plain-English questions with SQL, tables and charts. Runs forecasts, customer segmentation and anomaly checks, and exports PDF reports.",
    },
    {
      heading: "Hard part",
      text: "Safe writes. Every proposed change is validated, scored for risk and previewed. Risky changes wait for an admin's approval, and decisions go to an audit log.",
    },
    {
      heading: "Architecture",
      text: "3 LangGraph agents (Supervisor/Router, SQL, ML Analytics) supported by deterministic tools for schema, safety and charts.",
    },
  ],
  facts: [
    { value: "3", label: "LangGraph agents" },
    { value: "4", label: "built-in demo databases" },
    { value: "Any", label: "PostgreSQL database, added by URI" },
  ],
  stack: [
    "Python", "FastAPI", "LangGraph", "PostgreSQL", "SQLAlchemy", "sqlglot",
    "scikit-learn", "statsmodels", "React", "TypeScript", "Vite",
    "Tailwind CSS", "Three.js", "Recharts",
  ],
  hosting: "Deployed on Vercel and Render",
  live: "https://auto-insight-peach.vercel.app/",
  code: "https://github.com/vikas598/AutoInsight",
};
// TODO(vikas): AutoInsight accuracy. Rerun `python eval/run_eval.py --runs 3` before publishing any figure.

export const projects: Project[] = [
  {
    slug: "langchain-docs-rag",
    name: "LangChain Docs RAG",
    type: "Solo project",
    oneLine:
      "A tool-calling RAG agent that answers LangChain questions from the official docs.",
    details: [
      {
        heading: "What it does",
        text: "The agent decides when to search, retrieves relevant passages and writes an answer grounded in them.",
      },
      {
        heading: "Hard part",
        text: "Guardrails on both sides. A separate model checks each question for prompt injection and misuse, then checks each answer for leaked secrets and unsafe content.",
      },
      {
        heading: "Also solved",
        text: "An agent recursion loop caused by ambiguous system-prompt instructions, and repetitive retrieval results, improved by tuning chunk size and overlap.",
      },
    ],
    stack: ["Python", "LangChain", "LangGraph", "FAISS", "Jina Embeddings v2", "Groq (Llama 3.3)", "Streamlit"],
    live: "https://langchainrag-qvkg64tdnzdpdj4jubuckv.streamlit.app/",
    code: "https://github.com/vikas598/langchain_rag",
  },
  {
    slug: "resume-evaluator",
    name: "Resume Evaluator",
    type: "Solo project",
    oneLine: "A full-stack app that scores a resume against a job description.",
    details: [
      {
        heading: "What it does",
        text: "Upload a job description and a resume as PDF or DOCX, get a score out of 100 with reasons, then ask follow-up questions in chat.",
      },
      {
        heading: "Hard part",
        text: "Strict scoring. The prompt gives credit only for skills the resume shows in use, and treats uploaded text as data so it can't steer its own score.",
      },
    ],
    stack: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "JWT auth", "LangChain agent", "Groq (Llama 3.3)", "React", "Vite", "Tailwind CSS"],
    live: "https://resume-evaluator-two.vercel.app/",
    code: "https://github.com/vikas598/Resume_evaluator",
  },
  {
    slug: "medikiosk",
    name: "MediKiosk",
    type: "Team project, 4 people, Smart India Hackathon 2026",
    oneLine:
      "An AI intake kiosk that takes a patient's history before they see the doctor.",
    details: [
      {
        heading: "What it does",
        text: "Interviews the patient, flags urgent symptoms and gives the doctor a structured summary to edit and approve.",
      },
      {
        heading: "My part",
        text: "Backend setup, database schema, the Supabase connection, the kiosk and doctor endpoints, and the doctor interface.",
      },
      {
        heading: "Result",
        text: "A hackathon prototype that took 1st rank in the Smart India Hackathon 2026 internal round.",
      },
    ],
    stack: ["FastAPI", "Supabase", "LangChain", "Groq (Llama 3.3)", "Deepgram speech-to-text", "React", "TypeScript", "Vite"],
    code: "https://github.com/vikas598/medikiosk",
  },
];

export const about = {
  lead: "AI makes things easier. I like building the systems that make that happen.",
  body: [
    "I got into AI because of how much easier it can make everyday work. What keeps me here is the building: working out how the pieces fit, and why they break.",
    "I use AI heavily, and I make sure I understand everything it does for me. I start by asking the right questions, then decide, build and test.",
    "I'm looking for a team where I can grow quickly and solve a new problem every day.",
  ],
  strengths: ["Problem solving", "Decision making", "Creativity", "Asking the right questions"],
};

export const skills: { group: string; items: string[] }[] = [
  {
    group: "GenAI",
    items: ["LangGraph", "LangChain", "RAG", "Multi-agent systems", "Tool calling", "Guardrails", "Human-in-the-loop", "LLM evals", "Vector search", "FAISS", "Groq"],
  },
  {
    group: "Backend",
    items: ["Python", "FastAPI", "REST APIs", "SQL", "PostgreSQL", "SQLAlchemy", "Database design", "Pydantic", "JWT auth", "Supabase"],
  },
  {
    group: "Frontend",
    // TODO(vikas): add "Next.js" and "SCSS" here once this site is deployed.
    items: ["HTML", "CSS", "React", "TypeScript", "JavaScript", "Vite", "Tailwind CSS"],
  },
  {
    group: "Data and ML",
    items: ["Pandas", "NumPy", "scikit-learn", "statsmodels", "Forecasting", "Clustering", "Anomaly detection"],
  },
  {
    group: "Tools",
    items: ["Git", "GitHub", "Postman", "Claude Code", "Streamlit", "Vercel", "Render"],
  },
  {
    group: "Fundamentals",
    items: ["OOP", "DBMS", "Operating systems", "Data structures and algorithms"],
  },
];

export const experience = {
  placement: {
    title: "BCA Placement Cell",
    org: "Maharaja Surajmal Institute",
    dates: "Oct 2024 to Sep 2026",
    steps: [
      { role: "Member", when: "From Oct 2024" },
      { role: "SPC Head", when: "Student Placement Coordinator" },
      { role: "President", when: "May 2026 to Sep 2026" },
    ],
    // TODO(vikas): month you became SPC Head (optional).
    points: [
      "Led placement work for the whole BCA branch, covering more than 700 students.",
      "Coordinated with 80+ companies and spoke directly with their HR teams.",
      "Managed and ran 40+ campus placement drives.",
      "Acted as the link between students, companies and the college.",
    ],
  },
  sih: {
    title: "1st rank, internal round",
    org: "Smart India Hackathon 2026",
    text: "Won with MediKiosk, a team of four.",
  },
  // TODO(vikas): "Article writer, Institute for Competitiveness". Confirm the title and supply article links.
  education: {
    title: "Bachelor of Computer Applications (BCA)",
    org: "Maharaja Surajmal Institute, GGSIPU, New Delhi",
    dates: "Aug 2024 to present",
    result: "GPA 9.52/10",
  },
  // TODO(vikas): graduation year and earliest start date (left out for now).
  certifications: [
    "Gen AI for Everyone · Analytics Vidhya",
    "Data Analyst Job Simulation · Deloitte Australia, on Forage",
  ],
};

export const contact = {
  heading: "Have a problem worth solving?",
  text: "I'm open to full-time roles, internships and interesting work, anywhere.",
};
