
/* ==========================================
   RAWLO DUDHISTY — PORTFOLIO DATA
   File: src/components/data.js
========================================== */


/* ==========================================
   1. PERSONAL INFORMATION
========================================== */

export const PERSONAL = {
  name: "Rawlo Dudhisty",
  shortName: "Rawlo",
  role: "AI Full-Stack Developer",

  college: "NIST University",
  batch: "B.Tech CSE · 2022–2026",
  location: "Srikakulam, Andhra Pradesh, India",

  email: "rawlo.dudhisty@gmail.com",
  phone: "+91 8249744361",

  resumeUrl: "/resume.pdf",

  githubUrl: "https://github.com/Rawlo-Dudhisty",
  linkedinUrl: "https://linkedin.com/in/rawlo-dudhisty-933994355",
  twitterUrl: "",

  bio1:
    "I'm Rawlo, an AI Full-Stack Developer focused on building intelligent applications using Python, FastAPI, React, Next.js, and modern LLM technologies.",

  bio2:
    "I enjoy engineering practical AI-powered products, developing reliable backend systems, and creating intuitive user experiences. I'm continuously learning and improving through hands-on development.",
};


/* ==========================================
   2. TECHNOLOGY STACK
========================================== */


export const TECH = [
  // AI / Machine Learning
  { name: "LangGraph", cat: "AI/ML", icon: "🔗" },
  { name: "LangChain", cat: "AI/ML", icon: "🦜" },
  { name: "Google Gemini API", cat: "AI/ML", icon: "✨" },
  { name: "Groq / Llama 3.3", cat: "AI/ML", icon: "⚡" },
  { name: "RAG & Embeddings", cat: "AI/ML", icon: "🧠" },
  { name: "Prompt Engineering", cat: "AI/ML", icon: "💬" },
  { name: "NLP & Transformers", cat: "AI/ML", icon: "🤖" },

  // Languages
  { name: "Python", cat: "Languages", icon: "🐍" },
  { name: "JavaScript", cat: "Languages", icon: "🟨" },
  { name: "TypeScript", cat: "Languages", icon: "🔷" },
  { name: "SQL", cat: "Languages", icon: "🗄️" },

  // Frontend
  { name: "React.js", cat: "Frontend", icon: "⚛️" },
  { name: "Next.js", cat: "Frontend", icon: "▲" },
  { name: "Tailwind CSS", cat: "Frontend", icon: "🎨" },
  { name: "Material UI", cat: "Frontend", icon: "🧩" },

  // Backend
  { name: "FastAPI", cat: "Backend", icon: "🚀" },
  { name: "Node.js", cat: "Backend", icon: "🟢" },
  { name: "Express.js", cat: "Backend", icon: "🔧" },
  { name: "REST APIs", cat: "Backend", icon: "🔌" },
  { name: "SQLAlchemy", cat: "Backend", icon: "⚙️" },
  { name: "JWT & OAuth", cat: "Backend", icon: "🔐" },

  // Database
  { name: "PostgreSQL", cat: "Database", icon: "🐘" },
  { name: "MongoDB", cat: "Database", icon: "🍃" },
  { name: "Redis", cat: "Database", icon: "🔴" },
  { name: "pgvector", cat: "Database", icon: "📊" },

  // Cloud & Tools
  { name: "Docker", cat: "Cloud & Tools", icon: "🐳" },
  { name: "AWS EC2", cat: "Cloud & Tools", icon: "☁️" },
  { name: "Git", cat: "Cloud & Tools", icon: "🔀" },
  { name: "GitHub", cat: "Cloud & Tools", icon: "🐙" },
  { name: "Vercel", cat: "Cloud & Tools", icon: "▲" },
];



/* ==========================================
   3. PROJECTS
========================================== */


