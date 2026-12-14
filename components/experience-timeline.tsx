"use client";

import {
  ArrowUpRight,
  Briefcase,
  Heart,
  MapPin,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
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

type ExperienceGroup = {
  id: string;
  title: string;
  emptyMessage?: string;
  experiences: Experience[];
};

const experienceGroups: ExperienceGroup[] = [
  {
    id: "employment",
    title: "Employment",
    emptyMessage: "No employment experience yet.",
    experiences: [],
  },
  {
    id: "freelance-contract",
    title: "Freelance & Contract",
    experiences: [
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
        id: "contract",
        category: "Contract",
        title: "Add contract role",
        organization: "Company or client",
        place: "Location or remote",
        dateRange: "Add date range",
        description:
          "Add the scope of the contract and the work you contributed.",
        Icon: Briefcase,
      },
      {
        id: "client-project",
        category: "Freelance project",
        title: "Add client project",
        organization: "Client or independent",
        place: "Location or remote",
        dateRange: "Add date range",
        description:
          "Summarize a project completed for a client or independently.",
        Icon: Briefcase,
      },
    ],
  },
  {
    id: "organizations-leadership",
    title: "Organizations & Leadership",
    experiences: [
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
        id: "community",
        category: "Community",
        title: "Add volunteer experience",
        organization: "Community organization",
        place: "Location or remote",
        dateRange: "Add date range",
        description: "Add a community, volunteer, or service role here.",
        Icon: Heart,
      },
      {
        id: "organization-role",
        category: "Organization",
        title: "Add organization role",
        organization: "Student organization or community group",
        place: "Campus or community",
        dateRange: "Add date range",
        description:
          "Describe your involvement and contributions to the organization.",
        Icon: Users,
      },
    ],
  },
];

const experiences = experienceGroups.flatMap((group) => group.experiences);
const initialVisiblePerGroup = 2;

export default function ExperienceTimeline({
  mode = "preview",
}: {
  mode?: "preview" | "full";
}) {
  const isFullPage = mode === "full";
  const shouldReduceMotion = useReducedMotion();
  const [selectedExperience, setSelectedExperience] =
    useState<Experience | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const visibleGroups = experienceGroups.map((group) => ({
    ...group,
    experiences: isFullPage
      ? group.experiences
      : group.experiences.slice(0, initialVisiblePerGroup),
  }));
  const visibleExperienceCount = visibleGroups.reduce(
    (count, group) => count + group.experiences.length,
    0,
  );
  const remainingCount = experiences.length - visibleExperienceCount;
  const Heading = isFullPage ? "h1" : "h2";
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
            <Heading className="next-section-title" id="next-section-title">
              Experience
            </Heading>
          </div>
          <p className="experience-intro">
            Experience, grouped by employment, freelance and contract work,
            and organizations and leadership.
          </p>
        </header>

        <div className="experience-count" aria-live="polite">
          <span>
            <strong>{experiences.length.toString().padStart(2, "0")}</strong>{" "}
            editable placeholders
          </span>
          <span>
            {visibleExperienceCount} shown
          </span>
        </div>

        <div
          className="experience-timeline"
          id="experience-list"
          aria-live="polite"
        >
          {visibleGroups.map((group) => (
            <section
              className="experience-group"
              key={group.id}
              aria-labelledby={`experience-group-${group.id}`}
            >
              <h3
                className="experience-group-title"
                id={`experience-group-${group.id}`}
              >
                {group.title}
              </h3>
              {group.experiences.length > 0 ? (
                <ol className="experience-list">
                  {group.experiences.map((experience) => {
                    const Icon = experience.Icon;
                    const index = experiences.findIndex(
                      (item) => item.id === experience.id,
                    );
                    const sequence = (index + 1).toString().padStart(2, "0");

                    return (
                      <motion.li
                        className="experience-item"
                        key={experience.id}
                        initial={
                          shouldReduceMotion ? false : { opacity: 0, y: 20 }
                        }
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.18 }}
                        transition={{
                          duration: shouldReduceMotion ? 0 : 0.45,
                          delay: shouldReduceMotion
                            ? 0
                            : Math.min(index, 3) * 0.06,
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
                              <span
                                className="experience-logo"
                                aria-hidden="true"
                              >
                                <Icon size={21} strokeWidth={1.6} />
                              </span>
                              <span className="experience-item-copy">
                                <span className="experience-category">
                                  {experience.category}
                                </span>
                                <span
                                  className="experience-item-title"
                                  role="heading"
                                  aria-level={4}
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
                                <MapPin
                                  size={14}
                                  strokeWidth={1.6}
                                  aria-hidden="true"
                                />
                                {experience.place}
                              </span>
                            </span>
                          </span>
                        </button>
                      </motion.li>
                    );
                  })}
                </ol>
              ) : (
                <p className="experience-empty">{group.emptyMessage}</p>
              )}
            </section>
          ))}
        </div>

        {!isFullPage && remainingCount > 0 && (
          <div className="experience-more">
            <span className="experience-more-note">
              {remainingCount} more placeholder
              {remainingCount === 1 ? "" : "s"} to explore
            </span>
            <Link
              className="experience-more-button"
              href="/experience"
            >
              View all ({experiences.length}) experiences
              <ArrowUpRight size={17} strokeWidth={1.7} aria-hidden="true" />
            </Link>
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
