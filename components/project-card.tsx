import { ArrowUpRight, Layers3 } from "lucide-react";
import { getProjectTitle, type Project } from "@/data/portfolio";
import { motion, useReducedMotion } from "motion/react";

type ProjectCardProps = {
  project: Project;
  index: number;
  onSelect: (project: Project) => void;
};

export default function ProjectCard({
  project,
  index,
  onSelect,
}: ProjectCardProps) {
  const shouldReduceMotion = useReducedMotion();
  const projectTitle = getProjectTitle(project, index);
  const isPlaceholder = project.isPlaceholder === true;
  const technologies = project.technologies ?? [];

  return (
    <motion.article
      className={`project-card${project.featured ? " project-card--featured" : ""}${isPlaceholder ? " project-card--placeholder" : ""}`}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.5,
        delay: shouldReduceMotion ? 0 : Math.min(index, 3) * 0.08,
        ease: "easeOut",
      }}
    >
      <button
        className="project-card-trigger"
        type="button"
        aria-label={`View details for ${projectTitle}`}
        onClick={() => onSelect(project)}
      >
        <span className="project-card-artwork" aria-hidden="true">
          <span className="project-artwork-orbit project-artwork-orbit--one" />
          <span className="project-artwork-orbit project-artwork-orbit--two" />
          <span className="project-artwork-window">
            <span className="project-artwork-window-top">
              <span className="project-artwork-dots">
                <i />
                <i />
                <i />
              </span>
              <span>{project.previewUrl ?? "Project preview"}</span>
              <ArrowUpRight size={14} strokeWidth={1.7} />
            </span>
            <span className="project-artwork-content">
              <span className="project-artwork-kicker">
                {project.category ?? "Coming soon"}
              </span>
              <span className="project-artwork-heading">
                {project.previewHeading ?? "A new project"}
                <span>.</span>
              </span>
              <span className="project-artwork-rule" />
              <span className="project-artwork-caption">
                {project.year ?? "Details coming soon"}
              </span>
            </span>
          </span>
          <span className="project-artwork-label">
            <Layers3 size={13} strokeWidth={1.6} />
            {isPlaceholder ? "COMING SOON" : "PROJECT PREVIEW"}
          </span>
        </span>

        <span className="project-card-body">
          <span className="project-card-meta">
            <span>{project.category ?? "Coming soon"}</span>
            <span>{project.year ?? "—"}</span>
          </span>
          <span className="project-card-title-row">
            <span className="project-card-title" role="heading" aria-level={3}>
              {projectTitle}
            </span>
            <span className="project-card-open" aria-hidden="true">
              <ArrowUpRight size={18} strokeWidth={1.7} />
            </span>
          </span>
          <span className="project-card-description">
            {project.description ?? "Project details will be added soon."}
          </span>
          {technologies.length > 0 && (
            <span className="project-card-tags" aria-label="Technologies">
              {technologies.slice(0, 4).map((technology) => (
                <span className="project-tag" key={technology}>
                  {technology}
                </span>
              ))}
            </span>
          )}
        </span>
      </button>
    </motion.article>
  );
}