export const personalInfo = {
  name: "MADHAVAN K M",
  displayName: "MADHAVAN K M",
  monogram: "MKM.",
  eyebrow: "AI × SOFTWARE ENGINEERING",
  title: "Aspiring Software Engineer & AI/ML Developer",
  headline: "Aspiring Software Engineer & AI/ML Developer",
  tagline: "Building intelligent applications. Solving real-world problems.",
  location: "Chennai, Tamil Nadu, India",
  phone: "7358618233",
  email: "madhavankm2006@gmail.com",
  linkedin: "https://linkedin.com/in/madhavankm366",
  github: "https://github.com/madhavan-366",
  instagram: "https://www.instagram.com/_.__maddyyy_.__/",
  availability: "Available for Internships & Full-Time Roles",
  intro:
    "I'm a final-year AI & Data Science student passionate about building intelligent applications, developing practical software solutions, and turning complex ideas into real-world products.",
};

export const currentlyExploring = [
  {
    index: "01",
    topic: "AI Agents",
    detail: "Stateful multi-step reasoning, tool orchestration & RAG",
  },
  {
    index: "02",
    topic: "Full-Stack Development",
    detail: "React interfaces paired with FastAPI & Node.js services",
  },
  {
    index: "03",
    topic: "Machine Learning",
    detail: "Predictive modeling, computer vision & explainable AI",
  },
  {
    index: "04",
    topic: "Problem Solving",
    detail: "Data structures, algorithms & clean system architecture",
  },
];

export const education = [
  {
    id: 1,
    degree: "B.Tech – Artificial Intelligence and Data Science",
    institution: "Rajalakshmi Institute of Technology",
    location: "Chennai, India",
    period: "2023–2027",
    score: "8.4",
    scoreLabel: "CGPA",
    status: "Final Year · Currently Pursuing",
    coursework: [
      "Machine Learning & Deep Learning",
      "Data Structures & Algorithms",
      "Database Management Systems",
      "Statistics & Data Analytics",
      "Full-Stack Web Development",
    ],
  },
  {
    id: 2,
    degree: "Higher Secondary Certificate (HSC — Class XII)",
    institution: "Brotherhood Matric Hr Sec School",
    location: "Chennai, India",
    period: "2022–2023",
    score: "90.3%",
    scoreLabel: "Percentage",
    status: "Completed",
    coursework: ["Mathematics", "Physics", "Chemistry", "Computer Science"],
  },
];

