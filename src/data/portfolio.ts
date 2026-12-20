// DESIGN-SLOT: Content & domain types for the portfolio. Visual tokens and motion config live in section components / globals.css.

export interface HeroData {
  name: string;
  role: string;
  headline: string;
  summary: string;
  availability: string;
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
}

export interface CaseStudySlots {
  contextAndRole: string;
  architectureDecisions: string[];
  hardestTradeOff: string;
  artifacts: string[];
}

export interface FlagshipProject {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  org: string;
  status: string;
  summary: string;
  stack: string[];
  ndaNote?: string;
  caseStudy: CaseStudySlots;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  summary: string;
  highlights: string[];
  stack: string[];
  ndaNote?: string;
}

export interface AwardItem {
  id: string;
  title: string;
  year?: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  score: string;
}

export interface CertificationItem {
  id: string;
  issuer: string;
  title: string;
}

export interface ContactLink {
  label: string;
  value: string;
  href: string;
}

export interface ContactData {
  email: string;
  phone: string;
  links: ContactLink[];
}

export interface PortfolioData {
  hero: HeroData;
  flagships: FlagshipProject[];
  experience: ExperienceItem[];
  awards: AwardItem[];
  skills: SkillGroup[];
  education: EducationItem[];
  certifications: CertificationItem[];
  contact: ContactData;
}

