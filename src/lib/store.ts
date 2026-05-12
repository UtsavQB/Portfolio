import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface ResumeExperience {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  description: string[];
}

export interface ResumeEducation {
  id: string;
  school: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
}

export interface ResumeState {
  personalInfo: {
    fullName: string;
    email: string;
    phone: string;
    location: string;
    website: string;
    summary: string;
  };
  experience: ResumeExperience[];
  education: ResumeEducation[];
  skills: string[];
  template: "minimal" | "modern" | "creative";
  apiKey: string;
  apiKeyError: string | null;

  // Actions
  updatePersonalInfo: (info: Partial<ResumeState["personalInfo"]>) => void;
  addExperience: (exp: ResumeExperience) => void;
  updateExperience: (id: string, exp: Partial<ResumeExperience>) => void;
  removeExperience: (id: string) => void;
  addEducation: (edu: ResumeEducation) => void;
  updateEducation: (id: string, edu: Partial<ResumeEducation>) => void;
  removeEducation: (id: string) => void;
  updateSkills: (skills: string[]) => void;
  setTemplate: (template: ResumeState["template"]) => void;
  setApiKey: (key: string) => void;
  setApiKeyError: (error: string | null) => void;
  loadFromJson: (data: Partial<ResumeState>) => void;
}

const initialData = {
  personalInfo: {
    fullName: "Utsav",
    email: "utsav@quantumbot.co.in",
    phone: "+1 (555) 000-0000",
    location: "San Francisco, CA",
    website: "utsav.dev",
    summary: "Full-Stack Engineer with 5+ years of experience specializing in building scalable React/Node.js applications. Proven track record of optimizing performance for high-traffic platforms and leading cross-functional teams to deliver premium digital experiences.",
  },
  experience: [
    {
      id: "salesbot-platform",
      company: "SalesBot Platform (MonoRepo)",
      position: "Full Stack Developer",
      startDate: "2023",
      endDate: "Present",
      description: [
        "Architected a scalable enterprise-grade monorepo using Turborepo and Bun, consolidating Admin, Partner, and SalesBot applications into a unified workspace.",
        "Engineered a high-performance frontend using React and Vite, leveraging TanStack Query for efficient state management and server-side synchronization.",
        "Implemented complex UI/UX features including real-time chat interfaces, Markdown rendering for AI responses, and dynamic dashboards using Material UI and Framer Motion.",
        "Optimized developer experience by implementing standardized linting, formatting, and shared package architectures across the monorepo."
      ]
    },
    {
      id: "aisante-crm",
      company: "AiSante CRM Frontend",
      position: "Senior Frontend Developer",
      startDate: "2022",
      endDate: "2023",
      description: [
        "Developed a comprehensive medical/health CRM system focusing on intuitive user workflows and complex data management.",
        "Designed interactive data visualizations using ECharts and Chart.js to provide real-time insights into healthcare metrics and patient data.",
        "Built a robust task management system featuring Drag-and-Drop (DND Kit) functionality and real-time collaboration via Socket.io.",
        "Integrated sophisticated form handling with React Hook Form and Yup/Zod, ensuring strict data validation and TypeSafety.",
        "Utilized Microsoft Fluent UI to create a professional, accessible, and enterprise-standard design system."
      ]
    },
    {
      id: "aisante-web",
      company: "AiSante Web (Marketing Platform)",
      position: "Frontend Architect",
      startDate: "2021",
      endDate: "2022",
      description: [
        "Built a cutting-edge, high-performance landing page using the latest Next.js 15 and React 19 features.",
        "Created immersive visual experiences by integrating WebGL (OGL), GSAP, and Matter-js physics engine for high-fidelity animations.",
        "Leveraged Tailwind CSS 4 for a modern, utility-first design system that ensures mobile responsiveness and rapid styling iteration.",
        "Optimized page load performance and SEO metrics, achieving high Core Web Vitals scores through server-side rendering and asset optimization."
      ]
    },
    {
      id: "qms-system",
      company: "QMS (Quality Management System)",
      position: "Lead Full Stack Engineer",
      startDate: "2020",
      endDate: "2021",
      description: [
        "Spearheaded the development of an integrated Quality Management System featuring HRMS and PMS suites.",
        "Designed a robust backend architecture using Node.js and Prisma ORM, managing complex relational databases for employee and project tracking.",
        "Implemented a dynamic Role-Based Access Control (RBAC) system to ensure secure data access across multiple organizational levels.",
        "Automated deployment and development workflows using Docker, PM2, and NGROK, significantly reducing environment setup time.",
        "Standardized API communication using a unified client architecture, ensuring consistent error handling and data fetching across the platform."
      ]
    }
  ],
  education: [
    {
      id: "1",
      school: "Stanford University",
      degree: "Bachelor of Science",
      field: "Computer Science",
      startDate: "2016",
      endDate: "2020",
    }
  ],
  skills: ["React", "TypeScript", "Node.js", "Next.js", "Tailwind CSS", "PostgreSQL", "AWS", "Docker"],
  template: "modern" as const,
  apiKey: "",
  apiKeyError: null as string | null,
};

export const useResumeStore = create<ResumeState>()(
  persist(
    (set) => ({
      ...initialData,
      updatePersonalInfo: (info) =>
        set((state) => ({ personalInfo: { ...state.personalInfo, ...info } })),
      addExperience: (exp) =>
        set((state) => ({ experience: [...state.experience, exp] })),
      updateExperience: (id, exp) =>
        set((state) => ({
          experience: state.experience.map((e) => (e.id === id ? { ...e, ...exp } : e)),
        })),
      removeExperience: (id) =>
        set((state) => ({
          experience: state.experience.filter((e) => e.id !== id),
        })),
      addEducation: (edu) =>
        set((state) => ({ education: [...state.education, edu] })),
      updateEducation: (id, edu) =>
        set((state) => ({
          education: state.education.map((e) => (e.id === id ? { ...e, ...edu } : e)),
        })),
      removeEducation: (id) =>
        set((state) => ({
          education: state.education.filter((e) => e.id !== id),
        })),
      updateSkills: (skills) => set({ skills }),
      setTemplate: (template) => set({ template }),
      setApiKey: (apiKey) => set({ apiKey, apiKeyError: null }),
      setApiKeyError: (apiKeyError) => set({ apiKeyError }),
      loadFromJson: (data) => set((state) => ({ ...state, ...data })),
    }),
    {
      name: "resume-storage",
    }
  )
);
