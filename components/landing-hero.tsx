"use client";

import {
  ArrowRightLeft,
  Leaf,
  Moon,
  Sun,
  type LucideIcon,
} from "lucide-react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
} from "motion/react";
import { useEffect, useState, useSyncExternalStore } from "react";
import AsciiWordmark from "@/components/ascii-wordmark";
import CertificationsSection from "@/components/certifications-section";
import ContactFooter from "@/components/contact-footer";
import EducationJourney from "@/components/education-journey";
import ExperienceTimeline from "@/components/experience-timeline";
import OfflineEditorCanvas from "@/components/offline-editor-canvas";
import ProjectsSection from "@/components/projects-section";
import StackSection from "@/components/stack-section";
import type { PortfolioContent } from "@/lib/portfolio-content";

type Dashboard = "dev" | "offline";
const colorThemes = ["day", "night", "neutral"] as const;
type ColorTheme = (typeof colorThemes)[number];
const themeChangeEvent = "portfolio-theme-change";
const themeLabels: Record<ColorTheme, string> = {
  day: "Day",
  night: "Night",
  neutral: "Neutral",
};
const themeIcons: Record<ColorTheme, LucideIcon> = {
  day: Sun,
  night: Moon,
  neutral: Leaf,
};

function subscribeToTheme(onChange: () => void) {
  window.addEventListener(themeChangeEvent, onChange);
  return () => window.removeEventListener(themeChangeEvent, onChange);
}

function getThemeSnapshot(): ColorTheme {
  return (
    colorThemes.find(
      (candidate) => candidate === document.documentElement.dataset.theme,
    ) ?? "day"
  );
}

function getServerThemeSnapshot(): ColorTheme {
  return "day";
}

const navigation: Record<Dashboard, { label: string; href: string }[]> = {
  dev: [
    { label: "Experience", href: "#experience" },
    { label: "Education", href: "#education" },
    { label: "Projects", href: "#projects" },
    { label: "Stack", href: "#stack" },
    { label: "Certification", href: "#certification" },
    { label: "Contact", href: "#contacts" },
  ],
  offline: [
    { label: "Graphics", href: "#graphics" },
    { label: "Stickers", href: "#stickers" },
    { label: "Music", href: "#music" },
    { label: "Movie", href: "#movie" },
    { label: "Events", href: "#events" },
  ],
};

const loadingStages = [
  "INITIALIZING DEV ENVIRONMENT",
  "COMPILING INTERFACE",
  "LOADING PORTFOLIO ASSETS",
  "READY",
];

