import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function ProjectNotFound() {
  return (
    <main className="project-not-found page-container">
      <p className="portfolio-section-index">
        <span>404</span>
        Project not found
      </p>
      <h1>This project isn&apos;t here.</h1>
      <p>
        The project may have moved, or its details may not have been added yet.
      </p>
      <Link className="button button-primary" href="/#projects">
        <ArrowLeft aria-hidden="true" size={15} />
        Back to projects
      </Link>
    </main>
  );
}
