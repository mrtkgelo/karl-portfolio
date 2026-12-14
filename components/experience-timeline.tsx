"use client";

import Image from "next/image";
import {
  ArrowUpRight,
  Briefcase,
  Heart,
  MapPin,
  Users,
  X,
} from "lucide-react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type {
  Experience,
  ExperienceGroup,
} from "@/lib/portfolio-content";

function getExperienceIcon(category: string) {
  const normalizedCategory = category.toLowerCase();
  if (normalizedCategory.includes("community") || normalizedCategory.includes("volunteer")) {
    return Heart;
  }
  if (normalizedCategory.includes("organization") || normalizedCategory.includes("leadership")) {
    return Users;
  }
  return Briefcase;
}

const initialVisiblePerGroup = 2;

export default function ExperienceTimeline({
  mode = "preview",
  experienceGroups,
}: {
  mode?: "preview" | "full";
  experienceGroups: ExperienceGroup[];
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
  const experiences = experienceGroups.flatMap((group) => group.experiences);
  const remainingCount = experiences.length - visibleExperienceCount;
  const Heading = isFullPage ? "h1" : "h2";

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
            <Heading className="next-section-title" id="next-section-title">
              Experience
            </Heading>
          </div>
        </header>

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
                    const Icon = getExperienceIcon(experience.category);
                    const index = experiences.findIndex(
                      (item) => item.id === experience.id,
                    );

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
                            <span className="experience-date-range">
                              {experience.dateRange}
                            </span>
                          </span>

                          <span className="experience-item-content">
                            <span className="experience-item-heading">
                              <span className="experience-logo">
                                {experience.logo ? (
                                  <Image
                                    src={experience.logo}
                                    alt={`${experience.organization} logo`}
                                    width={34}
                                    height={34}
                                    unoptimized
                                  />
                                ) : (
                                  <Icon size={21} strokeWidth={1.6} aria-hidden="true" />
                                )}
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
            <Link
              className="experience-more-button"
              href="/experience"
            >
              View all experience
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
              <span>Experience</span>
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
