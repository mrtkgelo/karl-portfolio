import Image from "next/image";
import { ArrowUpRight, Image as ImageIcon } from "lucide-react";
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
  return (
    <motion.article
      className={`project-card${isPlaceholder ? " project-card--placeholder" : ""}`}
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
        <span className="project-card-image">
          {project.image ? (
            <Image
              src={project.image}
              alt=""
              fill
              sizes="(max-width: 760px) 100vw, 50vw"
              unoptimized
            />
          ) : (
            <span className="project-card-image-empty" aria-hidden="true">
              <ImageIcon size={28} strokeWidth={1.3} />
              <span>
                {isPlaceholder ? "Project coming soon" : "Screenshot coming soon"}
              </span>
            </span>
          )}
          <span className="project-card-image-overlay" aria-hidden="true" />
        </span>

        <span className="project-card-body">
          <span className="project-card-title-row">
            <span className="project-card-title" role="heading" aria-level={3}>
              {projectTitle}
            </span>
            <span className="project-card-open" aria-hidden="true">
              <ArrowUpRight size={18} strokeWidth={1.7} />
            </span>
          </span>
        </span>
      </button>
    </motion.article>
  );
}