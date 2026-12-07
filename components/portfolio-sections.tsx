import {
  ArrowUpRight,
  Compass,
  GraduationCap,
  Layers3,
  Mail,
  Orbit,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { portfolioContent } from "@/data/portfolio";
import ProjectCard from "@/components/project-card";
import Reveal from "@/components/reveal";

function SectionHeading({
  index,
  eyebrow,
  title,
  description,
}: {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="portfolio-section-heading">
      <p className="portfolio-section-index">
        <span>{index}</span>
        {eyebrow}
      </p>
      <h2>{title}</h2>
      {description && <p className="portfolio-section-description">{description}</p>}
    </div>
  );
}

export function AboutSection() {
  const { about, philosophy, direction } = portfolioContent.profile;

  return (
    <section className="portfolio-section about-section" id="about">
      <div className="page-container">
        <Reveal>
          <SectionHeading
            description="A little context about the person behind the code."
            eyebrow="A brief introduction"
            index="01"
            title="A developer in progress."
          />
        </Reveal>
        <div className="about-grid">
          <Reveal className="about-lead">
            <span className="about-mark" aria-hidden="true">
              K<span>.</span>
            </span>
            <p>{about}</p>
          </Reveal>
          <div className="about-notes">
            <Reveal className="about-note">
              <span className="about-note-icon">
                <Layers3 aria-hidden="true" size={17} />
              </span>
              <div>
                <h3>How I like to build</h3>
                <p>{philosophy}</p>
              </div>
            </Reveal>
            <Reveal className="about-note" delay={0.08}>
              <span className="about-note-icon">
                <Compass aria-hidden="true" size={17} />
              </span>
              <div>
                <h3>Where I&apos;m headed</h3>
                <p>{direction}</p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ProjectsSection() {
  return (
    <section className="portfolio-section projects-section" id="projects">
      <div className="page-container">
        <Reveal>
          <SectionHeading
            description="A small, considered selection. Project details will be added as they’re ready to share."
            eyebrow="Selected work"
            index="02"
            title="Made, tested, learned."
          />
        </Reveal>
        <div className="project-grid">
          {portfolioContent.projects.map((project, index) => (
            <Reveal
              className={`project-entry${project.featured ? " project-entry-featured" : ""}`}
              delay={index * 0.1}
              key={project.slug ?? `${project.title}-${index}`}
            >
              <ProjectCard index={index} project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SkillsSection() {
  return (
    <section className="portfolio-section skills-section" id="skills">
      <div className="page-container skills-layout">
        <Reveal>
          <SectionHeading
            description="Tools I use and concepts I’m building familiarity with. No scores, just a living list."
            eyebrow="Technical toolkit"
            index="03"
            title="Skills, still growing."
          />
        </Reveal>
        <div className="skills-list">
          {portfolioContent.skillGroups.map((group, index) => (
            <Reveal
              className="skill-row"
              delay={index * 0.04}
              key={group.category}
            >
              <h3>{group.category}</h3>
              <ul>
                {group.skills.length > 0 ? (
                  group.skills.map((skill) => <li key={skill}>{skill}</li>)
                ) : (
                  <li className="placeholder-chip">
                    [Add {group.category.toLowerCase()}]
                  </li>
                )}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function JourneySection() {
  return (
    <section className="portfolio-section journey-section" id="journey">
      <div className="page-container">
        <Reveal>
          <SectionHeading
            description="A record of learning, making, and taking part — not limited to job titles."
            eyebrow="Learning & contribution"
            index="04"
            title="The path so far."
          />
        </Reveal>
        <div className="journey-grid">
          <Reveal className="journey-panel education-panel">
            <div className="journey-panel-heading">
              <span className="journey-icon">
                <GraduationCap aria-hidden="true" size={18} />
              </span>
              <div>
                <p>Education</p>
                <h3>Learning the foundations.</h3>
              </div>
            </div>
            {portfolioContent.education.map((entry) => (
              <div className="education-entry" key={entry.institution}>
                <div className="education-meta">
                  <span>{entry.period}</span>
                  <span>{entry.institution}</span>
                </div>
                <h4>{entry.program}</h4>
                <p>{entry.detail}</p>
              </div>
            ))}
          </Reveal>
          <Reveal className="journey-panel experience-panel" delay={0.08}>
            <div className="journey-panel-heading">
              <span className="journey-icon">
                <Orbit aria-hidden="true" size={17} />
              </span>
              <div>
                <p>Experience & contributions</p>
                <h3>Many ways to grow.</h3>
              </div>
            </div>
            {portfolioContent.experience.length > 0 ? (
              <ul className="experience-list">
                {portfolioContent.experience.map((entry) => (
                  <li key={`${entry.title}-${entry.organization}`}>
                    <span className="experience-kind">{entry.kind}</span>
                    <h4>{entry.title}</h4>
                    <p className="experience-meta">
                      {entry.organization} · {entry.period}
                    </p>
                    <p>{entry.description}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="empty-note">
                [Add a relevant academic, personal, organizational, or
                professional experience.]
              </p>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function GrowthSection() {
  return (
    <section className="portfolio-section growth-section" id="growth">
      <div className="page-container growth-layout">
        <Reveal className="growth-intro">
          <SectionHeading
            description="A snapshot of what I’m exploring next. This list will change as I learn."
            eyebrow="On the learning curve"
            index="05"
            title="Currently exploring."
          />
          <span className="growth-decoration" aria-hidden="true">
            <Sparkles size={18} />
          </span>
        </Reveal>
        <Reveal className="growth-content">
          {portfolioContent.exploring.length > 0 ? (
            <ul className="exploring-list">
              {portfolioContent.exploring.map((topic) => (
                <li key={topic}>{topic}</li>
              ))}
            </ul>
          ) : (
            <p>[Add a technology, idea, or topic you’re learning.]</p>
          )}
        </Reveal>
      </div>
    </section>
  );
}

export function CredentialsSection() {
  return (
    <section className="portfolio-section credentials-section" id="credentials">
      <div className="page-container credentials-layout">
        <Reveal>
          <SectionHeading
            description="Only verifiable credentials belong here."
            eyebrow="Credentials"
            index="06"
            title="Certifications."
          />
        </Reveal>
        <Reveal className="credentials-content">
          {portfolioContent.certifications.length > 0 ? (
            <ul>
              {portfolioContent.certifications.map((certification) => (
                <li key={`${certification.name}-${certification.issuer}`}>
                  <h3>{certification.name}</h3>
                  <p>
                    {certification.issuer} · {certification.date}
                  </p>
                  {certification.credentialUrl && (
                    <a
                      href={certification.credentialUrl}
                      rel="noreferrer"
                      target="_blank"
                    >
                      Verify <ArrowUpRight aria-hidden="true" size={14} />
                    </a>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <p>[Add certification details when you have one to share.]</p>
          )}
        </Reveal>
      </div>
    </section>
  );
}

export function ContactSection() {
  const { contact } = portfolioContent;

  return (
    <section className="contact-section" id="contact">
      <div className="page-container contact-layout">
        <Reveal className="contact-copy">
          <p className="portfolio-section-index">
            <span>07</span>
            Find me here
          </p>
          <h2>Let&apos;s make<br />something meaningful.</h2>
          <p>{contact.introduction}</p>
        </Reveal>
        <Reveal className="contact-details" delay={0.1}>
          <span className="contact-icon">
            <Mail aria-hidden="true" size={18} />
          </span>
          {contact.email ? (
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          ) : (
            <span>[Add your preferred contact email]</span>
          )}
          {contact.links.map((link) => (
            <a
              href={link.href}
              key={link.label}
              rel="noreferrer"
              target="_blank"
            >
              {link.label} <ArrowUpRight aria-hidden="true" size={14} />
            </a>
          ))}
          <Link className="contact-play-link" href="/play">
            A little more about me <ArrowUpRight aria-hidden="true" size={14} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
