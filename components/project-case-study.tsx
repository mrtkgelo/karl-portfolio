import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Code2,
} from "lucide-react";
import { portfolioContent } from "@/data/portfolio";
import type { Project, ProjectImage } from "@/data/portfolio";
import Reveal from "@/components/reveal";

type CaseStudyBlock = {
  title: string;
  text?: string | null;
  items?: string[];
};

const statusLabels: Record<Project["status"], string> = {
  placeholder: "Details to come",
  "in-progress": "In progress",
  complete: "Complete",
};

function ProjectVisual({
  image,
  title,
  className = "",
}: {
  image: ProjectImage | null;
  title: string;
  className?: string;
}) {
  return (
    <div className={`case-visual ${className}`}>
      {image ? (
        <Image
          alt={image.alt}
          className="case-visual-image"
          fill
          sizes="(max-width: 760px) 100vw, 1120px"
          src={image.src}
        />
      ) : (
        <div className="case-visual-placeholder">
          <span className="case-visual-index">PROJECT / VISUAL</span>
          <div className="case-visual-mark" aria-hidden="true">
            <Code2 size={30} strokeWidth={1.2} />
          </div>
          <span className="case-visual-caption">
            {title.startsWith("[") ? "Project visuals will go here" : title}
          </span>
        </div>
      )}
    </div>
  );
}

function CaseStudySection({
  index,
  title,
  text,
  items,
}: CaseStudyBlock & { index: number }) {
  return (
    <section className="case-study-section">
      <div className="case-study-section-heading">
        <span>{String(index).padStart(2, "0")}</span>
        <h2>{title}</h2>
      </div>
      <div className="case-study-section-body">
        {text && <p>{text}</p>}
        {items && items.filter((item) => item.trim()).length > 0 && (
          <ul>
            {items.filter((item) => item.trim()).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

export default function ProjectCaseStudy({ project }: { project: Project }) {
  const { caseStudy } = project;
  const blocks: CaseStudyBlock[] = [
    { title: "Overview", text: caseStudy.overview ?? project.description },
    { title: "Problem & motivation", text: caseStudy.motivation },
    { title: "Objectives", items: caseStudy.objectives },
    {
      title: "Role & contributions",
      text: project.role,
      items: caseStudy.contributions,
    },
    { title: "Design & architecture", text: caseStudy.designArchitecture },
    { title: "Implementation", text: caseStudy.implementation },
    { title: "Challenges", text: caseStudy.challenges },
    { title: "Solutions", items: caseStudy.solutions },
    { title: "Results", text: caseStudy.results },
    { title: "Lessons learned", items: caseStudy.lessonsLearned },
  ];
  const visibleBlocks = blocks.filter(
    (block) =>
      Boolean(block.text?.trim()) ||
      Boolean(block.items?.some((item) => item.trim())),
  );
  const projects = portfolioContent.projects.filter(
    (entry): entry is Project & { slug: string } => Boolean(entry.slug),
  );
  const projectIndex = projects.findIndex((entry) => entry.slug === project.slug);
  const previousProject = projectIndex > 0 ? projects[projectIndex - 1] : null;
  const nextProject =
    projectIndex >= 0 && projectIndex < projects.length - 1
      ? projects[projectIndex + 1]
      : null;

  return (
    <main className="case-study-page">
      <div className="page-container">
        <nav aria-label="Breadcrumb" className="case-breadcrumb">
          <Link href="/#projects">
            <ArrowLeft aria-hidden="true" size={14} />
            Projects
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{project.title}</span>
        </nav>

        <header className="case-study-hero">
          <Reveal className="case-study-intro">
            <div className="case-study-overline">
              <span>{project.category}</span>
              <span className="case-study-status">
                <span />
                {statusLabels[project.status]}
              </span>
            </div>
            <h1>{project.title}</h1>
            <p className="case-study-summary">{project.summary}</p>
            {(project.role || project.timeline) && (
              <dl className="case-study-meta">
                {project.role && (
                  <div>
                    <dt>Role</dt>
                    <dd>{project.role}</dd>
                  </div>
                )}
                {project.timeline && (
                  <div>
                    <dt>Timeline</dt>
                    <dd>{project.timeline}</dd>
                  </div>
                )}
              </dl>
            )}
            {project.technologies.length > 0 && (
              <ul aria-label="Technologies used" className="case-tech-list">
                {project.technologies.map((technology) => (
                  <li key={technology}>{technology}</li>
                ))}
              </ul>
            )}
            {(project.repositoryUrl || project.liveUrl) && (
              <div className="case-study-links">
                {project.repositoryUrl && (
                  <a
                    href={project.repositoryUrl}
                    rel="noreferrer"
                    target="_blank"
                  >
                    Repository <ArrowUpRight aria-hidden="true" size={14} />
                  </a>
                )}
                {project.liveUrl && (
                  <a href={project.liveUrl} rel="noreferrer" target="_blank">
                    Live demo <ArrowUpRight aria-hidden="true" size={14} />
                  </a>
                )}
              </div>
            )}
          </Reveal>

          <Reveal className="case-hero-visual" delay={0.08}>
            <ProjectVisual
              className="case-hero-image"
              image={project.thumbnail}
              title={project.title}
            />
          </Reveal>
        </header>

        {visibleBlocks.length > 0 || caseStudy.gallery.length > 0 ? (
          <article
            aria-label={`${project.title} case study`}
            className="case-study-content"
          >
            {visibleBlocks.map((block, index) => (
              <Reveal key={block.title}>
                <CaseStudySection index={index + 1} {...block} />
              </Reveal>
            ))}
            {caseStudy.gallery.length > 0 && (
              <section className="case-gallery-section">
                <div className="case-study-section-heading">
                  <span>
                    {String(visibleBlocks.length + 1).padStart(2, "0")}
                  </span>
                  <h2>Selected visuals</h2>
                </div>
                <div className="case-gallery-grid">
                  {caseStudy.gallery.map((image, index) => (
                    <figure
                      className={`case-gallery-item${index === 0 ? " case-gallery-item-featured" : ""}`}
                      key={image.src}
                    >
                      <ProjectVisual
                        className={index === 0 ? "case-gallery-featured" : ""}
                        image={image}
                        title={image.caption ?? project.title}
                      />
                      {image.caption && <figcaption>{image.caption}</figcaption>}
                    </figure>
                  ))}
                </div>
              </section>
            )}
          </article>
        ) : (
          <Reveal className="case-study-empty">
            <span className="case-study-empty-index">CASE STUDY / IN PROGRESS</span>
            <h2>The project story will take shape here.</h2>
            <p>
              Add confirmed details to this project&apos;s case-study fields in
              the local portfolio data. Empty sections stay hidden until
              there&apos;s something real to share.
            </p>
          </Reveal>
        )}

        <nav aria-label="Project navigation" className="case-project-nav">
          <Link className="case-all-projects" href="/#projects">
            <ArrowLeft aria-hidden="true" size={14} />
            All projects
          </Link>
          {previousProject && (
            <Link href={`/projects/${previousProject.slug}`}>
              <span>Previous project</span>
              {previousProject.title}
            </Link>
          )}
          {nextProject && (
            <Link href={`/projects/${nextProject.slug}`}>
              <span>Next project</span>
              {nextProject.title}
              <ArrowRight aria-hidden="true" size={14} />
            </Link>
          )}
        </nav>
      </div>
      <footer className="site-footer page-container case-study-footer">
        <span>© {portfolioContent.profile.name}</span>
        <Link href="/play">
          Kairo.Hues <ArrowUpRight aria-hidden="true" size={13} />
        </Link>
      </footer>
    </main>
  );
}
