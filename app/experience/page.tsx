import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import ExperienceTimeline from "@/components/experience-timeline";
import PixelAmbience from "@/components/pixel-ambience";
import { getPortfolioContent } from "@/lib/portfolio-content";

export const metadata: Metadata = {
  title: "Experience | KARL — Developer Portfolio",
  description:
    "Explore Karl's professional, freelance, and leadership experience.",
};

export default function ExperiencePage() {
  return (
    <Suspense fallback={<div className="studio-loading">Loading experience…</div>}>
      <ExperienceContent />
    </Suspense>
  );
}

async function ExperienceContent() {
  const content = await getPortfolioContent();
  return (
    <main className="experience-page">
      <PixelAmbience variant="sky" />
      <div className="experience-page-toolbar">
        <Link
          className="experience-page-close"
          href="/#experience"
          aria-label="Back to portfolio experience section"
        >
          <X size={20} strokeWidth={1.7} aria-hidden="true" />
          <span>Back</span>
        </Link>
      </div>
      <ExperienceTimeline
        mode="full"
        experienceGroups={content.experienceGroups}
      />
    </main>
  );
}
