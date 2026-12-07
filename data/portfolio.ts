export type PortfolioLink = {
  label: string;
  href: string;
};

export type ProjectStatus = "placeholder" | "in-progress" | "complete";

export type ProjectImage = {
  src: string;
  alt: string;
  caption?: string;
};

export type ProjectCaseStudy = {
  overview: string | null;
  motivation: string | null;
  objectives: string[];
  contributions: string[];
  designArchitecture: string | null;
  implementation: string | null;
  challenges: string | null;
  solutions: string[];
  results: string | null;
  lessonsLearned: string[];
  gallery: ProjectImage[];
};

export type Project = {
  slug: string | null;
  title: string;
  summary: string;
  description: string | null;
  category: string;
  technologies: string[];
  status: ProjectStatus;
  featured: boolean;
  repositoryUrl: string | null;
  liveUrl: string | null;
  role: string | null;
  timeline: string | null;
  thumbnail: ProjectImage | null;
  caseStudy: ProjectCaseStudy;
};

export type SkillGroup = {
  category: string;
  skills: string[];
};

export type EducationEntry = {
  institution: string;
  program: string;
  period: string;
  detail: string;
};

export type ExperienceEntry = {
  title: string;
  organization: string;
  period: string;
  description: string;
  kind: "academic" | "personal" | "organization" | "employment";
};

export type CertificationEntry = {
  name: string;
  issuer: string;
  date: string;
  credentialUrl: string | null;
};

export type PortfolioContent = {
  profile: {
    name: string;
    role: string;
    headline: {
      firstLine: string;
      secondLine: string;
    };
    introduction: string;
    about: string;
    philosophy: string;
    direction: string;
  };
  projects: Project[];
  skillGroups: SkillGroup[];
  education: EducationEntry[];
  experience: ExperienceEntry[];
  certifications: CertificationEntry[];
  exploring: string[];
  contact: {
    introduction: string;
    email: string | null;
    links: PortfolioLink[];
  };
};

export const portfolioContent: PortfolioContent = {
  profile: {
    name: "Kairo",
    role: "Computer Science student · Year 03",
    headline: {
      firstLine: "Building with",
      secondLine: "thought & intent.",
    },
    introduction:
      "I’m a Computer Science student and aspiring software developer, drawn to the craft of making useful things — and the ideas behind them.",
    about: "[Add a personal introduction and the direction you want to grow in.]",
    philosophy:
      "[Add a few words about how you approach learning and building software.]",
    direction:
      "[Add the kinds of problems, technologies, or teams you hope to explore.]",
  },
  projects: [
    {
      slug: "project-template",
      title: "[Add project name]",
      summary: "[Add a short project summary.]",
      description: null,
      category: "[Add project category]",
      technologies: [],
      status: "placeholder",
      featured: true,
      repositoryUrl: null,
      liveUrl: null,
      role: null,
      timeline: null,
      thumbnail: null,
      caseStudy: {
        overview: null,
        motivation: null,
        objectives: [],
        contributions: [],
        designArchitecture: null,
        implementation: null,
        challenges: null,
        solutions: [],
        results: null,
        lessonsLearned: [],
        gallery: [],
      },
    },
  ],
  skillGroups: [
    { category: "Languages", skills: [] },
    { category: "Frameworks", skills: [] },
    { category: "Tools", skills: [] },
    { category: "Databases & platforms", skills: [] },
  ],
  education: [
    {
      institution: "[Add institution]",
      program: "[Add program or degree]",
      period: "[Add dates]",
      detail: "[Add a short note about your studies, if useful.]",
    },
  ],
  experience: [],
  certifications: [],
  exploring: [],
  contact: {
    introduction:
      "Have a project, question, or idea to discuss? Add your preferred contact details here when you’re ready.",
    email: null,
    links: [],
  },
};

export function getProjectBySlug(slug: string): Project | undefined {
  return portfolioContent.projects.find((project) => project.slug === slug);
}
