import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import CodeCard from "@/components/code-card";
import Reveal from "@/components/reveal";

const focusAreas = [
  {
    number: "01",
    title: "Software",
    description: "Ideas shaped into useful, thoughtful digital experiences.",
  },
  {
    number: "02",
    title: "Systems",
    description: "A curiosity for how the pieces connect and work together.",
  },
  {
    number: "03",
    title: "Stories",
    description: "The human details that make technology feel meaningful.",
  },
];

export default function Home() {
  return (
    <main className="home-page">
      <section className="hero page-container" aria-labelledby="hero-title">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="eyebrow-dot" />
            <span>Computer Science student · Year 03</span>
          </div>
          <h1 id="hero-title">
            Building with
            <br />
            <span>thought &amp; intent.</span>
          </h1>
          <p className="hero-description">
            I&apos;m a Computer Science student and aspiring software developer,
            drawn to the craft of making useful things — and the ideas behind
            them.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" href="#work">
              Explore my work
              <ArrowDown aria-hidden="true" size={16} />
            </Link>
            <Link className="text-link" href="/play">
              Meet Kairo.Hues
              <ArrowUpRight aria-hidden="true" size={16} />
            </Link>
          </div>
          <div className="hero-note">
            <span className="hero-note-line" />
            <span>A little logic. A little imagination.</span>
          </div>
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

      <section className="signal-strip" aria-label="Portfolio focus">
        <div className="page-container signal-inner">
          <p>Interested in the space between</p>
          <div className="signal-items">
            <span>code</span>
            <span className="signal-separator">/</span>
            <span>design</span>
            <span className="signal-separator">/</span>
            <span>ideas</span>
          </div>
          <Sparkles className="signal-sparkle" aria-hidden="true" size={17} />
        </div>
      </section>

      <section className="work-section page-container" id="work">
        <Reveal className="section-heading">
          <p className="section-kicker">01 / A starting point</p>
          <h2>
            Good things take
            <br />
            <span>shape over time.</span>
          </h2>
          <p className="section-intro">
            This is where projects, experiments, and the thinking behind them
            will find a home.
          </p>
        </Reveal>

        <Reveal className="work-placeholder" delay={0.12}>
          <div className="placeholder-topline">
            <span className="placeholder-index">FIELD NOTES — 001</span>
            <span className="placeholder-status">
              <span />
              In the making
            </span>
          </div>
          <div className="placeholder-content">
            <div className="placeholder-art" aria-hidden="true">
              <div className="art-ring art-ring-outer" />
              <div className="art-ring art-ring-inner" />
              <div className="art-center">K.</div>
              <span className="art-star art-star-one">✳</span>
              <span className="art-star art-star-two">✳</span>
            </div>
            <div className="placeholder-copy">
              <span className="placeholder-label">A portfolio, in progress</span>
              <h3>Room for the work ahead.</h3>
              <p>
                I&apos;m building this space with care. More will appear here as
                there&apos;s something worth sharing.
              </p>
            </div>
            <span className="placeholder-arrow" aria-hidden="true">
              <ArrowRight size={19} />
            </span>
          </div>
        </Reveal>
      </section>

      <section className="approach-section" id="approach">
        <div className="page-container approach-inner">
          <Reveal className="approach-heading">
            <p className="section-kicker">02 / What draws me in</p>
            <h2>
              Curious by nature.
              <br />
              <span>Intentional by design.</span>
            </h2>
            <p className="section-intro">
              A few threads I keep coming back to, both in and out of code.
            </p>
          </Reveal>
          <div className="focus-grid">
            {focusAreas.map((area, index) => (
              <Reveal
                className="focus-card"
                delay={index * 0.1}
                key={area.number}
              >
                <span className="focus-number">{area.number}</span>
                <h3>{area.title}</h3>
                <p>{area.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="creative-bridge page-container" id="about">
        <Reveal className="bridge-copy">
          <p className="section-kicker">03 / The other side</p>
          <h2>
            More than
            <br />
            <span>the screen.</span>
          </h2>
          <p className="section-intro">
            Kairo.Hues is my personal space for visual culture, sound, stories,
            and the interests that make their way into everything I create.
          </p>
          <Link className="text-link" href="/play">
            Step into the creative side
            <ArrowUpRight aria-hidden="true" size={16} />
          </Link>
        </Reveal>
        <div className="bridge-art" aria-hidden="true">
          <div className="bridge-art-disc disc-one" />
          <div className="bridge-art-disc disc-two" />
          <div className="bridge-art-disc disc-three" />
          <span className="bridge-art-word">HUES</span>
          <span className="bridge-art-caption">a space to explore</span>
        </div>
      </section>

      <footer className="site-footer page-container">
        <span>© Kairo</span>
        <span className="footer-center">Made with curiosity.</span>
        <Link href="/play">
          Kairo.Hues <ArrowUpRight aria-hidden="true" size={13} />
        </Link>
      </footer>
    </main>
  );
}
