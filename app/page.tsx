import { Suspense } from "react";
import LandingHero from "@/components/landing-hero";
import { getPortfolioContent } from "@/lib/portfolio-content";

export default function Home() {
  return (
    <Suspense fallback={<div className="studio-loading">Loading portfolio…</div>}>
      <PortfolioHome />
    </Suspense>
  );
}

async function PortfolioHome() {
  const content = await getPortfolioContent();
  return <LandingHero content={content} />;
}
