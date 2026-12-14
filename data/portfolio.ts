export type Project = {
  slug: string;
  title?: string;
  category?: string;
  date?: string;
  image?: string;
  description?: string;
  technologies?: string[];
  githubUrl?: string | null;
  liveUrl?: string | null;
  featured?: boolean;
  isPlaceholder?: boolean;
};

export function getProjectTitle(project: Project, index: number) {
  return project.title ?? `Project ${String(index + 1).padStart(2, "0")}`;
}

export const projects: Project[] = [
  {
    slug: "mctbs-laravel",
    title: "MCTBS — Transient Booking System",
    category: "Booking management",
    date: "2026",
    description:
      "A Laravel-based system for managing guest reservations, payments, check-ins, check-outs, and accommodations. MCTBS is a group project in active development, bringing booking and accommodation workflows together in one system.",
    technologies: ["Laravel 12", "PHP 8.2", "Livewire", "MySQL", "Vite"],
    githubUrl: "https://github.com/mrtk-gelo/mctbs-laravel",
    liveUrl: "https://mctbs.up.railway.app",
    featured: true,
  },
  {
    slug: "kakaywan-ai",
    title: "Kakaywán AI — Kordi",
    category: "AI · Environmental literacy",
    date: "2026",
    description:
      "An environmental-awareness chatbot helping people find information about Baguio City's environment and climate action. Kordi uses local BM25 keyword retrieval and deterministic rules to match questions with curated sources. It returns stored answers and falls back when evidence is insufficient.",
    technologies: ["Python", "BM25", "HTML", "CSS", "JavaScript"],
    githubUrl: "https://github.com/kakaywan-ai/kakaywan-ai",
    liveUrl: null,
    featured: true,
  },
  ...Array.from({ length: 3 }, (_, index): Project => ({
    slug: `project-slot-${String(index + 3).padStart(2, "0")}`,
    isPlaceholder: true,
  })),
];
