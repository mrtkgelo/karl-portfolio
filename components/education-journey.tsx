"use client";

import {
  ArrowDownRight,
  BookOpen,
  GraduationCap,
  School,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";

const educationStages = [
  {
    id: "senior-high",
    number: "01",
    label: "Senior High School",
    shortLabel: "Senior high",
    Icon: School,
    institution: "Add your school name",
    program: "Add your strand",
    dates: "Add years attended",
    note: "The beginning of the academic journey.",
  },
  {
    id: "college",
    number: "02",
    label: "College",
    shortLabel: "College",
    Icon: GraduationCap,
    institution: "Add your college",
    program: "Add your program",
    dates: "Add years attended",
    note: "The next chapter in the academic journey.",
  },
] as const;

export default function EducationJourney() {
  const shouldReduceMotion = useReducedMotion();
  const [selectedId, setSelectedId] = useState<string>(educationStages[0].id);
  const selectedStage =
    educationStages.find((stage) => stage.id === selectedId) ??
    educationStages[0];
  const StageIcon = selectedStage.Icon;

  return (
    <div className="next-section-inner education-section">
      <header className="education-heading">
        <div>
          <p className="experience-eyebrow">Learning journey / 02 chapters</p>
          <h2 className="next-section-title" id="education-title">
            Education
          </h2>
        </div>
        <p className="experience-intro">
          Two steps in my academic journey. Choose a chapter to explore.
        </p>
      </header>

      <div className="education-layout">
        <div
          className="education-selector"
          role="group"
          aria-label="Choose an education stage"
        >
          {educationStages.map((stage, index) => {
            const Icon = stage.Icon;
            const isSelected = stage.id === selectedStage.id;

            return (
              <button
                className={`education-stage${isSelected ? " is-selected" : ""}`}
                key={stage.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedId(stage.id)}
              >
                <span className="education-stage-number">{stage.number}</span>
                <span className="education-stage-icon" aria-hidden="true">
                  <Icon size={20} strokeWidth={1.6} />
                </span>
                <span className="education-stage-copy">
                  <span>{stage.shortLabel}</span>
                  <strong>{stage.label}</strong>
                </span>
                <ArrowDownRight
                  className="education-stage-arrow"
                  size={18}
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
                {index === 0 && (
                  <span className="education-connector" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>

        <div className="education-detail" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.article
              className="education-detail-card"
              key={selectedStage.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.22 }}
            >
              <div className="education-detail-topline">
                <span>Selected chapter</span>
                <span>{selectedStage.number} / 02</span>
              </div>

              <div className="education-detail-title">
                <span className="education-detail-icon" aria-hidden="true">
                  <StageIcon size={25} strokeWidth={1.5} />
                </span>
                <div>
                  <p className="experience-eyebrow">{selectedStage.number}</p>
                  <h3>{selectedStage.label}</h3>
                </div>
              </div>

              <p className="education-detail-note">{selectedStage.note}</p>

              <dl className="education-facts">
                <div>
                  <dt>Institution</dt>
                  <dd>{selectedStage.institution}</dd>
                </div>
                <div>
                  <dt>Program</dt>
                  <dd>{selectedStage.program}</dd>
                </div>
                <div>
                  <dt>Years</dt>
                  <dd>{selectedStage.dates}</dd>
                </div>
              </dl>

              <div className="education-detail-footer">
                <BookOpen size={16} strokeWidth={1.6} aria-hidden="true" />
                <span>School details can be added when you&apos;re ready.</span>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
