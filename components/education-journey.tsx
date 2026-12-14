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
              {stage.dates && (
                <p className="education-card-meta">{stage.dates}</p>
              )}
            </div>

            <p className="education-card-program">{stage.program}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
