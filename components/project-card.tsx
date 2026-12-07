import Image from "next/image";
import Link from "next/link";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Code2,
} from "lucide-react";
import type { Project } from "@/data/portfolio";

type ProjectCardProps = {
  project: Project;
  index: number;
};

const statusLabels: Record<Project["status"], string> = {
  placeholder: "Details to come",
  "in-progress": "In progress",
  complete: "Complete",
};

export default function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <article
      className={`project-card${project.featured ? " project-card-featured" : ""}`}
    >
      <div className="project-preview">
        {project.thumbnail ? (
          <Image
            alt={project.thumbnail.alt}
            className="project-preview-image"
            fill
            sizes="(max-width: 760px) 100vw, 60vw"
            src={project.thumbnail.src}
          />
        ) : (
          <div className="project-preview-empty">
            <span className="project-preview-index">
              PROJECT / {String(index + 1).padStart(2, "0")}
            </span>
            <div className="project-preview-mark" aria-hidden="true">
              <Code2 size={28} strokeWidth={1.2} />
            </div>
            <span className="project-preview-caption">
              Project preview will appear here
            </span>
          </div>
        )}
        <span className="project-category">{project.category}</span>
        <span className="project-status">
          <span />
          {statusLabels[project.status]}
        </span>
      </div>

      <div className="project-card-content">
        <div className="project-heading-row">
          <div>
            <p className="project-eyebrow">
              {project.status === "placeholder"
                ? "Case-study template"
                : project.featured
                  ? "Featured project"
                  : "Selected project"}
            </p>
            <h3>{project.title}</h3>
          </div>
          <ArrowDownRight
            aria-hidden="true"
            className="project-heading-arrow"
            size={20}
          />
        </div>
        <p className="project-description">{project.summary}</p>
        <ul aria-label="Technologies" className="project-technologies">
          {project.technologies.length > 0 ? (
            project.technologies.map((technology) => (
              <li key={technology}>{technology}</li>
            ))
          ) : (
            <li>[Add technologies]</li>
          )}
        </ul>
        <div className="project-links">
          {project.repositoryUrl ? (
            <a href={project.repositoryUrl} rel="noreferrer" target="_blank">
              Repository <ArrowUpRight aria-hidden="true" size={14} />
            </a>
          ) : (
            <span>[Add project repository URL]</span>
          )}
          {project.liveUrl ? (
            <a href={project.liveUrl} rel="noreferrer" target="_blank">
              Live preview <ArrowUpRight aria-hidden="true" size={14} />
            </a>
          ) : (
            <span>[Add live preview URL]</span>
          )}
        </div>
        {project.slug && (
          <Link
            className="project-detail-link"
            href={`/projects/${project.slug}`}
          >
            {project.status === "placeholder"
              ? "Open case-study template"
              : "Read case study"}
            <ArrowRight aria-hidden="true" size={14} />
          </Link>
        )}
      </div>
    </article>
  );
}
