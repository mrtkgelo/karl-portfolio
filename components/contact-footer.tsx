"use client";

import {
  ArrowUpRight,
  Facebook,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  type LucideIcon,
} from "lucide-react";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent,
  type PointerEvent,
} from "react";
import type { ContactContent } from "@/lib/portfolio-content";

const socialIcons: Record<string, LucideIcon> = {
  github: Github,
  linkedin: Linkedin,
  facebook: Facebook,
  instagram: Instagram,
};

const verbs = ["BUILD", "TALK", "CREATE", "DESIGN", "CODE"];
const mountainWidth = 1600;
const mountainHeight = 440;
const mountainColumns = 96;
const mountainRows = 28;
const asciiCharacters = ".:-+=*#%@01";
const mountainProfile = [
  [0, 315],
  [130, 278],
  [270, 332],
  [440, 230],
  [650, 276],
  [800, 22],
  [960, 254],
  [1120, 175],
  [1300, 312],
  [1440, 220],
  [1600, 280],
] as const;

const mountainCells = Array.from(
  { length: mountainColumns * mountainRows },
  (_, index) => {
    const column = index % mountainColumns;
    const row = Math.floor(index / mountainColumns);
    const x = (column / (mountainColumns - 1)) * mountainWidth;
    const y = (row / (mountainRows - 1)) * mountainHeight;
    const segmentIndex = mountainProfile.findIndex(
      ([pointX]) => pointX >= x,
    );
    const [startX, startY] =
      mountainProfile[Math.max(0, segmentIndex - 1)] ?? mountainProfile[0];
    const [endX, endY] =
      mountainProfile[segmentIndex] ??
      mountainProfile[mountainProfile.length - 1];
    const top =
      startY + ((x - startX) / (endX - startX || 1)) * (endY - startY);

    if (y < top) return null;

    const depth = (y - top) / (mountainHeight - top);

    return {
      x,
      y,
      radius: 0.8 + depth * 2.2,
      opacity: 0.2 + depth * 0.45,
    };
  },
).filter((cell) => cell !== null);

type MountainPointer = {
  x: number;
  y: number;
};

type Wave = {
  id: number;
  x: number;
  y: number;
};

