import type { EducationStage } from "@/lib/portfolio-content";

export default function EducationJourney({
  stages,
}: {
  stages: EducationStage[];
}) {
  return (
    <div className="next-section-inner education-section">
      <header className="education-heading">
        <h2 className="next-section-title" id="education-title">
          Education
        </h2>
      </header>

      <div className="education-cards">
        {stages.map((stage) => (
          <article className="education-card" key={stage.id}>
            <div className="education-card-school">
              <h3>{stage.institution}</h3>
              {(stage.dates || stage.location) && (
                <p className="education-card-meta">
                  {stage.dates && <span>{stage.dates}</span>}
                  {stage.dates && stage.location && (
                    <span aria-hidden="true">|</span>
                  )}
                  {stage.location && <span>{stage.location}</span>}
                </p>
              )}
            </div>

            <p className="education-card-program">{stage.program}</p>
            {stage.description && (
              <p className="education-card-description">
                {stage.description}
              </p>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
