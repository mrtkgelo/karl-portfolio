import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";
import CodeCard from "@/components/code-card";
import {
  AboutSection,
  ContactSection,
  CredentialsSection,
  GrowthSection,
  JourneySection,
  ProjectsSection,
  SkillsSection,
} from "@/components/portfolio-sections";
import { portfolioContent } from "@/data/portfolio";

export default function Home() {
  const { profile } = portfolioContent;

  return (
    <main className="home-page portfolio-home">
      <section className="hero page-container portfolio-hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="eyebrow-dot" />
            <span>{profile.role}</span>
          </div>
          <h1 id="hero-title">
            {profile.headline.firstLine}
            <br />
            <span>{profile.headline.secondLine}</span>
          </h1>
          <p className="hero-description">{profile.introduction}</p>
          <div className="hero-actions">
            <Link className="button button-primary" href="#projects">
              Explore projects
              <ArrowDown aria-hidden="true" size={16} />
            </Link>
            <Link className="text-link" href="#contact">
              Get in touch
              <ArrowRight aria-hidden="true" size={15} />
            </Link>
          </div>
          <Link className="hero-play-link" href="/play">
            <Sparkles aria-hidden="true" size={14} />
            <span>There&apos;s a creative side, too</span>
            <ArrowUpRight aria-hidden="true" size={13} />
          </Link>
        </div>

        <div className="hero-visual">
          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />
          <div className="visual-glow" />
          <CodeCard />
          <div className="visual-caption">
            <span className="caption-mark">✳</span>
            <span>curiosity, in progress</span>
          </div>
        </div>
      </section>

      <div className="portfolio-rule" aria-hidden="true">
        <div className="page-container">
          <span>Student by study</span>
          <span className="portfolio-rule-mark">✳</span>
          <span>Developer by curiosity</span>
          <span className="portfolio-rule-mark">✳</span>
          <span>Creative explorations</span>
        </div>
      </div>

      <AboutSection />
      <ProjectsSection />
      <SkillsSection />
      <JourneySection />
      <GrowthSection />
      <CredentialsSection />
      <ContactSection />

      <footer className="site-footer page-container portfolio-footer">
        <span>© {profile.name}</span>
        <span className="footer-center">Made with curiosity.</span>
        <Link href="/play">
          Kairo.Hues <ArrowUpRight aria-hidden="true" size={13} />
        </Link>
      </footer>
    </main>
  );
}
