import Image from "next/image";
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
            <div
              className={`education-card-heading${stage.logo ? " has-logo" : ""}`}
            >
              {stage.logo && (
                <div className="education-card-logo">
                  <Image
                    src={stage.logo}
                    alt=""
                    fill
                    sizes="(max-width: 420px) 40px, (max-width: 760px) 48px, 72px"
                    unoptimized
                    style={{ objectFit: "cover", objectPosition: "center" }}
                  />
                </div>
              )}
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
            </div>

            <div className="education-card-course">
              <h4 className="education-card-stage">{stage.label}</h4>
              <p className="education-card-program">{stage.program}</p>
            </div>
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
