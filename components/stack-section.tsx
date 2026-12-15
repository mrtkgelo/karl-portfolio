"use client";

import Image from "next/image";
import PixelAmbience from "@/components/pixel-ambience";
import {
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
} from "react";
import type { StackGroup, StackTechnology } from "@/lib/portfolio-content";

type DragOrigin = {
  pointerId: number;
  clientX: number;
  clientY: number;
  orbitAngle: number;
};

const orbitDuration = "64s";
const orbitSparkAngles = [
  [45, 135, 225],
  [90, 180, 270],
  [60, 120, 240],
  [18, 90, 162, 234, 306],
] as const;

function OrbitLogo({ technology }: { technology: StackTechnology }) {
  const dragOrigin = useRef<DragOrigin | null>(null);

  const handlePointerDown = (event: ReactPointerEvent<HTMLSpanElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;

    const track = event.currentTarget.closest<HTMLElement>(
      ".stack-orbit-track",
    );
    const transform = track ? getComputedStyle(track).transform : "none";
    const matrix =
      transform === "none" ? null : new DOMMatrixReadOnly(transform);

    dragOrigin.current = {
      pointerId: event.pointerId,
      clientX: event.clientX,
      clientY: event.clientY,
      orbitAngle: matrix ? Math.atan2(matrix.b, matrix.a) : 0,
    };

    event.currentTarget.focus({ preventScroll: true });
    event.currentTarget.setPointerCapture(event.pointerId);
    event.currentTarget.classList.add("is-dragging");
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLSpanElement>) => {
    const origin = dragOrigin.current;
    if (!origin || origin.pointerId !== event.pointerId) return;

    const deltaX = event.clientX - origin.clientX;
    const deltaY = event.clientY - origin.clientY;
    const cosine = Math.cos(origin.orbitAngle);
    const sine = Math.sin(origin.orbitAngle);
    const localX = deltaX * cosine + deltaY * sine;
    const localY = deltaY * cosine - deltaX * sine;

    event.currentTarget.style.translate = `${localX}px ${localY}px`;
  };

  const handlePointerEnd = (event: ReactPointerEvent<HTMLSpanElement>) => {
    const origin = dragOrigin.current;
    if (!origin || origin.pointerId !== event.pointerId) return;

    dragOrigin.current = null;
    event.currentTarget.classList.remove("is-dragging");
    event.currentTarget.style.translate = "0px 0px";

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  return (
    <span
      className="stack-orbit-logo"
      role="img"
      aria-label={`${technology.name}, draggable logo that returns to its orbit when released`}
      aria-roledescription="draggable logo"
      tabIndex={0}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      onLostPointerCapture={handlePointerEnd}
    >
      <span className="stack-orbit-mark">
        <span className="stack-orbit-icon">
          {technology.logo ? (
            <Image
              src={technology.logo}
              alt=""
              width={40}
              height={40}
              unoptimized
              onError={(event) => {
                event.currentTarget.style.visibility = "hidden";
              }}
            />
          ) : (
            <span className="stack-orbit-fallback" aria-hidden="true">
              {technology.name.slice(0, 1)}
            </span>
          )}
        </span>
        <span className="stack-orbit-name" aria-hidden="true">
          {technology.name}
        </span>
      </span>
    </span>
  );
}

export default function StackSection({ groups }: { groups: StackGroup[] }) {
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);

  return (
    <section
      className="stack-section"
      id="stack"
      aria-labelledby="stack-title"
    >
      <PixelAmbience variant="fish" />
      <div className="stack-inner">
        <header className="stack-heading">
          <h2 className="stack-title" id="stack-title">
            My stack<span>.</span>
          </h2>
        </header>

        <div className="stack-showcase">
          <div className="stack-groups">
            {groups.map((group) => (
              <section
                className="stack-group"
                key={group.title}
                onPointerEnter={() => setHoveredCategory(group.title)}
                onPointerLeave={() => setHoveredCategory(null)}
              >
                <h3 className="stack-group-title">{group.title}</h3>
                <ul className="stack-group-list">
                  {group.technologies.map((technology) => (
                    <li key={technology.name}>{technology.name}</li>
                  ))}
                </ul>
              </section>
            ))}
          </div>

          <div className="stack-orbit">
            <div className="stack-orbit-glow" aria-hidden="true" />
            {hoveredCategory && (
              <span className="stack-orbit-category" aria-hidden="true">
                {hoveredCategory}
              </span>
            )}
            {groups.map((group, groupIndex) => {
              const direction = groupIndex % 2 === 0 ? "reverse" : "normal";
              const counterDirection =
                direction === "normal" ? "reverse" : "normal";
              const trackStyle = {
                "--orbit-duration": orbitDuration,
                "--orbit-direction": direction,
                "--orbit-counter-direction": counterDirection,
              } as CSSProperties;

              return (
                <ul
                  className={`stack-orbit-track stack-orbit-track--${groupIndex + 1}`}
                  key={group.title}
                  style={trackStyle}
                  aria-label={`${group.title} orbit`}
                  onPointerEnter={() => setHoveredCategory(group.title)}
                  onPointerLeave={() => setHoveredCategory(null)}
                  onFocus={() => setHoveredCategory(group.title)}
                  onBlur={() => setHoveredCategory(null)}
                >
                  <li
                    className="stack-orbit-hit"
                    key={`${group.title}-hit-area`}
                    aria-hidden="true"
                  >
                    <svg viewBox="0 0 100 100">
                      <circle cx="50" cy="50" r="49" />
                    </svg>
                  </li>
                  {group.technologies.map((technology, technologyIndex) => {
                    const angle =
                      group.phase +
                      (360 * technologyIndex) / group.technologies.length;

                    return (
                      <li
                        className="stack-orbit-node"
                        key={`${technology.name}-${technologyIndex}`}
                        style={
                          { "--orbit-angle": `${angle}deg` } as CSSProperties
                        }
                      >
                        <OrbitLogo technology={technology} />
                      </li>
                    );
                  })}
                  {(
                    orbitSparkAngles[groupIndex % orbitSparkAngles.length] ??
                    []
                  ).map((angle, sparkIndex) => (
                    <li
                      className="stack-orbit-node stack-orbit-spark"
                      key={`${group.title}-spark-${sparkIndex}`}
                      aria-hidden="true"
                      style={
                        { "--orbit-angle": `${angle}deg` } as CSSProperties
                      }
                    >
                      <span className="stack-orbit-spark-dot" />
                    </li>
                  ))}
                </ul>
              );
            })}

            <div
              className="stack-orbit-core"
              role="img"
              aria-label="Portfolio monogram"
            >
              <span className="stack-orbit-core-mark" aria-hidden="true">
                k.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