export const portfolioData: PortfolioData = {
  hero: {
    name: "Thiganth K",
    role: "Full Stack Developer · B.Tech AI & Data Science",
    headline: "Building full-stack platforms and applied AI systems.",
    summary:
      "B.Tech AI & Data Science student at Sona College of Technology (2023–2027, CGPA 8.6/10) with internship experience shipping multi-role Next.js platforms, SaaS REST APIs, and AI proctoring workflows.",
    availability: "Salem / Erode, India · Open to Full Stack & AI Engineering roles",
    primaryCtaLabel: "Selected Work",
    secondaryCtaLabel: "Contact",
  },

  flagships: [
    {
      slug: "sentra",
      index: "01",
      title: "Sentra",
      subtitle: "AI Proctoring Product",
      org: "Infinitica",
      status: "Internship Product",
      summary:
        "AI-assisted proctoring product developed during the Full Stack Developer internship at Infinitica.",
      stack: ["Next.js", "TypeScript", "AI/Data Analysis", "REST APIs"],
      ndaNote:
        "Proprietary product under NDA at Infinitica. Architecture notes and screenshots are withheld; public summary covers high-level role and system boundaries only.",
      caseStudy: {
        contextAndRole:
          "Built as part of the Full Stack Developer internship at Infinitica (12/2025–07/2026), contributing to the Sentra AI proctoring product.",
        architectureDecisions: [
          "DESIGN-SLOT: Document high-level client/server separation and proctoring event pipeline without exposing proprietary rules.",
          "DESIGN-SLOT: Outline role-based session state and review workflow boundaries.",
        ],
        hardestTradeOff:
          "DESIGN-SLOT: Capture the latency vs. reliability trade-off in proctoring signal handling.",
        artifacts: [
          "NDA-restricted: proprietary UI screenshots and internal telemetry schemas are omitted.",
        ],
      },
    },
    {
      slug: "placement-readiness-platform",
      index: "02",
      title: "Placement Readiness Platform",
      subtitle: "Multi-Role Assessment & Preparation System",
      org: "Infinitica",
      status: "500+ Users",
      summary:
        "Multi-role Next.js placement readiness platform supporting 500+ users across student and coordinator workflows.",
      stack: ["Next.js", "React", "TypeScript", "REST APIs"],
      ndaNote:
        "Client/internal platform developed at Infinitica. Proprietary UI captures and internal schemas are omitted under NDA.",
      caseStudy: {
        contextAndRole:
          "Full Stack Developer at Infinitica (12/2025–07/2026), developing a multi-role Next.js placement readiness platform serving 500+ users.",
        architectureDecisions: [
          "Multi-role Next.js App Router structure separating student, mentor, and admin views.",
          "DESIGN-SLOT: Add sanitized data-flow and role-guard pattern notes.",
        ],
        hardestTradeOff:
          "DESIGN-SLOT: Describe balancing role-specific feature velocity with shared component boundaries.",
        artifacts: [
          "NDA-restricted: sanitized architecture diagram slot.",
        ],
      },
    },
    {
      slug: "progress-point",
      index: "03",
      title: "Progress Point",
      subtitle: "MERN + ML Academic Analytics",
      org: "IT Dept, Sona College of Technology",
      status: "Live",
      summary:
        "Academic analytics platform combining the MERN stack with machine learning, deployed live for the IT Department at Sona College of Technology.",
      stack: ["MongoDB", "Express.js", "React", "Node.js", "Python"],
      caseStudy: {
        contextAndRole:
          "Designed and delivered an academic analytics system live at the IT Department, Sona College of Technology.",
        architectureDecisions: [
          "MERN application core paired with Python-based ML analysis workflows.",
          "DESIGN-SLOT: Detail data ingestion and department-level analytics views.",
        ],
        hardestTradeOff:
          "DESIGN-SLOT: Document integrating ML inference outputs cleanly into the Node.js/Express API lifecycle.",
        artifacts: [
          "Live deployment: IT Department, Sona College of Technology.",
        ],
      },
    },
    {
      slug: "stars",
      index: "04",
      title: "STARS",
      subtitle: "Multi-Tenant Attendance Platform",
      org: "Sona College of Technology",
      status: "Live · 15+ REST APIs in 22 Days",
      summary:
        "Multi-tenant attendance platform with 15+ REST APIs built in 22 days, deployed live at Sona College of Technology.",
      stack: ["Node.js", "Express.js", "REST APIs", "React", "MongoDB"],
      caseStudy: {
        contextAndRole:
          "Built 15+ REST APIs in 22 days for a multi-tenant attendance platform deployed live at Sona College of Technology.",
        architectureDecisions: [
          "Multi-tenant REST API surface structured for rapid 22-day delivery and department isolation.",
          "DESIGN-SLOT: Add tenant-scoping and attendance state transition notes.",
        ],
        hardestTradeOff:
          "DESIGN-SLOT: Explain prioritizing API contract stability and validation under a 22-day delivery window.",
        artifacts: [
          "Live deployment: Sona College of Technology.",
        ],
      },
    },
  ],

  experience: [
    {
      id: "infinitica",
      company: "Infinitica",
      role: "Full Stack Developer",
      period: "12/2025 – 07/2026",
      summary:
        "Built a multi-role Next.js placement readiness platform (500+ users) and contributed to the Sentra AI proctoring product.",
      highlights: [
        "Developed multi-role Next.js placement readiness platform serving 500+ users.",
        "Engineered full-stack features for the Sentra AI proctoring product.",
      ],
      stack: ["Next.js", "React", "TypeScript", "AI/Data Analysis", "REST APIs"],
      ndaNote:
        "Work conducted under NDA; proprietary source code, internal metrics, and screenshots are excluded.",
    },
    {
      id: "medford",
      company: "Medford Technologies",
      role: "Full Stack Web Developer",
      period: "08/2025 – 11/2025",
      summary:
        "Built a SaaS lead management platform using React, Node.js, and Render with authentication, CRM, and follow-up REST APIs.",
      highlights: [
        "Implemented authentication, CRM, and follow-up REST APIs in Node.js.",
        "Delivered React frontend modules and deployed services on Render.",
      ],
      stack: ["React", "Node.js", "Express.js", "REST APIs", "Render"],
    },
    {
      id: "platfware",
      company: "Platfware",
      role: "Full Stack Developer",
      period: "2024 – 07/2025",
      summary:
        "Developed e-commerce and civil assistance modules with REST APIs and Java-based SQL integration.",
      highlights: [
        "Built e-commerce and civil assistance application modules.",
        "Implemented REST APIs backed by Java-based SQL integration.",
      ],
      stack: ["Java", "MySQL", "REST APIs", "Full Stack"],
    },
  ],

  awards: [
    {
      id: "hackathon-2025",
      title: "Best Performer - Hackathon 2025",
      year: "2025",
    },
    {
      id: "salem-forest",
      title: "Third Prize - Salem Forest Hackathon",
    },
    {
      id: "best-product-2026",
      title: "Best Product Development - 2026",
      year: "2026",
    },
    {
      id: "mts-2026",
      title: "Second Prize - MTS Student Award 2026",
      year: "2026",
    },
  ],

  skills: [
    {
      category: "Languages & AI",
      items: ["Python", "Java", "AI/Data Analysis"],
    },
    {
      category: "Backend & APIs",
      items: ["Node.js", "Express.js", "REST APIs"],
    },
    {
      category: "Frontend",
      items: ["React", "Next.js"],
    },
    {
      category: "Databases",
      items: ["MongoDB", "MySQL"],
    },
    {
      category: "Tools & Engineering",
      items: [
        "Git",
        "GitHub",
        "Render",
        "VS Code",
        "SDLC",
        "Testing & Debugging",
        "Technical Documentation",
      ],
    },
  ],

  education: [
    {
      id: "btech-aids",
      degree: "B.Tech AI & Data Science",
      institution: "Sona College of Technology, Salem",
      period: "2023 – 2027",
      score: "CGPA 8.6/10 (up to 5th sem)",
    },
    {
      id: "ehkn",
      degree: "HSC & SSLC",
      institution: "Erode Hindu Kalvi Nilayam",
      period: "Completed",
      score: "HSC 86%",
    },
  ],

  certifications: [
    {
      id: "infosys-python",
      issuer: "Infosys Springboard",
      title: "Python Basics",
    },
    {
      id: "mongodb-crud",
      issuer: "MongoDB",
      title: "MongoDB CRUD",
    },
    {
      id: "nptel-design-thinking",
      issuer: "NPTEL",
      title: "Design Thinking",
    },
    {
      id: "nptel-iot",
      issuer: "NPTEL",
      title: "Introduction to IoT",
    },
  ],

  contact: {
    email: "thiganthworkspace02@gmail.com",
    phone: "+91 9342367099",
    links: [
      {
        label: "LinkedIn",
        value: "thiganth-ka-67471319",
        href: "https://www.linkedin.com/in/thiganth-ka-67471319",
      },
      {
        label: "GitHub",
        value: "Thiganth-K",
        href: "https://github.com/Thiganth-K",
      },
      {
        label: "LeetCode",
        value: "ThiganthK",
        href: "https://leetcode.com/u/ThiganthK",
      },
    ],
  },
};
