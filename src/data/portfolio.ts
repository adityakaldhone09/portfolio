export interface Project {
  slug: string;
  name: string;
  tagline: string;
  problem: string;
  contribution: string;
  technologies: string[];
  githubUrl: string;
  liveUrl?: string;
  featured?: boolean;
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface EducationItem {
  title: string;
  institution: string;
  period: string;
  highlight?: string;
  details: string[];
}

export const siteConfig = {
  name: "Aditya Kaldhone",
  role: "Computer Science Engineering (Cybersecurity)",
  headline: "Hi, I'm Aditya Kaldhone.",
  supportingHeadline: "Building intelligent systems and meaningful software.",
  intro:
    "I'm a Computer Science Engineering student specializing in Cybersecurity, passionate about building AI-powered applications, exploring intelligent systems, and developing practical full-stack solutions.",
  focusAreas: [
    "AI Engineering & RAG Systems",
    "Full-Stack Development",
    "Cybersecurity",
  ],
  email: "adityakaldhone9@gmail.com",
  github: "https://github.com/adityakaldhone09",
  linkedin: "https://www.linkedin.com/in/aditya-kaldhone-941810325",
  resumePath: "/resume.pdf",
  resumeDownloadName: "Aditya-Kaldhone-Resume.pdf",
} as const;

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
] as const;

export const aboutParagraphs: string[] = [
  "I'm currently pursuing a Bachelor of Technology in Computer Science Engineering with a specialization in Cybersecurity at G H Raisoni College of Engineering and Management.",
  "My primary focus sits at the intersection of AI Engineering, Large Language Models, Retrieval-Augmented Generation (RAG) architectures, Machine Learning, and Full-Stack Development.",
  "I enjoy breaking down complex problems into reliable, maintainable software—whether that means designing hybrid retrieval pipelines for research documents, building adaptive assessment engines, or shipping end-to-end web applications.",
  "Outside coursework, I'm continuously learning how intelligent systems behave in production and how security-minded engineering keeps them dependable.",
];

export const projects: Project[] = [
  {
    slug: "pragyan-ai",
    name: "Pragyan AI",
    tagline: "AI-powered career guidance and skill development platform.",
    problem:
      "Students and early-career engineers often lack structured, adaptive feedback that connects their current skill level to actionable learning roadmaps and placement readiness.",
    contribution:
      "Developed the adaptive AI-based career assessment engine that evaluates user responses, synthesizes relevant follow-up queries, and delivers personalized career and learning guidance alongside explainable intelligence signals.",
    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB",
      "Prisma",
      "Tailwind CSS",
      "Gemini API",
    ],
    githubUrl: "https://github.com/adityakaldhone09/Pragyan-new",
    featured: true,
  },
  {
    slug: "shikshasetu",
    name: "ShikshaSetu",
    tagline: "AI-powered Competency & Learning Intelligence Platform.",
    problem:
      "Training institutions and civil service programs need reliable ways to transform dense curriculum manuals into grounded assessments and measurable competency gap insights.",
    contribution:
      "Led backend development and contributed to the RAG pipeline—implementing document processing, semantic retrieval, AI-generated question workflows, quiz orchestration, performance optimization, and critical bug fixes.",
    technologies: [
      "Python",
      "FastAPI",
      "RAG",
      "NLP",
      "Semantic Retrieval",
      "React",
      "TypeScript",
      "MongoDB",
      "Google Gemini",
    ],
    githubUrl: "https://github.com/adityakaldhone09/ShikshaSetu",
    featured: true,
  },
  {
    slug: "alphanexus",
    name: "AlphaNexus",
    tagline: "AI-powered financial intelligence and equity research platform.",
    problem:
      "Fundamental equity research requires manually cross-referencing annual reports, financial statements, corporate disclosures, and market data across NSE and BSE-listed companies.",
    contribution:
      "Built document intelligence and hybrid retrieval workflows combining BM25 lexical search, pgvector semantic embeddings, and Reciprocal Rank Fusion (RRF) for evidence-backed financial analysis.",
    technologies: [
      "Python",
      "FastAPI",
      "LangChain",
      "pgvector",
      "BM25",
      "RRF",
      "Sentence Transformers",
      "React",
      "TypeScript",
    ],
    githubUrl: "https://github.com/adityakaldhone09/AlphaNexus",
    featured: true,
  },
  {
    slug: "shriram-automobiles",
    name: "Shriram Automobiles",
    tagline: "Full-stack automotive spare-parts and service management platform.",
    problem:
      "Two-wheeler dealerships and workshops manage separate workflows for retail servicing, genuine spare-parts fitment lookup, and wholesale inventory distribution.",
    contribution:
      "Architected a full-stack TypeScript monorepo featuring a customer web portal, Express REST API, modular Drizzle ORM schemas for parts and vehicle compatibility, and multilingual support (English, Hindi, Marathi).",
    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Drizzle ORM",
      "Tailwind CSS",
      "TanStack Query",
    ],
    githubUrl: "https://github.com/adityakaldhone09/shriramautomobiles",
    featured: false,
  },
];

export const skillCategories: SkillCategory[] = [
  {
    category: "Programming Languages",
    items: ["C++", "Python", "JavaScript", "SQL"],
  },
  {
    category: "Frontend & Backend",
    items: [
      "HTML5",
      "CSS3",
      "React.js",
      "Node.js",
      "Express.js",
      "FastAPI",
    ],
  },
  {
    category: "AI & Machine Learning",
    items: [
      "Machine Learning",
      "Deep Learning",
      "LLMs",
      "RAG",
      "NLP",
      "Prompt Engineering",
      "Reinforcement Learning",
    ],
  },
  {
    category: "Libraries & Frameworks",
    items: [
      "NumPy",
      "Pandas",
      "Matplotlib",
      "OpenCV",
      "PyTorch",
      "TensorFlow",
    ],
  },
  {
    category: "Developer Tools",
    items: ["Git", "GitHub", "VS Code", "Google Colab", "Ollama"],
  },
  {
    category: "Core Computer Science",
    items: [
      "Data Structures & Algorithms",
      "OOP",
      "Operating Systems",
      "Computer Networks",
    ],
  },
];

export const educationItems: EducationItem[] = [
  {
    title: "Bachelor of Technology — Computer Science Engineering (Cybersecurity)",
    institution: "G H Raisoni College of Engineering and Management",
    period: "2024 – 2028",
    highlight: "CGPA: 9.09",
    details: [
      "Undergraduate specialization in Cybersecurity alongside core Computer Science foundations including Data Structures & Algorithms, Operating Systems, and Computer Networks.",
    ],
  },
  {
    title: "Certification in Artificial Intelligence",
    institution: "IIT Ropar — Masai School",
    period: "Certification",
    details: [
      "Focused on Machine Learning, Deep Learning, Neural Networks, Computer Vision, Natural Language Processing, Regression, Classification, and Clustering.",
    ],
  },
];
