"use client";

import { useEffect, useRef } from "react";

type AsciiWordmarkProps = {
  wordmark: string;
  animateIn: boolean;
};

type GlyphCell = {
  column: number;
  row: number;
  x: number;
  y: number;
  baseGlyphIndex: number;
  glyph: string;
  offsetX: number;
  offsetY: number;
  velocityX: number;
  velocityY: number;
};

type PointerPosition = {
  x: number;
  y: number;
};

const glyphs = ".:-+*=#%@KEXSIO";
const pushRadius = 14;
const spring = 0.038;
const damping = 0.68;
const forceScale = 0.045;
const immediateShove = 4;
const colorSteps = 20;

function parseHexColor(value: string, fallback: [number, number, number]) {
  const hex = value.trim().match(/^#([\da-f]{3}|[\da-f]{6})$/i)?.[1];
  if (!hex) return fallback;

  const expanded =
    hex.length === 3
      ? hex
          .split("")
          .map((character) => `${character}${character}`)
          .join("")
      : hex;

  return [
    Number.parseInt(expanded.slice(0, 2), 16),
    Number.parseInt(expanded.slice(2, 4), 16),
    Number.parseInt(expanded.slice(4, 6), 16),
  ] as [number, number, number];
}

function makeColorRamp(
  from: [number, number, number],
  to: [number, number, number],
) {
  return Array.from({ length: colorSteps + 1 }, (_, index) => {
    const progress = index / colorSteps;
    const channels = from.map((channel, channelIndex) =>
      Math.round(channel + (to[channelIndex] - channel) * progress),
    );

    return `rgb(${channels[0]} ${channels[1]} ${channels[2]})`;
  });
}

function randomGlyph(baseIndex: number) {
  const min = Math.max(0, baseIndex - 2);
  const max = Math.min(glyphs.length - 1, baseIndex + 2);
  return glyphs[min + Math.floor(Math.random() * (max - min + 1))];
}

export default function AsciiWordmark({
  wordmark,
  animateIn,
}: AsciiWordmarkProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const mobileQuery = window.matchMedia("(max-width: 720px)");
    const cells: GlyphCell[] = [];
    const asciiFont =
      getComputedStyle(document.documentElement)
        .getPropertyValue("--font-ascii")
        .trim() || '"Teko"';
    let width = 0;
    let height = 0;
    let cellSize = 8;
    let step = 10;
    let pointer: PointerPosition | null = null;
    let introPending = animateIn;
    let colorRamp = makeColorRamp([241, 240, 231], [161, 184, 148]);
    let animationFrame = 0;
    let flickerInterval = 0;
    let isMounted = true;

    const refreshColors = () => {
      const styles = getComputedStyle(document.documentElement);
      const resting = parseHexColor(styles.getPropertyValue("--foreground"), [
        241, 240, 231,
      ]);
      const accent = parseHexColor(styles.getPropertyValue("--green"), [
        161, 184, 148,
      ]);
      colorRamp = makeColorRamp(resting, accent);
    };

    const draw = (integrate: boolean) => {
      context.clearRect(0, 0, width, height);
      context.font = `${cellSize}px ${asciiFont}, "Courier New", monospace`;
      context.textAlign = "center";
      context.textBaseline = "middle";

      for (const cell of cells) {
        let responseX = 0;
        let responseY = 0;
        let weight = 0;
        let directionX = 0;
        let directionY = 0;

        if (pointer) {
          const deltaX = cell.column + 0.5 - pointer.x;
          const deltaY = cell.row + 0.5 - pointer.y;
          const distance = Math.hypot(deltaX, deltaY);

          if (distance < pushRadius) {
            weight = (1 - distance / pushRadius) ** 1.5;
            if (distance > 0) {
              directionX = deltaX / distance;
              directionY = deltaY / distance;
            } else {
              directionX = 1;
            }
            responseX = directionX * weight * immediateShove;
            responseY = directionY * weight * immediateShove;
          }
        }

        if (integrate) {
          let forceX = 0;
          let forceY = 0;

          if (weight > 0) {
            const shove = weight * 42 * forceScale;
            const turbulence = weight * 5.5 * forceScale;

            forceX =
              directionX * shove + (Math.random() * 2 - 1) * turbulence;
            forceY =
              directionY * shove + (Math.random() * 2 - 1) * turbulence;
          }

          cell.velocityX =
            (cell.velocityX - cell.offsetX * spring + forceX) * damping;
          cell.velocityY =
            (cell.velocityY - cell.offsetY * spring + forceY) * damping;
          cell.offsetX += cell.velocityX;
          cell.offsetY += cell.velocityY;

          if (
            Math.abs(cell.offsetX) < 0.01 &&
            Math.abs(cell.offsetY) < 0.01 &&
            Math.abs(cell.velocityX) < 0.01 &&
            Math.abs(cell.velocityY) < 0.01
          ) {
            cell.offsetX = 0;
            cell.offsetY = 0;
            cell.velocityX = 0;
            cell.velocityY = 0;
          }
        }

        const offsetX = cell.offsetX + responseX;
        const offsetY = cell.offsetY + responseY;
        const displacement = Math.hypot(offsetX, offsetY);
        const tint = Math.min(
          colorSteps,
          Math.round((displacement / 3) * colorSteps),
        );
        context.fillStyle = colorRamp[tint];
        context.fillText(
          cell.glyph,
          cell.x + offsetX * step,
          cell.y + offsetY * step,
        );
      }
    };

    const rebuildGrid = () => {
      const bounds = canvas.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      cellSize = mobileQuery.matches ? 3 : 8;
      step = cellSize + (mobileQuery.matches ? 1 : 2);

      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      cells.length = 0;
      if (!width || !height) return;

      const columns = Math.ceil(width / step);
      const rows = Math.ceil(height / step);
      const sampleCanvas = document.createElement("canvas");
      sampleCanvas.width = Math.ceil(width);
      sampleCanvas.height = Math.ceil(height);
      const sampleContext = sampleCanvas.getContext("2d");
      if (!sampleContext) return;

      const sampleScaleX = sampleCanvas.width / width;
      const sampleScaleY = sampleCanvas.height / height;
      sampleContext.setTransform(sampleScaleX, 0, 0, sampleScaleY, 0, 0);
      sampleContext.fillStyle = "#000";
      sampleContext.fillRect(0, 0, width, height);

      const bannerWidth = width * 0.9;
      const bannerHeight = Math.min(width * 0.24, height * 0.58);
      let fontSize = bannerHeight * 0.8;
      sampleContext.font = `700 ${fontSize}px ${asciiFont}, "Arial Narrow", sans-serif`;
      const textWidth = sampleContext.measureText(wordmark).width;
      if (textWidth > bannerWidth) {
        fontSize *= bannerWidth / textWidth;
      }

      sampleContext.font = `700 ${fontSize}px ${asciiFont}, "Arial Narrow", sans-serif`;
      sampleContext.fillStyle = "#fff";
      sampleContext.textAlign = "center";
      sampleContext.textBaseline = "middle";
      sampleContext.fillText(wordmark, width / 2, height / 2, bannerWidth);

      const image = sampleContext.getImageData(
        0,
        0,
        sampleCanvas.width,
        sampleCanvas.height,
      );

      for (let row = 0; row < rows; row += 1) {
        for (let column = 0; column < columns; column += 1) {
          const x = column * step + cellSize / 2;
          const y = row * step + cellSize / 2;
          const sampleX = Math.min(
            sampleCanvas.width - 1,
            Math.floor(x * sampleScaleX),
          );
          const sampleY = Math.min(
            sampleCanvas.height - 1,
            Math.floor(y * sampleScaleY),
          );
          const offset = (sampleY * sampleCanvas.width + sampleX) * 4;
          const brightness =
            (image.data[offset] * 0.2126 +
              image.data[offset + 1] * 0.7152 +
              image.data[offset + 2] * 0.0722) /
            255;

          if (brightness <= 0.5) continue;

          const baseGlyphIndex = Math.min(
            glyphs.length - 1,
            Math.floor(brightness * glyphs.length),
          );
          cells.push({
            column,
            row,
            x,
            y,
            baseGlyphIndex,
            glyph: randomGlyph(baseGlyphIndex),
            offsetX: 0,
            offsetY: 0,
            velocityX: 0,
            velocityY: 0,
          });
        }
      }

      if (introPending && !reducedMotionQuery.matches) {
        const centerColumn = columns / 2;
        const centerRow = rows / 2;

        for (const cell of cells) {
          const directionX = cell.column - centerColumn;
          const directionY = cell.row - centerRow;
          const distance = Math.hypot(directionX, directionY) || 1;
          const spread = 3 + Math.random() * 6;

          cell.offsetX = (directionX / distance) * spread;
          cell.offsetY = (directionY / distance) * spread;
        }
        introPending = false;
      }

      draw(false);
    };

    const animate = () => {
      if (reducedMotionQuery.matches) return;
      draw(true);
      animationFrame = window.requestAnimationFrame(animate);
    };

    const stopAnimation = () => {
      window.cancelAnimationFrame(animationFrame);
      window.clearInterval(flickerInterval);
      animationFrame = 0;
      flickerInterval = 0;
    };

    const startAnimation = () => {
      stopAnimation();
      if (reducedMotionQuery.matches) {
        pointer = null;
        for (const cell of cells) {
          cell.offsetX = 0;
          cell.offsetY = 0;
          cell.velocityX = 0;
          cell.velocityY = 0;
          cell.glyph = glyphs[cell.baseGlyphIndex];
        }
        draw(false);
        return;
      }

      flickerInterval = window.setInterval(() => {
        for (const cell of cells) {
          cell.glyph = randomGlyph(cell.baseGlyphIndex);
        }
      }, 50);
      animationFrame = window.requestAnimationFrame(animate);
    };

    const updatePointer = (event: PointerEvent) => {
      if (reducedMotionQuery.matches || event.pointerType === "touch") return;
      const bounds = canvas.getBoundingClientRect();
      pointer = {
        x: (event.clientX - bounds.left) / step,
        y: (event.clientY - bounds.top) / step,
      };
      draw(false);
    };
    const releasePointer = () => {
      pointer = null;
      draw(false);
    };
    const updateMotionPreference = () => startAnimation();
    const updateTheme = () => {
      refreshColors();
      draw(false);
    };

    refreshColors();
    rebuildGrid();
    void document.fonts.load(`700 100px ${asciiFont}`).then(() => {
      if (isMounted) rebuildGrid();
    });
    startAnimation();

    const resizeObserver = new ResizeObserver(rebuildGrid);
    resizeObserver.observe(canvas);
    canvas.addEventListener("pointerenter", updatePointer);
    canvas.addEventListener("pointermove", updatePointer);
    canvas.addEventListener("pointerleave", releasePointer);
    reducedMotionQuery.addEventListener("change", updateMotionPreference);
    window.addEventListener("portfolio-theme-change", updateTheme);

    return () => {
      isMounted = false;
      stopAnimation();
      resizeObserver.disconnect();
      canvas.removeEventListener("pointerenter", updatePointer);
      canvas.removeEventListener("pointermove", updatePointer);
      canvas.removeEventListener("pointerleave", releasePointer);
      reducedMotionQuery.removeEventListener("change", updateMotionPreference);
      window.removeEventListener("portfolio-theme-change", updateTheme);
    };
  }, [animateIn, wordmark]);

  return (
    <div
      className="ascii-wordmark-layer"
      role="img"
      aria-label={`${wordmark}, interactive ASCII wordmark`}
    >
      <canvas className="ascii-wordmark-canvas" ref={canvasRef} aria-hidden />
      <style>{`
        .ascii-wordmark-layer {
          position: absolute;
          z-index: 3;
          inset: 0;
        }

        .ascii-wordmark-canvas {
          display: block;
          width: 100%;
          height: 100%;
          cursor: crosshair;
          touch-action: pan-y;
        }
      `}</style>
    </div>
  );
}
