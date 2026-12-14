"use client";

import Image from "next/image";
import {
  Briefcase,
  Heart,
  MapPin,
  Users,
  type LucideIcon,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useRef, useState, type KeyboardEvent } from "react";

type Experience = {
  id: string;
  category: string;
  title: string;
  organization: string;
  place: string;
  dateRange: string;
  description: string;
  logo?: string;
  Icon?: LucideIcon;
};

type ExperienceGroup = {
  id: string;
  title: string;
  emptyMessage: string;
  experiences: Experience[];
};

const defaultExperienceGroups: ExperienceGroup[] = [
  {
    id: "professional",
    title: "Professional",
    emptyMessage: "Professional experience will appear here.",
    experiences: [],
  },
  {
    id: "freelance",
    title: "Freelance",
    emptyMessage: "Freelance experience will appear here.",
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
    id: "leadership",
    title: "Leadership",
    emptyMessage: "Leadership experience will appear here.",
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

const experienceTabDefinitions = [
  {
    id: "professional",
    title: "Professional",
    emptyMessage: "Professional experience will appear here.",
  },
  {
    id: "freelance",
    title: "Freelance",
    emptyMessage: "Freelance experience will appear here.",
  },
  {
    id: "leadership",
    title: "Leadership",
    emptyMessage: "Leadership experience will appear here.",
  },
] as const;

function getExperienceTabId(group: ExperienceGroup) {
  const identifier = `${group.id} ${group.title}`.toLowerCase();

  if (/leadership|organization|community|volunteer/.test(identifier)) {
    return "leadership";
  }
  if (/freelance|contract/.test(identifier)) {
    return "freelance";
  }
  return "professional";
}

function createExperienceTabs(sourceGroups: ExperienceGroup[]) {
  return experienceTabDefinitions.map((tab) => {
    const matchingGroups = sourceGroups.filter(
      (group) => getExperienceTabId(group) === tab.id,
    );

    return {
      ...tab,
      emptyMessage: matchingGroups[0]?.emptyMessage ?? tab.emptyMessage,
      experiences: matchingGroups.flatMap((group) => group.experiences),
    };
  });
}

function getExperienceIcon(experience: Experience): LucideIcon {
  if (experience.Icon) return experience.Icon;

  const normalizedCategory = experience.category.toLowerCase();
  if (
    normalizedCategory.includes("community") ||
    normalizedCategory.includes("volunteer")
  ) {
    return Heart;
  }
  if (
    normalizedCategory.includes("organization") ||
    normalizedCategory.includes("leadership")
  ) {
    return Users;
  }
  return Briefcase;
}

export default function ExperienceTimeline({
  mode = "preview",
  experienceGroups: suppliedExperienceGroups,
}: {
  mode?: "preview" | "full";
  experienceGroups?: ExperienceGroup[];
}) {
  const isFullPage = mode === "full";
  const shouldReduceMotion = useReducedMotion();
  const groups = createExperienceTabs(
    suppliedExperienceGroups ?? defaultExperienceGroups,
  );
  const [activeGroupId, setActiveGroupId] = useState(groups[0].id);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const activeGroup =
    groups.find((group) => group.id === activeGroupId) ?? groups[0];
  const Heading = isFullPage ? "h1" : "h2";

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let nextIndex: number | undefined;

    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % groups.length;
    }
    if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + groups.length) % groups.length;
    }
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = groups.length - 1;

    if (nextIndex !== undefined) {
      event.preventDefault();
      setActiveGroupId(groups[nextIndex].id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <div className="next-section-inner experience-section">
      <header className="experience-heading">
        <div>
          <p className="experience-eyebrow">Undergraduate experience log</p>
          <Heading className="next-section-title" id="next-section-title">
            Experience
          </Heading>
        </div>
        <p className="experience-intro">
          A timeline of professional, freelance, and leadership experience.
        </p>
      </header>

      <div
        className="experience-tabs"
        role="tablist"
        aria-label="Experience type"
      >
        {groups.map((group, index) => {
          const isActive = group.id === activeGroupId;

          return (
            <button
              aria-controls={`experience-panel-${group.id}`}
              aria-selected={isActive}
              className="experience-tab"
              id={`experience-tab-${group.id}`}
              key={group.id}
              onClick={() => setActiveGroupId(group.id)}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
              ref={(element) => {
                tabRefs.current[index] = element;
              }}
              role="tab"
              tabIndex={isActive ? 0 : -1}
              type="button"
            >
              {group.title}
            </button>
          );
        })}
      </div>

      <section
        aria-labelledby={`experience-tab-${activeGroup.id}`}
        className="experience-timeline"
        id={`experience-panel-${activeGroup.id}`}
        role="tabpanel"
        tabIndex={0}
      >
        {activeGroup.experiences.length > 0 ? (
          <ol className="experience-list">
            {activeGroup.experiences.map((experience, index) => {
              const Icon = getExperienceIcon(experience);

              return (
                <motion.li
                  className="experience-item"
                  key={experience.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.5,
                    delay: shouldReduceMotion ? 0 : Math.min(index, 3) * 0.08,
                    ease: "easeOut",
                  }}
                >
                  <time className="experience-date">
                    {experience.dateRange}
                  </time>
                  <span className="experience-marker" aria-hidden="true" />
                  <article className="experience-entry">
                    <header className="experience-entry-header">
                      <span className="experience-logo" aria-hidden="true">
                        {experience.logo ? (
                          <Image
                            src={experience.logo}
                            alt=""
                            width={34}
                            height={34}
                            unoptimized
                          />
                        ) : (
                          <Icon size={21} strokeWidth={1.6} />
                        )}
                      </span>
                      <span className="experience-entry-organization">
                        <span className="experience-category">
                          {experience.category}
                        </span>
                        <span className="experience-organization">
                          {experience.organization}
                        </span>
                      </span>
                      <span className="experience-place">
                        <MapPin
                          size={14}
                          strokeWidth={1.6}
                          aria-hidden="true"
                        />
                        {experience.place}
                      </span>
                    </header>
                    <h3 className="experience-item-title">
                      {experience.title}
                    </h3>
                    <p className="experience-description">
                      {experience.description}
                    </p>
                  </article>
                </motion.li>
              );
            })}
          </ol>
        ) : (
          <p className="experience-empty">{activeGroup.emptyMessage}</p>
        )}
      </section>
    </div>
  );
}
