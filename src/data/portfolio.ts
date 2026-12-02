// Central content store. Every fact shown on the site comes from here, and only verified facts belong
// here: no invented employers, metrics, certifications or project results.

import type { IconName } from "../components/icons";

export const site = {
  url: "https://ganesh-gs.netlify.app",
  title: "Ganesh S | Data Analyst & Power BI Developer in Chennai",
  description:
    "Ganesh S is a Data Analyst and Power BI Developer in Chennai with 1.5+ years of experience in business intelligence, SQL, Python and KPI reporting.",
};

export const profile = {
  name: "Ganesh S",
  headline: "Data Analyst | Power BI Developer | BI & Analytics",
  intro:
    "Transforming complex data into meaningful insights through business intelligence, data analytics, and intelligent reporting solutions.",
  location: "Chennai, Tamil Nadu, India",
  email: "2808ganesh@gmail.com",
  linkedin: "https://www.linkedin.com/in/ganesh200428",
  github: "https://github.com/ganesh200428",
  // Served from /public. Replace the file to update the download.
  resume: "/Ganesh_S_Resume.pdf",
};

export const navLinks = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  { label: "Skills", href: "/#skills" },
  { label: "Projects", href: "/#projects" },
  { label: "Certifications", href: "/#certifications" },
  { label: "Contact", href: "/#contact" },
];

export const about = {
  paragraphs: [
    "I am a Data Analyst with 1.5+ years of experience in data analytics, business intelligence, reporting and data processing. I turn raw data into structured datasets, build dashboards and analytical solutions, validate business metrics, and deliver reporting that meets stakeholder requirements.",
    "I work across the complete analytics lifecycle, from data extraction and transformation with SQL and Python to dashboard development in Power BI and Tableau, and the business insights those dashboards support.",
  ],
  domains: ["Finance", "Healthcare", "Construction", "Sales", "HRMS", "Governance"],
  lifecycle: [
    { step: "Extract", detail: "SQL queries, joins and aggregation across data sources." },
    { step: "Transform", detail: "Cleaning and shaping data with Python, Excel and Power Query." },
    { step: "Validate", detail: "Reconciliation and checks so reported metrics can be trusted." },
    { step: "Visualize", detail: "Power BI and Tableau dashboards built from stakeholder requirements." },
    { step: "Deliver", detail: "KPI reporting, testing and production support for business users." },
  ],
};

export interface ExperienceItem {
  role: string;
  org: string;
  location: string;
  period: string;
  points: string[];
}

export const experience: ExperienceItem[] = [
  {
    role: "Data Analyst",
    org: "Peninsular Research Operation",
    location: "Chennai, India",
    period: "2025 – Present",
    points: [
      "Developed and maintained 20+ production dashboards and worked on 100+ dashboard pages.",
      "Built Power BI and Tableau reporting solutions.",
      "Gathered stakeholder requirements and translated business needs into reporting solutions.",
      "Used SQL for extraction, joins, aggregation, reconciliation and validation.",
      "Performed data cleaning, transformation and analysis using Python and Excel.",
      "Developed Finance and Highway Construction analytics solutions.",
      "Supported KPI reporting across multiple business domains.",
      "Worked with Power Apps and business workflow automation.",
      "Conducted dashboard testing, troubleshooting and production support.",
    ],
  },
  {
    role: "Data Analyst Intern",
    org: "VCodes",
    location: "Chennai, India",
    period: "March 2025 – June 2025",
    points: [
      "Prepared, cleaned and transformed business datasets using SQL and Excel for recurring reporting.",
      "Developed Power BI dashboards using Power Query and data modelling.",
      "Supported ETL and data validation to prepare structured datasets for reporting.",
    ],
  },
];

export interface SkillGroup {
  title: string;
  icon: IconName;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: "Business Intelligence & Visualization",
    icon: "chart",
    items: ["Power BI", "DAX", "Power Query", "Tableau", "Looker Studio", "Excel"],
  },
  {
    title: "Programming & Data Analysis",
    icon: "code",
    items: ["Python", "Pandas", "NumPy", "Matplotlib", "SQL"],
  },
  {
    title: "Databases",
    icon: "database",
    items: ["MySQL", "Snowflake", "MongoDB"],
  },
  {
    title: "Data Engineering & ETL",
    icon: "layers",
    items: ["ETL Pipelines", "Apache Airflow", "PySpark", "Data Processing", "Data Validation", "Web Scraping and APIs"],
  },
  {
    title: "Cloud & AI",
    icon: "cloud",
    items: ["Microsoft Azure", "Azure OpenAI", "RAG", "AI Agent Integration", "REST APIs"],
  },
  {
    title: "Development & Automation",
    icon: "wrench",
    items: ["Power Apps", "Power Automate", "FastAPI", "Git", "Workflow Automation"],
  },
];

