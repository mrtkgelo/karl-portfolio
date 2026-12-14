"use client";

import {
  ArrowDownRight,
  GraduationCap,
  School,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import type { EducationStage } from "@/lib/portfolio-content";

export default function EducationJourney({
  stages,
}: {
  stages: EducationStage[];
}) {
  const shouldReduceMotion = useReducedMotion();
  const [selectedId, setSelectedId] = useState<string>(stages[0]?.id ?? "");
  const selectedStage =
    stages.find((stage) => stage.id === selectedId) ?? stages[0];

  if (!selectedStage) {
    return (
      <div className="next-section-inner education-section">
        <header className="education-heading">
          <div>
            <h2 className="next-section-title" id="education-title">
              Education
            </h2>
          </div>
        </header>
        <p className="experience-empty">Add education details in the portfolio studio.</p>
      </div>
    );
  }

  const StageIcon = selectedStage.id === "senior-high" ? School : GraduationCap;

  return (
    <div className="next-section-inner education-section">
      <header className="education-heading">
        <div>
          <h2 className="next-section-title" id="education-title">
            Education
          </h2>
        </div>
      </header>

      <div className="education-layout">
        <div
          className="education-selector"
          role="group"
          aria-label="Choose an education stage"
        >
          {stages.map((stage) => {
            const Icon = stage.id === "senior-high" ? School : GraduationCap;
            const isSelected = stage.id === selectedStage.id;

            return (
              <button
                className={`education-stage${isSelected ? " is-selected" : ""}`}
                key={stage.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedId(stage.id)}
              >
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
                <span>{selectedStage.label}</span>
              </div>

              <div className="education-detail-title">
                <span className="education-detail-icon" aria-hidden="true">
                  <StageIcon size={25} strokeWidth={1.5} />
                </span>
                <div>
                  <h3>{selectedStage.label}</h3>
                </div>
              </div>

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
            </motion.article>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
