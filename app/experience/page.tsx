import type { Metadata } from "next";
import Link from "next/link";
import { X } from "lucide-react";
import ExperienceTimeline from "@/components/experience-timeline";

export const metadata: Metadata = {
  title: "Experience | KARL — Developer Portfolio",
  description:
    "Explore Karl's professional, freelance, and leadership experience.",
};

export default function ExperiencePage() {
  return (
    <main className="experience-page">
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
      <ExperienceTimeline mode="full" />
    </main>
  );
}
