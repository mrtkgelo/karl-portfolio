import type { Metadata } from "next";
import { X } from "lucide-react";
import Link from "next/link";
import ProjectsSection from "@/components/projects-section";

export const metadata: Metadata = {
  title: "Projects | KARL — Developer Portfolio",
  description: "Explore selected projects by Karl Marteja.",
};

export default function ProjectsPage() {
  return (
    <main className="project-page">
      <div className="project-page-toolbar">
        <Link
          className="project-page-back"
          href="/#projects"
          aria-label="Back to portfolio projects"
        >
          <X size={19} strokeWidth={1.7} aria-hidden="true" />
          <span>Back</span>
        </Link>
      </div>
      <ProjectsSection mode="full" />
    </main>
  );
}