export const PROJECTS = [
  {
    id: 1,
    num: "01",
    title: "AI Healthcare CRM",
    tag: "HCP Interaction Management System",
    emoji: "🏥",
    year: "2026",
    category: "AI",

    desc:
      "An AI-powered healthcare CRM that simplifies healthcare professional interaction management. Uses multi-agent workflows and natural language processing to capture interactions, automate form filling, search HCP records, and generate structured summaries.",

    stack: [
      "Python",
      "FastAPI",
      "LangGraph",
      "LangChain",
      "Groq",
      "Llama 3.3 70B",
      "PostgreSQL",
      "SQLAlchemy",
      "React",
      "TypeScript",
      "Material UI",
    ],

    color: "#00A994",
    status: "Featured",

    features: [
      "Natural-language interaction logging",
      "AI-powered interaction form filling",
      "Healthcare professional search",
      "Automated interaction summaries",
      "PostgreSQL data management",
      "React and TypeScript dashboard",
    ],

    liveUrl: "",
    githubUrl: "https://github.com/Rawlo-Dudhisty/ai-crm-hcp",
  },

  {
    id: 2,
    num: "02",
    title: "AI Job Tracking & Mock Interview",
    tag: "AI-Powered Career SaaS Platform",
    emoji: "🚀",
    year: "2026",
    category: "AI",

    desc:
      "An AI-powered career platform that helps job seekers manage applications and prepare for interviews. Includes resume analysis, ATS scoring, cover letter generation, job matching, speech-enabled mock interviews, and a Kanban-based job tracking system.",

    stack: [
      "Next.js",
      "TypeScript",
      "FastAPI",
      "Python",
      "PostgreSQL",
      "Gemini API",
      "LangGraph",
      "Google OAuth",
      "Razorpay",
    ],

    color: "#7256D9",
    status: "Featured",

    features: [
      "AI resume analysis and ATS scoring",
      "AI cover letter generation",
      "Job matching and recommendations",
      "Speech-enabled mock interviews",
      "Kanban job application tracking",
      "Analytics dashboard",
      "Google OAuth authentication",
      "Razorpay subscription billing",
    ],

    liveUrl: "",
    githubUrl: "https://github.com/Rawlo-Dudhisty/ai-interview",
  },

  {
    id: 3,
    num: "03",
    title: "Text Emotion Detection",
    tag: "AI / NLP Application",
    emoji: "🎭",
    year: "2024",
    category: "AI",

    desc:
      "An emotion detection project focused on analyzing text and identifying emotional patterns using natural language processing and machine learning. Designed to classify emotional signals from user-provided text.",

    stack: [
      "Python",
      "NLP",
      "DistilBERT",
      "Machine Learning",
      "Transformers",
    ],

    color: "#D9778A",
    status: "Project",

    features: [
      "Text emotion classification",
      "Transformer-based NLP",
      "Emotion prediction",
      "Text analysis",
    ],

    liveUrl: "",
    githubUrl: "https://github.com/Rawlo-Dudhisty/Emotion-Detection",
  },
];



/* ==========================================
   4. SKILLS DATA
   Retained for compatibility with older components.
========================================== */

export const SKILLS_DATA = [
  {
    name: "React.js & Next.js",
    pct: 0,
    color: "#61DAFB",
  },
  {
    name: "Python & FastAPI",
    pct: 0,
    color: "#009688",
  },
  {
    name: "Node.js & Express",
    pct: 0,
    color: "#539E43",
  },
  {
    name: "PostgreSQL & MongoDB",
    pct: 0,
    color: "#4169E1",
  },
  {
    name: "LangChain & LangGraph",
    pct: 0,
    color: "#1C8C65",
  },
];


/* ==========================================
   5. NAVIGATION
========================================== */

export const NAV_ITEMS = [
  "Home",
  "Experience",
  "Projects",
  "Skills",
  "About",
  "Contact",
];


/* ==========================================
   6. HERO TYPEWRITER
========================================== */

export const TYPEWRITER_WORDS = [
  "AI-Powered Applications",
  "LLM-Based Workflows",
  "LangGraph Agents",
  "Python & FastAPI",
  "React & Next.js",
  "Full-Stack Products",
];
