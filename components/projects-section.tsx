"use client";

import { ArrowRight, ArrowUpRight, Github, X } from "lucide-react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import ProjectCard from "@/components/project-card";
import {
  getProjectTitle,
  projects,
  type Project,
} from "@/data/portfolio";

const previewLimit = 5;

export default function ProjectsSection({
  mode = "preview",
}: {
  mode?: "preview" | "full";
}) {
  const isFullPage = mode === "full";
  const shouldReduceMotion = useReducedMotion();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const visibleProjects = isFullPage ? projects : projects.slice(0, previewLimit);
  const remainingCount = projects.length - visibleProjects.length;
  const selectedProjectIndex = selectedProject
    ? projects.indexOf(selectedProject)
    : -1;
  const selectedProjectTitle = selectedProject
    ? getProjectTitle(selectedProject, selectedProjectIndex)
    : undefined;
  const Heading = isFullPage ? "h1" : "h2";

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && selectedProject && !dialog.open) dialog.showModal();
  }, [selectedProject]);

  const closeDetails = () => setSelectedProject(null);

  return (
    <>
      <section
        className="project-section"
        id={isFullPage ? undefined : "projects"}
        aria-labelledby="projects-title"
      >
        <div className="project-section-inner">
          <header className="project-heading">
            <div>
              <p className="project-eyebrow">A few things I&apos;ve been building</p>
              <Heading className="project-section-title" id="projects-title">
                Selected work<span>.</span>
              </Heading>
            </div>
            <p className="project-intro">
              A closer look at the ideas, interfaces, and details behind each
              project.
            </p>
          </header>

          <div className="project-count" aria-live="polite">
            <span>
              <strong>{projects.length.toString().padStart(2, "0")}</strong>{" "}
              {projects.length === 1 ? "project" : "projects"}
            </span>
            <span>PROJECT INDEX</span>
          </div>

          {visibleProjects.length > 0 ? (
            <div
              className={`project-grid${visibleProjects.length === 1 ? " project-grid--single" : ""}`}
            >
              {visibleProjects.map((project, index) => (
                <ProjectCard
                  index={index}
                  key={project.slug}
                  project={project}
                  onSelect={setSelectedProject}
                />
              ))}
            </div>
          ) : (
            <div className="project-empty">
              <span className="project-empty-index">01 — 00</span>
              <p>The next good idea starts here.</p>
              <span>New work is on its way.</span>
            </div>
          )}

          {!isFullPage && (
            <div className="project-more">
              <span>
                {remainingCount > 0
                  ? `${remainingCount} more ${remainingCount === 1 ? "project" : "projects"} to explore`
                  : "A growing collection of work"}
              </span>
              <Link className="project-more-link" href="/projects">
                {remainingCount > 0
                  ? `View ${remainingCount} more ${remainingCount === 1 ? "project" : "projects"}`
                  : `View all projects (${projects.length.toString().padStart(2, "0")})`}
                <ArrowRight size={17} strokeWidth={1.7} aria-hidden="true" />
              </Link>
            </div>
          )}
        </div>
      </section>

      <dialog
        className="project-dialog"
        ref={dialogRef}
        aria-label={
          selectedProjectTitle
            ? `${selectedProjectTitle} project details`
            : undefined
        }
        onCancel={(event) => {
          event.preventDefault();
          closeDetails();
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            closeDetails();
          }
        }}
        onClose={() => setSelectedProject(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeDetails();
        }}
      >
        <AnimatePresence
          onExitComplete={() => {
            if (dialogRef.current?.open) dialogRef.current.close();
          }}
        >
          {selectedProject && (
            <motion.article
              className="project-dialog-content"
              key={selectedProject.slug}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.22 }}
            >
              <div className="project-dialog-topline">
                <span>
                  PROJECT {selectedProjectIndex + 1} /{" "}
                  {projects.length.toString().padStart(2, "0")}
                </span>
                <button
                  className="project-dialog-close"
                  type="button"
                  aria-label="Close project details"
                  onClick={closeDetails}
                >
                  <X size={18} strokeWidth={1.7} aria-hidden="true" />
                  <span>Close</span>
                </button>
              </div>

              <p className="project-dialog-category">
                {selectedProject.category ?? "Project placeholder"}{" "}
                <span>·</span> {selectedProject.year ?? "Coming soon"}
              </p>
              <h2 className="project-dialog-title">
                {selectedProjectTitle}
              </h2>
              <p className="project-dialog-description">
                {selectedProject.description ??
                  "Project details will be added soon."}
              </p>
              {selectedProject.details && (
                <p className="project-dialog-details">
                  {selectedProject.details}
                </p>
              )}

              {(selectedProject.technologies?.length ?? 0) > 0 && (
                <div className="project-dialog-tech">
                  <span>BUILT WITH</span>
                  <div>
                    {selectedProject.technologies?.map((technology) => (
                      <span className="project-tag" key={technology}>
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="project-dialog-actions">
                {selectedProject.githubUrl ? (
                  <a
                    className="project-action project-action--primary"
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Github size={17} strokeWidth={1.8} aria-hidden="true" />
                    View on GitHub
                    <ArrowUpRight
                      size={15}
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </a>
                ) : (
                  <button
                    className="project-action"
                    type="button"
                    disabled
                  >
                    Repository not available
                  </button>
                )}
                {selectedProject.liveUrl ? (
                  <a
                    className="project-action"
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View live project
                    <ArrowUpRight
                      size={15}
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </a>
                ) : (
                  <button className="project-action" type="button" disabled>
                    Live site not available
                  </button>
                )}
              </div>
            </motion.article>
          )}
        </AnimatePresence>
      </dialog>
    </>
  );
}
