import Link from "next/link";

export default function ProjectNotFound() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col justify-center px-6 py-24 text-foreground">
      <p className="text-sm font-medium uppercase tracking-[0.18em] text-foreground/70">
        404 · Project not found
      </p>
      <h1 className="mt-5 max-w-2xl text-5xl font-semibold tracking-tight">
        This project isn&apos;t here.
      </h1>
      <p className="mt-5 max-w-xl text-foreground/75">
        The project may have moved, or its details haven&apos;t been added yet.
      </p>
      <Link
        className="mt-8 w-fit underline underline-offset-4"
        href="/#projects"
      >
        Back to projects
      </Link>
    </main>
  );
}