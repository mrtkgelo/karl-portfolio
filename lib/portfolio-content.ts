import "server-only";
import { connection } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { certificationFolders } from "@/data/certifications";
import { projects } from "@/data/portfolio";

export type Experience = {
  id: string;
  companyName: string;
  title: string;
  logo: string;
  place: string;
  dateRange: string;
  description: string;
};

export type ExperienceGroup = {
  id: string;
  title: string;
  emptyMessage: string;
  experiences: Experience[];
};

export type EducationStage = {
  id: string;
  label: string;
  institution: string;
  logo: string;
  program: string;
  dates: string;
  location: string;
  description: string;
};

export type StackTechnology = {
  name: string;
  logo: string;
};

export type StackGroup = {
  title: string;
  phase: number;
  technologies: StackTechnology[];
};

export type ContactContent = {
  email: string;
  phone: string;
  location: string;
  invitation: string;
  socialLinks: { label: string; href: string }[];
};

export type PortfolioContent = {
  displayName: string;
  experienceGroups: ExperienceGroup[];
  educationStages: EducationStage[];
  projects: typeof projects;
  stackGroups: StackGroup[];
  certificationFolders: typeof certificationFolders;
  contact: ContactContent;
};

export const defaultPortfolioContent: PortfolioContent = {
  displayName: "KARL MARTEJA",
  experienceGroups: [
    {
      id: "employment",
      title: "Employment",
      emptyMessage: "No employment experience yet.",
      experiences: [],
    },
    {
      id: "freelance-contract",
      title: "Freelance & Contract",
      emptyMessage: "No freelance or contract experience yet.",
      experiences: [
        {
          id: "freelance",
          companyName: "Client or independent",
          title: "Add freelance role",
          logo: "",
          place: "Location or remote",
          dateRange: "Add date range",
          description:
            "Describe the client work or independent contribution here.",
        },
        {
          id: "contract",
          companyName: "Company or client",
          title: "Add contract role",
          logo: "",
          place: "Location or remote",
          dateRange: "Add date range",
          description:
            "Add the scope of the contract and the work you contributed.",
        },
        {
          id: "client-project",
          companyName: "Client name",
          title: "Add client project",
          logo: "",
          place: "Location or remote",
          dateRange: "Add date range",
          description:
            "Summarize a project completed for a client or independently.",
        },
      ],
    },
    {
      id: "organizations-leadership",
      title: "Organizations & Leadership",
      emptyMessage: "No organization or community experience yet.",
      experiences: [
        {
          id: "organization",
          companyName: "Organization name",
          title: "Add leadership role",
          logo: "",
          place: "Campus or community",
          dateRange: "Add date range",
          description:
            "Add your role in the organization and the work you contributed.",
        },
        {
          id: "community",
          companyName: "Community organization",
          title: "Add volunteer experience",
          logo: "",
          place: "Location or remote",
          dateRange: "Add date range",
          description: "Add a community, volunteer, or service role here.",
        },
        {
          id: "organization-role",
          companyName: "Organization name",
          title: "Add organization role",
          logo: "",
          place: "Campus or community",
          dateRange: "Add date range",
          description:
            "Describe your involvement and contributions to the organization.",
        },
      ],
    },
  ],
  educationStages: [
    {
      id: "senior-high",
      label: "Senior High School",
      institution: "Add your school name",
      logo: "",
      program: "Add your strand",
      dates: "Add years attended",
      location: "Add location",
      description: "Add a short description of your studies.",
    },
    {
      id: "college",
      label: "College",
      institution: "Add your college",
      logo: "",
      program: "Add your program",
      dates: "Add years attended",
      location: "Add location",
      description: "Add a short description of your studies.",
    },
  ],
  projects,
  stackGroups: [
    {
      title: "Languages",
      phase: 0,
      technologies: [
        { name: "PHP", logo: "/stack/php.svg" },
        { name: "JavaScript", logo: "/stack/javascript.svg" },
        { name: "Python", logo: "/stack/python.svg" },
        { name: "Java", logo: "/stack/java.svg" },
      ],
    },
    {
      title: "Frameworks & Libraries",
      phase: 45,
      technologies: [
        { name: "Laravel", logo: "/stack/laravel.svg" },
        { name: "Angular", logo: "/stack/angular.svg" },
        { name: "Livewire", logo: "/stack/livewire.svg" },
        { name: "Tailwind CSS", logo: "/stack/tailwindcss.svg" },
      ],
    },
    {
      title: "Databases",
      phase: 0,
      technologies: [
        { name: "MySQL", logo: "/stack/mysql.svg" },
        { name: "SQLite", logo: "/stack/sqlite.svg" },
      ],
    },
    {
      title: "Tools & Platforms",
      phase: 54,
      technologies: [
        { name: "Git", logo: "/stack/git.svg" },
        { name: "GitHub", logo: "/stack/github.svg" },
        { name: "Docker", logo: "/stack/docker.svg" },
        { name: "Railway", logo: "/stack/railway.svg" },
        { name: "Vercel", logo: "/stack/vercel.svg" },
      ],
    },
  ],
  certificationFolders,
  contact: {
    email: "hello@example.com",
    phone: "+00 000 000 0000",
    location: "Your city, Country",
    invitation: "Have something in mind?",
    socialLinks: [
      { label: "GitHub", href: "https://github.com/your-username" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/your-username" },
      { label: "Facebook", href: "https://www.facebook.com/your-username" },
      { label: "Instagram", href: "https://www.instagram.com/your-username" },
    ],
  },
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function record(value: unknown, label: string): Record<string, unknown> {
  if (!isRecord(value)) throw new Error(`${label} must be an object.`);
  return value;
}

function text(value: unknown, label: string, limit = 2000): string {
  if (typeof value !== "string" || value.length > limit) {
    throw new Error(`${label} must be text under ${limit} characters.`);
  }
  return value.trim();
}

function requiredText(value: unknown, label: string, limit = 2000): string {
  const result = text(value, label, limit);
  if (!result) throw new Error(`${label} is required.`);
  return result;
}

function list<T>(
  value: unknown,
  label: string,
  parse: (item: unknown, itemLabel: string) => T,
): T[] {
  if (!Array.isArray(value) || value.length > 200) {
    throw new Error(`${label} must be a list with no more than 200 items.`);
  }
  return value.map((item, index) => parse(item, `${label} ${index + 1}`));
}

function assertUnique(values: string[], label: string) {
  if (new Set(values).size !== values.length) {
    throw new Error(`${label} must be unique.`);
  }
}

function httpUrl(value: unknown, label: string): string {
  const result = text(value, label, 2000);
  if (!result) return "";
  let url: URL;
  try {
    url = new URL(result);
  } catch {
    throw new Error(`${label} must be a valid http or https URL.`);
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") {
    throw new Error(`${label} must use http or https.`);
  }
  return result;
}

function imageSource(value: unknown, label: string): string {
  const result = text(value, label, 2000);
  if (
    result &&
    !(
      (result.startsWith("/") && !result.startsWith("//")) ||
      /^https?:\/\//i.test(result)
    )
  ) {
    throw new Error(`${label} must be a site path or http(s) URL.`);
  }
  return result;
}

function parseProject(value: unknown, label: string): PortfolioContent["projects"][number] {
  const item = record(value, label);
  const optionalText = (key: string, limit = 2000) =>
    item[key] === undefined ? undefined : text(item[key], `${label} ${key}`, limit);
  const optionalUrl = (key: string) =>
    item[key] === undefined || item[key] === null
      ? item[key] === null
        ? null
        : undefined
      : httpUrl(item[key], `${label} ${key}`);
  const slug = text(item.slug, `${label} slug`, 80);
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    throw new Error(`${label} slug can only contain lowercase letters, numbers, and hyphens.`);
  }

  const description = optionalText("description", 4002);
  const details = optionalText("details");
  const combinedDescription =
    [description, details].filter(Boolean).join("\n\n") || undefined;
  if (combinedDescription && combinedDescription.length > 4002) {
    throw new Error(`${label} combined description cannot exceed 4002 characters.`);
  }

  return {
    slug,
    title: optionalText("title", 160),
    category: optionalText("category", 120),
    date: item.date === undefined
      ? optionalText("year", 20)
      : optionalText("date", 80),
    image: item.image === undefined
      ? undefined
      : imageSource(item.image, `${label} image`),
    description: combinedDescription,
    technologies: item.technologies === undefined
      ? undefined
      : list(item.technologies, `${label} technologies`, (technology, name) =>
          text(technology, name, 80),
        ),
    githubUrl: optionalUrl("githubUrl"),
    liveUrl: optionalUrl("liveUrl"),
    featured: item.featured === undefined
      ? undefined
      : typeof item.featured === "boolean"
        ? item.featured
        : (() => {
            throw new Error(`${label} featured must be true or false.`);
          })(),
    isPlaceholder: item.isPlaceholder === undefined
      ? undefined
      : typeof item.isPlaceholder === "boolean"
        ? item.isPlaceholder
        : (() => {
            throw new Error(`${label} isPlaceholder must be true or false.`);
          })(),
  };
}

function parseCertificate(value: unknown, label: string) {
  const item = record(value, label);
  const image = text(item.image, `${label} image`, 2000);
  if (
    image &&
    !(
      (image.startsWith("/") && !image.startsWith("//")) ||
      /^https?:\/\//i.test(image)
    )
  ) {
    throw new Error(`${label} image must be a site path or http(s) URL.`);
  }
  return {
    id: requiredText(item.id, `${label} id`, 80),
    title: requiredText(item.title, `${label} title`, 160),
    issuer: text(item.issuer, `${label} issuer`, 160),
    date: text(item.date, `${label} date`, 80),
    image,
    alt: text(item.alt, `${label} alt text`, 240),
  };
}

export function parsePortfolioContent(value: unknown): PortfolioContent {
  const content = record(value, "Portfolio");
  const projectsList = list(content.projects, "Projects", parseProject);
  const projectSlugs = projectsList.map((project) => project.slug);
  assertUnique(projectSlugs, "Project slugs");
  if (
    projectsList.some(
      (project) => !project.isPlaceholder && !project.title?.trim(),
    )
  ) {
    throw new Error("Every project needs a title before it can be published.");
  }

  const experienceGroups = list(
    content.experienceGroups,
    "Experience groups",
    (value, label) => {
      const group = record(value, label);
      return {
        id: requiredText(group.id, `${label} id`, 80),
        title: requiredText(group.title, `${label} title`, 120),
        emptyMessage: text(group.emptyMessage, `${label} empty message`, 240),
        experiences: list(group.experiences, `${label} entries`, (entry, entryLabel) => {
          const experience = record(entry, entryLabel);
          return {
            id: requiredText(experience.id, `${entryLabel} id`, 80),
            companyName: requiredText(
              experience.companyName ?? experience.category,
              `${entryLabel} company name`,
              120,
            ),
            title: requiredText(experience.title, `${entryLabel} title`, 160),
            logo: imageSource(experience.logo ?? "", `${entryLabel} logo`),
            place: text(experience.place, `${entryLabel} place`, 160),
            dateRange: text(experience.dateRange, `${entryLabel} date range`, 80),
            description: text(experience.description, `${entryLabel} description`),
          };
        }),
      };
    },
  );
  const experienceIds = experienceGroups.flatMap((group) =>
    group.experiences.map((experience) => experience.id),
  );
  assertUnique(experienceIds, "Experience entry IDs");

  const educationStages = list(content.educationStages, "Education", (value, label) => {
    const stage = record(value, label);
    return {
      id: requiredText(stage.id, `${label} id`, 80),
      label: requiredText(stage.label, `${label} label`, 120),
      institution: requiredText(stage.institution, `${label} institution`, 160),
      logo: imageSource(stage.logo ?? "", `${label} logo`),
      program: requiredText(stage.program, `${label} program`, 160),
      dates: text(stage.dates, `${label} dates`, 80),
      location: text(stage.location ?? "", `${label} location`, 160),
      description: text(
        stage.description ?? "",
        `${label} description`,
        2000,
      ),
    };
  });
  assertUnique(
    educationStages.map((stage) => stage.id),
    "Education IDs",
  );

  const stackGroups = list(content.stackGroups, "Technology groups", (value, label) => {
    const group = record(value, label);
    return {
      title: requiredText(group.title, `${label} title`, 120),
      phase: typeof group.phase === "number" &&
        Number.isFinite(group.phase) &&
        group.phase >= 0 &&
        group.phase <= 360
        ? group.phase
        : 0,
      technologies: list(group.technologies, `${label} technologies`, (value, name) => {
        const technology = record(value, name);
        const legacySlug =
          typeof technology.slug === "string"
            ? text(technology.slug, `${name} legacy icon slug`, 80)
            : "";
        return {
          name: requiredText(technology.name, `${name} name`, 80),
          logo: imageSource(
            technology.logo ??
              (legacySlug ? `/stack/${legacySlug}.svg` : ""),
            `${name} logo`,
          ),
        };
      }),
    };
  });
  if (stackGroups.length > 4) {
    throw new Error("The portfolio design supports up to four tech stack groups.");
  }

  const certificationFolders = list(
    content.certificationFolders,
    "Certificate folders",
    (value, label) => {
      const folder = record(value, label);
      const id = requiredText(folder.id, `${label} id`, 80);
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)) {
        throw new Error(`${label} id can only contain lowercase letters, numbers, and hyphens.`);
      }
      return {
        id,
        title: requiredText(folder.title, `${label} title`, 120),
        status: text(folder.status, `${label} status`, 120),
        description: text(folder.description, `${label} description`, 600),
        certificates: list(folder.certificates, `${label} certificates`, parseCertificate),
      };
    },
  );
  const folderIds = certificationFolders.map((folder) => folder.id);
  assertUnique(folderIds, "Certificate folder slugs");
  assertUnique(
    certificationFolders.flatMap((folder) =>
      folder.certificates.map((certificate) => certificate.id),
    ),
    "Certificate IDs",
  );
  if (
    certificationFolders.some((folder) =>
      folder.certificates.some(
        (certificate) => !certificate.title || !certificate.issuer,
      ),
    )
  ) {
    throw new Error("Every certificate needs a name and issuer before it can be published.");
  }

  return {
    displayName: requiredText(content.displayName, "Display name", 100),
    experienceGroups,
    educationStages,
    projects: projectsList,
    stackGroups,
    certificationFolders,
    contact: (() => {
      const contact = record(content.contact, "Contact");
      return {
        email: (() => {
          const email = requiredText(contact.email, "Contact email", 254);
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            throw new Error("Contact email must be a valid email address.");
          }
          return email;
        })(),
        phone: text(contact.phone, "Contact phone", 80),
        location: text(contact.location, "Contact location", 120),
        invitation: text(contact.invitation, "Contact invitation", 240),
        socialLinks: list(contact.socialLinks, "Social links", (value, label) => {
          const social = record(value, label);
          return {
            label: requiredText(social.label, `${label} label`, 80),
            href: httpUrl(social.href, `${label} URL`),
          };
        }),
      };
    })(),
  };
}

function supabaseCredentials() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  return url && key ? { url, key } : null;
}

export function isSupabaseConfigured() {
  return supabaseCredentials() !== null;
}

export async function getPortfolioContent(): Promise<PortfolioContent> {
  await connection();
  const credentials = supabaseCredentials();
  if (!credentials) return defaultPortfolioContent;

  const supabase = createClient(credentials.url, credentials.key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data, error } = await supabase
    .from("portfolio_content")
    .select("content")
    .eq("id", "default")
    .maybeSingle();

  if (error) {
    throw new Error(`Could not load portfolio content: ${error.message}`);
  }
  if (!data) return defaultPortfolioContent;
  return parsePortfolioContent(data.content);
}
