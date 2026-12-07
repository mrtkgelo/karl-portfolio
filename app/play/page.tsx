import type { Metadata } from "next";
import Link from "next/link";
import {
  Aperture,
  ArrowDown,
  AudioLines,
  CircleEllipsis,
  Clapperboard,
  Gamepad2,
  Palette,
  Trophy,
} from "lucide-react";
import Reveal from "@/components/reveal";

export const metadata: Metadata = {
  title: "Kairo.Hues",
  description:
    "A personal creative dashboard for visual culture, music, cinema, sports, games, and other interests.",
};

const collections = [
  {
    number: "01",
    title: "Visuals & print",
    detail: "Graphic design, posters, and publication ideas.",
    icon: Palette,
    tone: "sage",
  },
  {
    number: "02",
    title: "Sound",
    detail: "Music, listening notes, and sounds on repeat.",
    icon: AudioLines,
    tone: "clay",
  },
  {
    number: "03",
    title: "Cinema",
    detail: "Frames, films, and the stories that stay.",
    icon: Clapperboard,
    tone: "blue",
  },
  {
    number: "04",
    title: "Sports",
    detail: "Movement, competition, and the joy of the game.",
    icon: Trophy,
    tone: "gold",
  },
  {
    number: "05",
    title: "Games",
    detail: "Worlds to explore and details worth noticing.",
    icon: Gamepad2,
    tone: "lavender",
  },
  {
    number: "06",
    title: "Everything else",
    detail: "A shelf for interests that do not fit a label.",
    icon: CircleEllipsis,
    tone: "mint",
  },
];

export default function PlayPage() {
  return (
    <main className="play-page">
      <section className="play-hero page-container" aria-labelledby="play-title">
        <div className="play-hero-copy">
          <div className="eyebrow play-eyebrow">
            <span className="eyebrow-dot" />
            <span>A personal creative space</span>
          </div>
          <h1 id="play-title">
            Kairo<span className="hue-period">.</span>
            <br />
            <span className="play-title-hues">Hues</span>
          </h1>
          <p className="play-hero-description">
            A living moodboard for the things I make, watch, listen to, play,
            and keep coming back to.
          </p>
          <a className="button button-dark" href="#collections">
            Wander around
            <ArrowDown aria-hidden="true" size={16} />
          </a>
        </div>

        <div className="play-art" aria-hidden="true">
          <div className="play-art-shape shape-large" />
          <div className="play-art-shape shape-small" />
          <div className="play-art-orbit" />
          <span className="play-art-star">✳</span>
          <span className="play-art-word">MAKE<br />SPACE</span>
          <span className="play-art-note">for the in-between</span>
          <span className="play-art-index">KH — 001</span>
        </div>
      </section>

      <section className="play-manifesto">
        <div className="page-container manifesto-inner">
          <Aperture aria-hidden="true" className="manifesto-icon" size={21} />
          <p>
            Not a feed. Not a finished collection.
            <span> Just a place to follow a few curiosities.</span>
          </p>
          <span className="manifesto-label">A work in progress</span>
        </div>
      </section>

      <section
        className="collections-section page-container"
        id="collections"
        aria-labelledby="collections-title"
      >
        <Reveal className="collections-heading">
          <div>
            <p className="section-kicker">01 / Open tabs</p>
            <h2 id="collections-title">
              A few things
              <br />
              <span>I make room for.</span>
            </h2>
          </div>
          <p className="collections-intro">
            Each corner will grow in its own time. For now, consider these
            gentle signposts.
          </p>
        </Reveal>

        <div className="collection-grid">
          {collections.map((collection, index) => {
            const Icon = collection.icon;
            return (
              <Reveal
                className={`collection-card tone-${collection.tone}`}
                delay={index * 0.06}
                key={collection.number}
              >
                <div className="collection-card-top">
                  <span className="collection-number">
                    {collection.number}
                  </span>
                  <span aria-hidden="true" className="collection-icon">
                    <Icon size={20} strokeWidth={1.6} />
                  </span>
                </div>
                <div>
                  <h3>{collection.title}</h3>
                  <p>{collection.detail}</p>
                </div>
                <span className="collection-coming">A space to grow</span>
              </Reveal>
            );
          })}
        </div>
      </section>

      <footer className="site-footer play-footer page-container">
        <span>© Kairo.Hues</span>
        <span className="footer-center">Curiosity looks good on you.</span>
        <Link href="/#about">
          Back to Kairo <ArrowDown aria-hidden="true" size={13} />
        </Link>
      </footer>
    </main>
  );
}
