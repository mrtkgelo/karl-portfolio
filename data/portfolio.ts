export type PortfolioLink = {
  label: string;
  href: string;
};

export type ProjectStatus = "placeholder" | "in-progress" | "complete";

export type Project = {
  name: string;
  description: string;
  category: string;
  technologies: string[];
  status: ProjectStatus;
  repositoryUrl: string | null;
  previewUrl: string | null;
  previewImage: {
    src: string;
    alt: string;
  } | null;
  details: {
    title: string;
    paragraphs: string[];
  } | null;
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
      name: "[Add project name]",
      description: "[Add a short description of the project and your role.]",
      category: "[Add project category]",
      technologies: [],
      status: "placeholder",
      repositoryUrl: null,
      previewUrl: null,
      previewImage: null,
      details: null,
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