export interface Project {
  /** Matches an optional screenshot at src/assets/projects/<slug>.(png|jpg|webp). */
  slug: string;
  kind: "personal" | "professional";
  title: string;
  subtitle?: string;
  description: string;
  /** Technologies for personal projects, focus areas for professional work. */
  tags: string[];
  links: { label: string; href: string }[];
}

export const projects: Project[] = [
  {
    slug: "tn-job-market-pulse",
    kind: "personal",
    title: "TN Job Market Pulse",
    subtitle: "Tamil Nadu Private Job Market Analytics",
    description:
      "An interactive analytics platform exploring job demand, salary trends, district-level opportunities, sectors, and fresher employment opportunities.",
    tags: ["React", "Recharts", "Interactive dashboard"],
    links: [{ label: "View Project", href: "https://tnjobmarketpulse.netlify.app/" }],
  },
  {
    slug: "tech-workforce-intelligence",
    kind: "personal",
    title: "Tech Workforce Intelligence",
    subtitle: "Global Layoffs & Workforce Analytics",
    description:
      "An analytical project exploring global technology workforce trends, company layoffs, industry patterns, geographic distribution, and AI-related workforce signals.",
    tags: ["Python", "Streamlit", "Pandas", "Plotly"],
    links: [
      { label: "View Project", href: "https://tech-workforce-intelligence.streamlit.app/" },
      { label: "GitHub", href: "https://github.com/ganesh200428/Tech-Workforce-Intelligence" },
    ],
  },
  {
    slug: "nl-sql-analytics",
    kind: "personal",
    title: "AI-Powered Natural Language SQL Analytics",
    description:
      "A demonstration of natural language querying that converts user questions into SQL queries and presents analytical results through visualizations.",
    tags: ["Python", "FastAPI", "MySQL", "Azure OpenAI", "SQL"],
    links: [],
  },
  {
    slug: "highway-construction-monitoring",
    kind: "professional",
    title: "Highway Construction Monitoring",
    description:
      "A professional analytics solution combining financial, operational, GIS, and compliance information to monitor construction progress and project KPIs.",
    tags: ["Financial", "Operational", "GIS", "Compliance"],
    links: [],
  },
  {
    slug: "ai-finance-analytics",
    kind: "professional",
    title: "AI-Powered Finance Analytics",
    description:
      "A finance analytics solution incorporating executive KPI reporting, natural language querying, and role-based reporting.",
    tags: ["Executive KPI reporting", "Natural language querying", "Role-based reporting"],
    links: [],
  },
];

export const achievements = [
  { value: "1.5+", label: "Years of professional experience" },
  { value: "20+", label: "Dashboards developed or maintained" },
  { value: "100+", label: "Dashboard pages worked on" },
  { value: "6", label: "Business domains covered" },
];

export const education = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "University of Madras",
    period: "2026 – Present",
  },
  {
    degree: "Bachelor of Science in Computer Science",
    institution: "Hindustan College, Chennai",
    period: "2022 – 2025",
  },
];

export interface Certification {
  name: string;
  issuer: string;
  /** Dates, exam code or other short supporting line. */
  detail?: string;
  credentialId?: string;
  /** Public verification link, only where one exists. */
  url?: string;
}

export const certifications: Certification[] = [
  // The first entry is rendered as the featured credential. Keep the rest newest first.
  {
    name: "GitHub Certified: Agentic AI Developer",
    issuer: "Microsoft · GitHub",
    detail: "Exam GH-600 · Earned December 2026 · Valid until December 2027",
    credentialId: "903E035CE1F313F",
    url: "https://learn.microsoft.com/en-us/users/GaneshS-5138/credentials/903E035CE1F313F",
  },
  {
    name: "AI Fluency: Framework and Foundations",
    issuer: "Anthropic · Claude Academy",
    detail: "September 2026",
    url: "https://academy.claude.com/verify/9946073a2d6dafe0681082aa8c46609a",
  },
  {
    name: "Claude Code 101",
    issuer: "Anthropic",
    detail: "June 2026",
    url: "https://verify.skilljar.com/c/gx8q2ptx9u2j",
  },
  {
    name: "AI Hackathon 5.0 (Participation)",
    issuer: "Peninsular Research Operation",
    detail: "Issued December 2025",
    url: "https://credsverse.com/credentials/ea21bed2-02e0-42f5-abd5-b23ef8faa9d3",
  },
  { name: "Excel Automation using AI", issuer: "Office Master" },
  { name: "AI Tools and ChatGPT Workshop", issuer: "be10x" },
  { name: "Python, MySQL and Power BI", issuer: "Besant Technologies" },
];
