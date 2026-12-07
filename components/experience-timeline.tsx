"use client";

import {
  ArrowUpRight,
  Briefcase,
  Code2,
  GraduationCap,
  Heart,
  MapPin,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

type Experience = {
  id: string;
  category: string;
  title: string;
  organization: string;
  place: string;
  dateRange: string;
  description: string;
  Icon: LucideIcon;
};

const experiences: Experience[] = [
  {
    id: "internship",
    category: "Internship",
    title: "Add internship role",
    organization: "Company or organization",
    place: "Location or remote",
    dateRange: "Add date range",
    description:
      "Add a short summary of your responsibilities, contributions, and what you learned.",
    Icon: Briefcase,
  },
  {
    id: "organization",
    category: "Organization leadership",
    title: "Add leadership role",
    organization: "Student organization",
    place: "Campus or community",
    dateRange: "Add date range",
    description:
      "Add your role in the organization and the work you contributed.",
    Icon: Users,
  },
  {
    id: "personal-project",
    category: "Personal project",
    title: "Add project title",
    organization: "Independent or academic",
    place: "Location or remote",
    dateRange: "Add date range",
    description:
      "Describe what you made, your contribution, and its purpose.",
    Icon: Code2,
  },
  {
    id: "academic",
    category: "Academic experience",
    title: "Add academic experience",
    organization: "Institution or program",
    place: "Campus or community",
    dateRange: "Add date range",
    description:
      "Add relevant coursework, campus work, or an academic contribution.",
    Icon: GraduationCap,
  },
  {
    id: "freelance",
    category: "Freelance",
    title: "Add freelance role",
    organization: "Client or independent",
    place: "Location or remote",
    dateRange: "Add date range",
    description:
      "Describe the client work or independent contribution here.",
    Icon: Briefcase,
  },
  {
    id: "community",
    category: "Community",
    title: "Add volunteer experience",
    organization: "Community organization",
    place: "Location or remote",
    dateRange: "Add date range",
    description: "Add a community, volunteer, or service role here.",
    Icon: Heart,
  },
];

const initialVisibleCount = 4;

export default function ExperienceTimeline() {
  const shouldReduceMotion = useReducedMotion();
  const [showAll, setShowAll] = useState(false);
  const [selectedExperience, setSelectedExperience] =
    useState<Experience | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const visibleExperiences = showAll
    ? experiences
    : experiences.slice(0, initialVisibleCount);
  const remainingCount = experiences.length - initialVisibleCount;
  const selectedIndex = selectedExperience
    ? experiences.findIndex(
        (experience) => experience.id === selectedExperience.id,
      ) + 1
    : 0;

  const closeDetails = () => {
    const dialog = dialogRef.current;
    if (dialog?.open) dialog.close();
    setSelectedExperience(null);
  };

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (selectedExperience && !dialog.open) {
      dialog.showModal();
    } else if (!selectedExperience && dialog.open) {
      dialog.close();
    }
  }, [selectedExperience]);

  return (
    <>
      <div className="next-section-inner experience-section">
        <header className="experience-heading">
          <div>
            <p className="experience-eyebrow">Undergraduate experience log</p>
            <h2 className="next-section-title" id="next-section-title">
              Experience
            </h2>
          </div>
          <p className="experience-intro">
            A growing timeline of internships, campus involvement, and things
            made along the way.
          </p>
        </header>

        <div className="experience-count" aria-live="polite">
          <span>
            <strong>{experiences.length.toString().padStart(2, "0")}</strong>{" "}
            editable placeholders
          </span>
          <span>
            {showAll ? experiences.length : initialVisibleCount} shown
          </span>
        </div>

        <div className="experience-timeline">
          <ol className="experience-list" id="experience-list">
            {visibleExperiences.map((experience, index) => {
              const Icon = experience.Icon;
              const sequence = (index + 1).toString().padStart(2, "0");

              return (
                <motion.li
                  className="experience-item"
                  key={experience.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.18 }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.45,
                    delay: shouldReduceMotion ? 0 : Math.min(index, 3) * 0.06,
                    ease: "easeOut",
                  }}
                >
                  <button
                    className="experience-item-trigger"
                    type="button"
                    aria-label={`View details for ${experience.title}`}
                    onClick={() => setSelectedExperience(experience)}
                  >
                    <span className="experience-date">
                      <span className="experience-sequence">
                        {sequence} /{" "}
                        {experiences.length.toString().padStart(2, "0")}
                      </span>
                      <span className="experience-date-range">
                        {experience.dateRange}
                      </span>
                    </span>

                    <span className="experience-item-content">
                      <span className="experience-item-heading">
                        <span className="experience-logo" aria-hidden="true">
                          <Icon size={21} strokeWidth={1.6} />
                        </span>
                        <span className="experience-item-copy">
                          <span className="experience-category">
                            {experience.category}
                          </span>
                          <span
                            className="experience-item-title"
                            role="heading"
                            aria-level={3}
                          >
                            {experience.title}
                          </span>
                          <span className="experience-organization">
                            {experience.organization}
                          </span>
                        </span>
                        <ArrowUpRight
                          className="experience-open-icon"
                          size={20}
                          strokeWidth={1.6}
                          aria-hidden="true"
                        />
                      </span>
                      <span className="experience-item-footer">
                        <span className="experience-description">
                          {experience.description}
                        </span>
                        <span className="experience-place">
                          <MapPin size={14} strokeWidth={1.6} aria-hidden="true" />
                          {experience.place}
                        </span>
                      </span>
                    </span>
                  </button>
                </motion.li>
              );
            })}
          </ol>
        </div>

        {remainingCount > 0 && (
          <div className="experience-more">
            <span className="experience-more-note">
              {showAll
                ? "You are viewing the full placeholder timeline."
                : `${remainingCount} more placeholder${remainingCount === 1 ? "" : "s"} to explore`}
            </span>
            <button
              className="experience-more-button"
              type="button"
              aria-expanded={showAll}
              aria-controls="experience-list"
              onClick={() => setShowAll((isShowingAll) => !isShowingAll)}
            >
              {showAll ? "Show fewer" : `View ${remainingCount} more`}
              <ArrowUpRight
                className={showAll ? "is-rotated" : ""}
                size={17}
                strokeWidth={1.7}
                aria-hidden="true"
              />
            </button>
          </div>
        )}
      </div>

      <dialog
        className="experience-dialog"
        ref={dialogRef}
        aria-labelledby="experience-dialog-title"
        aria-describedby="experience-dialog-description"
        onCancel={(event) => {
          event.preventDefault();
          closeDetails();
        }}
        onClose={() => setSelectedExperience(null)}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            closeDetails();
          }
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closeDetails();
          }
        }}
      >
        {selectedExperience && (
          <article className="experience-dialog-content">
            <div className="experience-dialog-topline">
              <span>
                Experience {selectedIndex.toString().padStart(2, "0")} /{" "}
                {experiences.length.toString().padStart(2, "0")}
              </span>
              <button
                className="experience-dialog-close"
                type="button"
                aria-label="Close experience details"
                onClick={closeDetails}
              >
                <X size={19} strokeWidth={1.7} aria-hidden="true" />
                <span>Close</span>
              </button>
            </div>

            <p className="experience-category">
              {selectedExperience.category}
            </p>
            <h2
              className="experience-dialog-title"
              id="experience-dialog-title"
            >
              {selectedExperience.title}
            </h2>
            <p className="experience-dialog-organization">
              {selectedExperience.organization}
            </p>

            <div className="experience-dialog-meta">
              <div>
                <span>Date range</span>
                <p>{selectedExperience.dateRange}</p>
              </div>
              <div>
                <span>Place</span>
                <p>{selectedExperience.place}</p>
              </div>
            </div>

            <p
              className="experience-dialog-description"
              id="experience-dialog-description"
            >
              {selectedExperience.description}
            </p>
            <p className="experience-dialog-placeholder">
              Placeholder content - replace with your details when ready.
            </p>
          </article>
        )}
      </dialog>
    </>
  );
}