export const skillCategories = [
  {
    id: "programming",
    index: "01",
    title: "Programming",
    subtitle: "Core languages for data pipelines, algorithms, and web logic",
    skills: ["Python", "JavaScript", "SQL"],
  },
  {
    id: "frontend",
    index: "02",
    title: "Frontend",
    subtitle: "Component-driven interfaces with responsive typography",
    skills: ["React", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    id: "backend",
    index: "03",
    title: "Backend",
    subtitle: "Scalable services, ML model serving, and API design",
    skills: ["Node.js", "Express.js", "Flask", "FastAPI", "REST APIs"],
  },
  {
    id: "aiml",
    index: "04",
    title: "AI & Machine Learning",
    subtitle: "Predictive modeling, neural networks, and agentic workflows",
    skills: [
      "Machine Learning",
      "Deep Learning",
      "NLP",
      "RAG",
      "PyTorch",
      "TensorFlow",
    ],
  },
  {
    id: "tools",
    index: "05",
    title: "Database & Tools",
    subtitle: "Data persistence, cloud platforms, and version control",
    skills: ["MySQL", "MongoDB", "Firebase", "Supabase", "Git", "GitHub"],
  },
];

export const projects = [
  {
    id: 1,
    index: "01",
    slug: "deepfake-detector",
    title: "Deepfake Detector – AI Media Integrity",
    category: "Computer Vision & Explainable AI",
    tagline:
      "AI-powered media authenticity detection platform with visual explainability",
    description:
      "An end-to-end media authenticity platform that detects manipulated facial imagery using Xception and MTCNN face extraction, paired with Grad-CAM and LIME explainability overlays so predictions are transparent and interpretable.",
    problem:
      "As synthetic media proliferates, non-technical users need accessible tools to verify image authenticity without relying on opaque black-box predictions.",
    solution:
      "Combined MTCNN face localization with an Xception CNN classifier, surfacing Grad-CAM heatmaps and LIME explanations across a React, Express, and Flask architecture.",
    highlights: [
      "Deepfake detection",
      "Xception architecture",
      "MTCNN face detection",
      "Grad-CAM and LIME explainability",
      "React, Express, Flask",
    ],
    tech: [
      "React",
      "Express.js",
      "Flask",
      "Xception",
      "MTCNN",
      "Grad-CAM",
      "LIME",
    ],
    architecture:
      "React Interface → Express API Gateway → Flask Inference Service (MTCNN + Xception) → Grad-CAM & LIME Explainability",
    liveDemo: "https://madhavan-366.github.io/deepfake-detector-app/",
    github: "https://github.com/madhavan-366",
    previewType: "deepfake",
  },
  {
    id: 2,
    index: "02",
    slug: "travel-planner-agent",
    title: "Travel Planner Agent",
    category: "Agentic AI & RAG Systems",
    tagline:
      "Multi-step agentic AI travel planning application backed by retrieval",
    description:
      "An agentic AI travel planning application built with LangGraph, Retrieval-Augmented Generation (RAG), ChromaDB, and Gemini. Orchestrates stateful itinerary reasoning across React, Express, and FastAPI services.",
    problem:
      "Coordinating destinations, schedules, budgets, and transport constraints across disconnected tools is fragmented and time-consuming.",
    solution:
      "Engineered a stateful LangGraph workflow backed by ChromaDB vector retrieval and Gemini reasoning, exposed through Express and FastAPI services to a React UI.",
    highlights: [
      "LangGraph",
      "RAG",
      "ChromaDB",
      "Gemini",
      "React, Express and FastAPI",
    ],
    tech: [
      "LangGraph",
      "RAG",
      "ChromaDB",
      "Gemini",
      "React",
      "Express.js",
      "FastAPI",
    ],
    architecture:
      "React Client → Express & FastAPI Backends → LangGraph Stateful Agent (Gemini + ChromaDB RAG)",
    liveDemo: "https://travel-planner-agent-seven.vercel.app/",
    github: "https://github.com/madhavan-366",
    previewType: "travel",
  },
  {
    id: 3,
    index: "03",
    slug: "customer-ltv-prediction",
    title: "Customer LTV Prediction",
    category: "Machine Learning & Analytics",
    tagline:
      "End-to-end machine learning platform for customer lifetime value intelligence",
    description:
      "A machine learning application for customer lifetime value prediction powered by XGBoost, FastAPI, and React. Delivers automated scoring, segment intelligence, and actionable prediction insights from customer transaction metrics.",
    problem:
      "Businesses struggle to forecast future customer revenue and prioritize retention efforts across diverse transactional cohorts.",
    solution:
      "Trained an XGBoost regression and segmentation pipeline served through a FastAPI prediction API and an interactive React analytics dashboard.",
    highlights: [
      "XGBoost",
      "FastAPI",
      "React",
      "Machine Learning",
      "Model intelligence and prediction insights",
    ],
    tech: ["XGBoost", "FastAPI", "React", "Machine Learning", "Python"],
    architecture:
      "React Analytics UI → FastAPI Inference Endpoint → XGBoost Scoring Model → Prediction Insights",
    liveDemo: "https://customer-ltv-prediction-app.vercel.app/",
    github: "https://github.com/madhavan-366",
    previewType: "ltv",
  },
  {
    id: 4,
    index: "04",
    slug: "disciplinex",
    title: "DisciplineX – Productivity & Routine Tracker",
    category: "Full-Stack Productivity & Analytics",
    tagline:
      "Full-stack personal productivity, hierarchical activity & routine tracking platform",
    description:
      "A full-stack personal productivity and routine tracking platform built with Next.js, TypeScript, and Supabase. Combines hierarchical activity planning, weekday routine generation, habit streaks, and Recharts analytics dashboards.",
    problem:
      "Conventional to-do apps often lack structured daily routines, honest manual accountability, and unified visibility across tasks, habits, and long-term consistency.",
    solution:
      "Engineered a Next.js App Router and TypeScript application backed by Supabase PostgreSQL with Row-Level Security, idempotent routine generation, and interactive Recharts analytics.",
    highlights: [
      "Hierarchical activities & sub-tasks",
      "Weekly & monthly routine generator",
      "Recharts analytics & 30-day heatmap",
      "Habit streaks & daily reflections",
      "Next.js, TypeScript & Supabase RLS",
    ],
    tech: [
      "Next.js",
      "TypeScript",
      "React",
      "Tailwind CSS",
      "Supabase",
      "Recharts",
      "PostgreSQL",
    ],
    architecture:
      "Next.js App Router (TypeScript) → Supabase Auth & PostgreSQL (RLS) → Routine & Activity Engine → Recharts Analytics",
    liveDemo: "https://discipline-x-dusky.vercel.app/",
    github: "https://github.com/madhavan-366/DisciplineX",
    previewType: "disciplinex",
  },
];

export const experience = [
  {
    id: 1,
    role: "Data Analyst Intern",
    company: "Elevate Labs",
    period: "September 2025 – November 2025",
    dateRange: "22 Sep 2025 – 08 Nov 2025",
    location: "Remote",
    recognition: "Best Performer",
    summary:
      "Completed a Data Analyst Internship at Elevate Labs (recognized as Best Performer), contributing to real-world data projects using Python, SQL, and Power BI.",
    contributions: [
      "Applied Python and SQL for end-to-end data cleaning, preprocessing, and exploratory analysis.",
      "Designed and published dynamic, interactive dashboards in Power BI to visualize key metrics.",
      "Extracted actionable insights from structured datasets to support analytical reporting and organizational strategy.",
    ],
    skills: [
      "Python",
      "SQL",
      "Power BI",
      "Data Cleaning",
      "Data Analysis",
      "Dashboard Development",
      "Business Insights",
    ],
    certFile: "/internship/internship-certificate.pdf",
  },
];

export const certificates = [
  {
    id: 1,
    title: "Introduction to Artificial Intelligence",
    issuer: "Simplilearn SkillUP",
    category: "AI & Machine Learning",
    date: "Aug 2024",
    skillsCovered:
      "Foundational artificial intelligence concepts, machine learning basics, and core AI workflows.",
    file: "intro-ai-simplilearn.pdf",
  },
  {
    id: 2,
    title: "Data Visualisation: Empowering Business with Effective Insights",
    issuer: "Tata · Forage",
    category: "Business Intelligence",
    date: "Oct 2025",
    skillsCovered:
      "Framing business scenarios, choosing and creating effective visuals, and communicating analytical insights.",
    file: "tata-data-viz-forage.pdf",
  },
  {
    id: 3,
    title: "Data Analytics Job Simulation",
    issuer: "Deloitte · Forage",
    category: "Data Analytics",
    date: "Oct 2025",
    skillsCovered:
      "Practical tasks in data analysis and forensic technology examination.",
    file: "deloitte-analytics-forage.pdf",
  },
  {
    id: 4,
    title: "Digital Skills: Data Analysis & Storytelling",
    issuer: "Springpod · Amazon",
    category: "Analytics & Storytelling",
    date: "Oct 2025",
    skillsCovered:
      "Data analysis and storytelling in partnership with Amazon (Springpod career experience).",
    file: "digital-skills-springpod.pdf",
  },
  {
    id: 5,
    title: "Research Methods in Health Promotion",
    issuer: "NPTEL · IIT Kharagpur",
    category: "Elite · 86%",
    date: "Jul–Oct 2025",
    skillsCovered:
      "12-week NPTEL Elite certification covering structured research methodology and study design (Score: 86%).",
    file: "research-method-nptel.pdf",
  },
  {
    id: 6,
    title: "Entrepreneurship Essentials",
    issuer: "NPTEL · IIT Kharagpur",
    category: "Elite · 67%",
    date: "Jan–Apr 2026",
    skillsCovered:
      "12-week NPTEL Elite certification covering entrepreneurship fundamentals and venture planning (Score: 67%).",
    file: "entrepreneurship-nptel.pdf",
  },
];

export const events = [
  {
    id: 1,
    title: "Agentic AI Day",
    organizer: "Google Cloud · Hack2skill",
    badge: "Certificate of Participation",
    date: "2025",
    description:
      "Submitted an innovative Agentic AI idea for Google Cloud Agentic AI Day, powered by Hack2skill.",
    file: "ai-agentic-hackathon.pdf",
  },
  {
    id: 2,
    title: "Solution Challenge",
    organizer: "Google Developer Student Clubs",
    badge: "Participation",
    date: null,
    description:
      "Participated in the Solution Challenge, collaborating on technology-driven problem solving.",
    file: null,
  },
  {
    id: 3,
    title: "Trend. Set. Go. Challenge",
    organizer: "Myntra · Unstop",
    badge: "Certificate of Participation",
    date: null,
    description:
      "Participated in the Trend. Set. Go. Challenge hosted by Myntra on Unstop.",
    file: "trend-set-go-unstop.pdf",
  },
];

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];
