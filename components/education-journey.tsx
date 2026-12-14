import Image from "next/image";

type EducationStage = {
  id: string;
  institution: string;
  logo?: string;
  location: string;
  dates: string;
  program: string;
  description: string;
};

const educationStages: EducationStage[] = [
  {
    id: "senior-high",
    institution: "Add your school name",
    location: "Add location",
    dates: "Add years attended",
    program: "Add your strand",
    description: "The beginning of the academic journey.",
  },
  {
    id: "college",
    institution: "Add your college",
    location: "Add location",
    dates: "Add years attended",
    program: "Add your program",
    description: "The next chapter in the academic journey.",
  },
] as const;

export default function EducationJourney() {
  return (
    <div className="next-section-inner education-section">
      <header className="education-heading">
        <h2 className="next-section-title" id="education-title">
          Education
        </h2>
      </header>

      <div className="education-cards">
        {educationStages.map((stage) => (
          <article className="education-card" key={stage.id}>
            <div
              className={`education-card-heading${stage.logo ? " has-logo" : ""}`}
            >
              {stage.logo && (
                <div className="education-card-logo">
                  <Image
                    src={stage.logo}
                    alt={`${stage.institution} logo`}
                    fill
                    sizes="72px"
                    style={{ objectFit: "cover", objectPosition: "center" }}
                  />
                </div>
              )}
              <div className="education-card-school">
                <h3>{stage.institution}</h3>
                <p className="education-card-meta">
                  <span>{stage.location}</span>
                  <span aria-hidden="true">|</span>
                  <span>{stage.dates}</span>
                </p>
              </div>
            </div>

            <p className="education-card-program">{stage.program}</p>
            <p className="education-card-description">{stage.description}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
