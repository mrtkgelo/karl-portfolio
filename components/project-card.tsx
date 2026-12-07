import Image from "next/image";
import { ArrowDownRight, ArrowUpRight, Code2 } from "lucide-react";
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
    <article className={`project-card${index === 0 ? " project-card-featured" : ""}`}>
      <div className="project-preview">
        {project.previewImage ? (
          <Image
            alt={project.previewImage.alt}
            className="project-preview-image"
            fill
            sizes="(max-width: 760px) 100vw, 60vw"
            src={project.previewImage.src}
            unoptimized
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
            <p className="project-eyebrow">Featured project</p>
            <h3>{project.name}</h3>
          </div>
          <ArrowDownRight
            aria-hidden="true"
            className="project-heading-arrow"
            size={20}
          />
        </div>
        <p className="project-description">{project.description}</p>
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
          {project.previewUrl ? (
            <a href={project.previewUrl} rel="noreferrer" target="_blank">
              Live preview <ArrowUpRight aria-hidden="true" size={14} />
            </a>
          ) : (
            <span>[Add live preview URL]</span>
          )}
        </div>
        {project.details && (
          <details className="project-details">
            <summary>{project.details.title}</summary>
            <div>
              {project.details.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </details>
        )}
      </div>
    </article>
  );
}