export default function ContactFooter({
  contact,
  displayName,
}: {
  contact: ContactContent;
  displayName: string;
}) {
  const [waves, setWaves] = useState<Wave[]>([]);
  const [isMountainActive, setIsMountainActive] = useState(false);
  const nextWaveId = useRef(0);
  const mountainRef = useRef<HTMLButtonElement>(null);
  const asciiCanvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef<MountainPointer | null>(null);
  const drawAsciiRef = useRef<((randomize: boolean) => void) | null>(null);

  useEffect(() => {
    const mountain = mountainRef.current;
    const canvas = asciiCanvasRef.current;
    const context = canvas?.getContext("2d");
    if (!mountain || !canvas || !context) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    let width = 0;
    let height = 0;
    let animationFrame = 0;
    let lastFrameTime = 0;

    const draw = (randomize: boolean) => {
      context.clearRect(0, 0, width, height);
      const pointer = pointerRef.current;
      if (!pointer || !width || !height) return;

      const radiusX = Math.max(130, width * 0.15);
      const radiusY = Math.max(88, height * 0.25);
      const fontSize = Math.max(8, Math.min(14, width / 100));
      const color =
        getComputedStyle(document.documentElement)
          .getPropertyValue("--green")
          .trim() || "#4d6846";

      context.font = `${fontSize}px ui-monospace, "Courier New", monospace`;
      context.fillStyle = color;
      context.textAlign = "center";
      context.textBaseline = "middle";

      mountainCells.forEach(({ x, y }, index) => {
        const canvasX = (x / mountainWidth) * width;
        const canvasY = (y / mountainHeight) * height;
        const distance = Math.hypot(
          (canvasX - pointer.x) / radiusX,
          (canvasY - pointer.y) / radiusY,
        );
        if (distance > 1) return;

        context.globalAlpha = (1 - distance) * 0.84;
        const glyphIndex = randomize
          ? Math.floor(Math.random() * asciiCharacters.length)
          : (index * 7) % asciiCharacters.length;
        context.fillText(asciiCharacters[glyphIndex], canvasX, canvasY);
      });

      context.globalAlpha = 1;
    };

    const resizeCanvas = () => {
      const bounds = mountain.getBoundingClientRect();
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      width = bounds.width;
      height = bounds.height;
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      draw(reducedMotion.matches ? false : isMountainActive);
    };

    const stopAnimation = () => {
      window.cancelAnimationFrame(animationFrame);
      animationFrame = 0;
    };

    const startAnimation = () => {
      stopAnimation();
      if (!isMountainActive) {
        context.clearRect(0, 0, width, height);
        return;
      }

      if (reducedMotion.matches) {
        draw(false);
        return;
      }

      const animate = (time: number) => {
        if (time - lastFrameTime >= 50) {
          draw(true);
          lastFrameTime = time;
        }
        animationFrame = window.requestAnimationFrame(animate);
      };

      draw(false);
      animationFrame = window.requestAnimationFrame(animate);
    };

    drawAsciiRef.current = draw;
    resizeCanvas();
    startAnimation();

    const resizeObserver = new ResizeObserver(resizeCanvas);
    resizeObserver.observe(mountain);
    reducedMotion.addEventListener("change", startAnimation);

    return () => {
      stopAnimation();
      resizeObserver.disconnect();
      reducedMotion.removeEventListener("change", startAnimation);
      drawAsciiRef.current = null;
    };
  }, [isMountainActive]);

  const updateRevealPosition = (event: PointerEvent<HTMLElement>) => {
    const mountain = mountainRef.current;
    if (!mountain) return;
    const bounds = mountain.getBoundingClientRect();
    if (
      event.clientX < bounds.left ||
      event.clientX > bounds.right ||
      event.clientY < bounds.top ||
      event.clientY > bounds.bottom
    ) {
      pointerRef.current = null;
      setIsMountainActive(false);
      return;
    }

    const x = ((event.clientX - bounds.left) / bounds.width) * 100;
    const y = ((event.clientY - bounds.top) / bounds.height) * 100;
    pointerRef.current = {
      x: (x / 100) * bounds.width,
      y: (y / 100) * bounds.height,
    };

    mountain.style.setProperty("--pointer-x", `${x}%`);
    mountain.style.setProperty("--pointer-y", `${y}%`);
    mountain.style.setProperty(
      "--reveal-radius-x",
      `${Math.max(130, bounds.width * 0.15)}px`,
    );
    mountain.style.setProperty(
      "--reveal-radius-y",
      `${Math.max(88, bounds.height * 0.25)}px`,
    );
    setIsMountainActive(true);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      drawAsciiRef.current?.(false);
    }
  };

  const createWave = (event: MouseEvent<HTMLElement>) => {
    if (event.target instanceof Element && event.target.closest("a")) return;
    const mountain = mountainRef.current;
    if (!mountain) return;
    const bounds = mountain.getBoundingClientRect();
    const clientX =
      event.detail === 0 ? bounds.left + bounds.width / 2 : event.clientX;
    const clientY =
      event.detail === 0 ? bounds.top + bounds.height / 2 : event.clientY;
    if (
      clientX < bounds.left ||
      clientX > bounds.right ||
      clientY < bounds.top ||
      clientY > bounds.bottom
    ) {
      return;
    }

    const x = ((clientX - bounds.left) / bounds.width) * 100;
    const y = ((clientY - bounds.top) / bounds.height) * 100;

    pointerRef.current = {
      x: (x / 100) * bounds.width,
      y: (y / 100) * bounds.height,
    };
    mountain.style.setProperty("--pointer-x", `${x}%`);
    mountain.style.setProperty("--pointer-y", `${y}%`);
    mountain.style.setProperty(
      "--reveal-radius-x",
      `${Math.max(130, bounds.width * 0.15)}px`,
    );
    mountain.style.setProperty(
      "--reveal-radius-y",
      `${Math.max(88, bounds.height * 0.25)}px`,
    );
    setIsMountainActive(true);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      drawAsciiRef.current?.(false);
    }
    setWaves((current) => [
      ...current.slice(-2),
      { id: nextWaveId.current++, x, y },
    ]);
  };

  const clearMountain = () => {
    if (mountainRef.current?.matches(":focus-visible")) return;
    pointerRef.current = null;
    setIsMountainActive(false);
  };

  const activateMountain = () => {
    const mountain = mountainRef.current;
    const bounds = mountain?.getBoundingClientRect();
    if (mountain && bounds) {
      pointerRef.current = { x: bounds.width / 2, y: bounds.height / 2 };
      mountain.style.setProperty("--pointer-x", "50%");
      mountain.style.setProperty("--pointer-y", "50%");
      mountain.style.setProperty(
        "--reveal-radius-x",
        `${Math.max(130, bounds.width * 0.15)}px`,
      );
      mountain.style.setProperty(
        "--reveal-radius-y",
        `${Math.max(88, bounds.height * 0.25)}px`,
      );
    }
    setIsMountainActive(true);
  };

  return (
    <section
      className="contact-section"
      id="contacts"
      aria-labelledby="contact-title"
      onPointerMove={updateRevealPosition}
      onPointerLeave={clearMountain}
      onClick={createWave}
    >
      <div className="contact-panel">
        <div className="contact-main">
          <div className="contact-main-copy">
            <h2 className="contact-title" id="contact-title">
              <span className="contact-sr-only">Build with me.</span>
              <span className="contact-verb" aria-hidden="true">
                {verbs.map((verb) => (
                  <span className="contact-verb-word" key={verb}>
                    {verb}
                  </span>
                ))}
              </span>
              <span className="contact-title-rest" aria-hidden="true">
                WITH ME<span>.</span>
              </span>
            </h2>
            <nav className="contact-social-links" aria-label="Social profiles">
              {contact.socialLinks.map(({ label, href }, index) => {
                const Icon = socialIcons[label.toLowerCase()] ?? ArrowUpRight;
                return (
                  <a
                    className="contact-social-link"
                    href={href}
                    key={`${label}-${index}`}
                    aria-label={label}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Icon size={19} strokeWidth={1.7} aria-hidden="true" />
                  </a>
                );
              })}
            </nav>
            <a className="contact-cta" href={`mailto:${contact.email}`}>
              <Mail size={17} strokeWidth={1.8} aria-hidden="true" />
              <span>Let’s talk</span>
            </a>
          </div>

          <address className="contact-details">
            <a href={`mailto:${contact.email}`}>
              <Mail size={15} strokeWidth={1.7} aria-hidden="true" />
              <span>{contact.email}</span>
            </a>
            {contact.phone && (
              <a href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`}>
                <Phone size={15} strokeWidth={1.7} aria-hidden="true" />
                <span>{contact.phone}</span>
              </a>
            )}
            {contact.location && (
              <span>
                <MapPin size={15} strokeWidth={1.7} aria-hidden="true" />
                <span>{contact.location}</span>
              </span>
            )}
          </address>
        </div>

        <div className="contact-mountain-field">
          <button
            className={`contact-mountain${isMountainActive ? " is-active" : ""}`}
            ref={mountainRef}
            type="button"
            aria-label="Interactive dotted mountain. Move over any part to reveal animated ASCII symbols; activate to create a wave."
            onFocus={activateMountain}
            onBlur={clearMountain}
          >
            <svg
              className="contact-mountain-dots"
              viewBox={`0 0 ${mountainWidth} ${mountainHeight}`}
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              {mountainCells.map(({ x, y, radius, opacity }, index) => (
                <circle
                  cx={x}
                  cy={y}
                  key={index}
                  opacity={opacity}
                  r={radius}
                />
              ))}
            </svg>
            <canvas
              className="contact-mountain-ascii"
              ref={asciiCanvasRef}
              aria-hidden
            />
            {waves.map((wave) => (
              <span
                className="contact-wave"
                key={wave.id}
                style={
                  {
                    "--wave-x": `${wave.x}%`,
                    "--wave-y": `${wave.y}%`,
                  } as CSSProperties
                }
                aria-hidden="true"
              >
                <span className="contact-wave-ring contact-wave-ring--1" />
                <span className="contact-wave-ring contact-wave-ring--2" />
                <span
                  className="contact-wave-ring contact-wave-ring--3"
                  onAnimationEnd={() =>
                    setWaves((current) =>
                      current.filter(({ id }) => id !== wave.id),
                    )
                  }
                />
              </span>
            ))}
          </button>
        </div>

        <div className="contact-footer">
          <div className="contact-legal">
            <span>
              © {new Date().getFullYear()} {displayName}. All rights reserved.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