export default function LandingHero({ content }: { content: PortfolioContent }) {
  const shouldReduceMotion = useReducedMotion();
  const [isLoading, setIsLoading] = useState(true);
  const [loadingStage, setLoadingStage] = useState(0);
  const [isCompact, setIsCompact] = useState(false);
  const [dashboard, setDashboard] = useState<Dashboard>("dev");
  const [activeSection, setActiveSection] = useState("#experience");
  const theme = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );
  const isOffline = dashboard === "offline";
  const ThemeIcon = themeIcons[theme];
  const firstSection = isOffline
    ? { id: "graphics", label: "Graphics" }
    : { id: "experience", label: "Experience" };

  useEffect(() => {
    const timeout = window.setTimeout(
      () => setIsLoading(false),
      shouldReduceMotion ? 0 : 3000,
    );
    const interval = shouldReduceMotion
      ? undefined
      : window.setInterval(
          () =>
            setLoadingStage((stage) =>
              Math.min(stage + 1, loadingStages.length - 1),
            ),
          750,
        );

    return () => {
      window.clearTimeout(timeout);
      if (interval !== undefined) window.clearInterval(interval);
    };
  }, [shouldReduceMotion]);

  useEffect(() => {
    const updateCompactState = () => setIsCompact(window.scrollY > 24);

    updateCompactState();
    window.addEventListener("scroll", updateCompactState, { passive: true });

    return () => window.removeEventListener("scroll", updateCompactState);
  }, []);

  useEffect(() => {
    const storedTheme = window.localStorage.getItem("portfolio-theme");
    const savedTheme = colorThemes.find(
      (candidate) => candidate === storedTheme,
    );
    const initialTheme =
      savedTheme ??
      (storedTheme === "dark"
        ? "night"
        : "day");

    document.documentElement.dataset.theme = initialTheme;
    window.dispatchEvent(new Event(themeChangeEvent));
  }, []);

  const links = navigation[dashboard].filter(
    (item) => item.href !== "#education" || content.educationStages.length > 0,
  );

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const activeEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              Math.abs(
                a.boundingClientRect.top +
                  a.boundingClientRect.height / 2 -
                  window.innerHeight / 2,
              ) -
              Math.abs(
                b.boundingClientRect.top +
                  b.boundingClientRect.height / 2 -
                  window.innerHeight / 2,
              ),
          )[0];

        if (activeEntry) setActiveSection(`#${activeEntry.target.id}`);
      },
      { rootMargin: "-42% 0px -42% 0px" },
    );

    navigation[dashboard]
      .filter(
        (item) =>
          item.href !== "#education" || content.educationStages.length > 0,
      )
      .forEach(({ href }) => {
        const section = document.querySelector<HTMLElement>(href);
        if (section) observer.observe(section);
      });

    return () => observer.disconnect();
  }, [dashboard, content.educationStages.length]);

  const toggleTheme = () => {
    const nextTheme =
      colorThemes[(colorThemes.indexOf(theme) + 1) % colorThemes.length];
    document.documentElement.dataset.theme = nextTheme;
    window.localStorage.setItem("portfolio-theme", nextTheme);
    window.dispatchEvent(new Event(themeChangeEvent));
  };

  return (
    <MotionConfig reducedMotion="user">
      <>
        <AnimatePresence>
          {isLoading && (
            <motion.div
              className="loading-screen"
              role="status"
              aria-label="Loading portfolio"
              initial={{ opacity: 1 }}
              exit={{
                opacity: 0,
                transition: { duration: shouldReduceMotion ? 0 : 0.4 },
              }}
            >
              <motion.span
                className="logo-mark loading-mark"
                aria-hidden="true"
                initial={{ scale: 0.78, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                k.
              </motion.span>
              <div className="loading-track" aria-hidden="true">
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 3,
                    ease: "linear",
                  }}
                />
              </div>
              <motion.span
                className="loading-label"
                aria-live="polite"
                aria-atomic="true"
                key={loadingStages[loadingStage]}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
              >
                {loadingStages[loadingStage]}
              </motion.span>
            </motion.div>
          )}
        </AnimatePresence>

        <main className="portfolio-page" inert={isLoading} aria-hidden={isLoading}>
          <header
            className={`site-header${isCompact ? " is-compact" : ""}`}
          >
            <a
              className="brand"
              href="#home"
              aria-label={`${isOffline ? "Kairo Hues" : content.displayName}, home`}
            >
              <span className="logo-mark" aria-hidden="true">
                k.
              </span>
              <span className="brand-name">
                {isOffline ? "KAIRO.HUES" : content.displayName}
              </span>
            </a>

            <nav className="desktop-nav" aria-label="Primary navigation">
              {links.map((item) => (
                <a
                  aria-current={activeSection === item.href ? "location" : undefined}
                  className={activeSection === item.href ? "is-active" : undefined}
                  key={item.label}
                  href={item.href}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <details className="mobile-menu">
              <summary aria-label="Toggle navigation">Menu</summary>
              <nav className="mobile-nav" aria-label="Mobile navigation">
                {links.map((item) => (
                  <a
                    aria-current={activeSection === item.href ? "location" : undefined}
                    className={activeSection === item.href ? "is-active" : undefined}
                    key={item.label}
                    href={item.href}
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </details>

            <div className="header-actions">
              <button
                className="theme-toggle"
                type="button"
                aria-label={`Current theme: ${themeLabels[theme]}. Switch to ${themeLabels[colorThemes[(colorThemes.indexOf(theme) + 1) % colorThemes.length]]} theme`}
                title={`Current theme: ${themeLabels[theme]}`}
                onClick={toggleTheme}
              >
                <ThemeIcon size={17} strokeWidth={1.7} aria-hidden="true" />
              </button>
              <button
                className="dashboard-switch"
                type="button"
                aria-label={`Switch to ${isOffline ? "developer" : "Life Offline"} dashboard`}
                aria-pressed={isOffline}
                onClick={() => {
                  const nextDashboard = isOffline ? "dev" : "offline";
                  setDashboard(nextDashboard);
                  setActiveSection(navigation[nextDashboard][0].href);
                }}
              >
                <span>{isOffline ? "DEV MODE" : "LIFE OFFLINE"}</span>
                <ArrowRightLeft size={15} strokeWidth={1.7} aria-hidden="true" />
              </button>
            </div>
          </header>

          <section
            className={`home-hero${isOffline ? " home-hero--offline" : " home-hero--dev"}`}
            id="home"
            aria-label="Home"
          >
            {!isOffline && <div className="hero-ambience" aria-hidden="true" />}
            <AsciiWordmark
              wordmark={isOffline ? "KAIRO.HUES" : "KARL MARTEJA"}
              animateIn={!isLoading}
            />
          </section>

          <section
            className={`next-section${isOffline ? " next-section--offline" : ""}`}
            id={firstSection.id}
            aria-labelledby="next-section-title"
          >
            {isOffline ? (
              <OfflineEditorCanvas />
            ) : (
              <ExperienceTimeline experienceGroups={content.experienceGroups} />
            )}
          </section>
          {!isOffline && content.educationStages.length > 0 && (
            <section
              className="next-section education-section-shell"
              id="education"
              aria-labelledby="education-title"
            >
              <EducationJourney stages={content.educationStages} />
            </section>
          )}
          {!isOffline && (
            <>
              <ProjectsSection projects={content.projects} />
              <StackSection groups={content.stackGroups} />
              <CertificationsSection folders={content.certificationFolders} />
              <ContactFooter
                contact={content.contact}
                displayName={content.displayName}
              />
            </>
          )}
        </main>
      </>
    </MotionConfig>
  );
}
