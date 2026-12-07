"use client";

import { MousePointer2 } from "lucide-react";
import {
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";

type EditorLayout = {
  left: number;
  top: number;
  width: number;
  height: number;
};

type ResizeHandle = "nw" | "ne" | "sw" | "se";
type EditorAction =
  | {
      type: "move";
      dragging: boolean;
      startX: number;
      startY: number;
      layout: EditorLayout;
    }
  | {
      type: "resize";
      dragging: boolean;
      handle: ResizeHandle;
      startX: number;
      startY: number;
      layout: EditorLayout;
    };

const resizeHandles: ResizeHandle[] = ["nw", "ne", "sw", "se"];

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function resizeLayout(
  layout: EditorLayout,
  handle: ResizeHandle,
  deltaX: number,
  deltaY: number,
): EditorLayout {
  const right = layout.left + layout.width;
  const bottom = layout.top + layout.height;
  let { left, top } = layout;
  let nextRight = right;
  let nextBottom = bottom;

  if (handle.includes("w")) {
    left = clamp(left + deltaX, 0, right - 12);
  } else {
    nextRight = clamp(right + deltaX, left + 12, 100);
  }

  if (handle.includes("n")) {
    top = clamp(top + deltaY, 0, bottom - 18);
  } else {
    nextBottom = clamp(bottom + deltaY, top + 18, 100);
  }

  return {
    left,
    top,
    width: nextRight - left,
    height: nextBottom - top,
  };
}

export default function OfflineEditorCanvas() {
  const canvasRef = useRef<HTMLDivElement>(null);
  const actionRef = useRef<EditorAction | null>(null);
  const [layout, setLayout] = useState<EditorLayout>({
    left: 10,
    top: 24,
    width: 80,
    height: 50,
  });
  const [animationIndex, setAnimationIndex] = useState(-1);
  const [cursor, setCursor] = useState({ x: 0, y: 0, visible: false });

  const beginAction = (event: PointerEvent<HTMLDivElement>) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const actionTarget = target.closest<HTMLElement>("[data-editor-action]");
    const actionName = actionTarget?.dataset.editorAction;
    if (!actionTarget || !actionName) return;

    const bounds = canvasRef.current?.getBoundingClientRect();
    if (!bounds) return;

    const startX = ((event.clientX - bounds.left) / bounds.width) * 100;
    const startY = ((event.clientY - bounds.top) / bounds.height) * 100;

    if (actionName === "move") {
      actionRef.current = { type: "move", dragging: false, startX, startY, layout };
      return;
    }

    const handle = resizeHandles.find(
      (candidate) => actionName === `resize-${candidate}`,
    );
    if (handle) {
      actionRef.current = {
        type: "resize",
        dragging: false,
        handle,
        startX,
        startY,
        layout,
      };
    }
  };

  const updatePointer = (event: PointerEvent<HTMLDivElement>) => {
    const bounds = canvasRef.current?.getBoundingClientRect();
    if (!bounds) return;

    if (event.pointerType === "mouse") {
      setCursor({
        x: ((event.clientX - bounds.left) / bounds.width) * 100,
        y: ((event.clientY - bounds.top) / bounds.height) * 100,
        visible: true,
      });
    }

    const action = actionRef.current;
    if (!action) return;

    const currentX = ((event.clientX - bounds.left) / bounds.width) * 100;
    const currentY = ((event.clientY - bounds.top) / bounds.height) * 100;
    const deltaX = currentX - action.startX;
    const deltaY = currentY - action.startY;

    if (!action.dragging) {
      if (Math.hypot(deltaX, deltaY) < 0.3) return;
      event.currentTarget.setPointerCapture(event.pointerId);
      actionRef.current = { ...action, dragging: true };
    }

    if (action.type === "move") {
      setLayout({
        ...action.layout,
        left: clamp(action.layout.left + deltaX, 0, 100 - action.layout.width),
        top: clamp(action.layout.top + deltaY, 0, 100 - action.layout.height),
      });
      return;
    }

    setLayout(resizeLayout(action.layout, action.handle, deltaX, deltaY));
  };

  const moveWithKeyboard = (event: KeyboardEvent<HTMLButtonElement>) => {
    const delta = event.shiftKey ? 5 : 1;
    const movement = {
      ArrowLeft: { x: -delta, y: 0 },
      ArrowRight: { x: delta, y: 0 },
      ArrowUp: { x: 0, y: -delta },
      ArrowDown: { x: 0, y: delta },
    }[event.key];

    if (!movement) return;
    event.preventDefault();
    setLayout((current) => ({
      ...current,
      left: clamp(current.left + movement.x, 0, 100 - current.width),
      top: clamp(current.top + movement.y, 0, 100 - current.height),
    }));
  };

  const resizeWithKeyboard = (
    event: KeyboardEvent<HTMLButtonElement>,
    handle: ResizeHandle,
  ) => {
    const delta = event.shiftKey ? 5 : 1;
    const movement = {
      ArrowLeft: { x: -delta, y: 0 },
      ArrowRight: { x: delta, y: 0 },
      ArrowUp: { x: 0, y: -delta },
      ArrowDown: { x: 0, y: delta },
    }[event.key];

    if (!movement) return;
    event.preventDefault();
    setLayout((current) =>
      resizeLayout(current, handle, movement.x, movement.y),
    );
  };

  const endAction = () => {
    actionRef.current = null;
  };

  return (
    <div
      className="offline-editor-canvas"
      ref={canvasRef}
      role="group"
      aria-label="Graphics editing canvas"
      onPointerDown={beginAction}
      onPointerMove={updatePointer}
      onPointerUp={endAction}
      onPointerCancel={endAction}
      onPointerLeave={() =>
        setCursor((current) => ({ ...current, visible: false }))
      }
    >
      <div
        className="editor-text-layer"
        data-editor-action="move"
        style={{
          left: `${layout.left}%`,
          top: `${layout.top}%`,
          width: `${layout.width}%`,
          height: `${layout.height}%`,
        }}
      >
        <h2 className="editor-text-heading" id="next-section-title">
          <button
            className="editor-text-button"
            type="button"
            data-animation={animationIndex}
            aria-describedby="offline-editor-hint offline-editor-keyboard-help"
            onClick={() =>
              setAnimationIndex((index) => (index + 1) % 3)
            }
            onKeyDown={moveWithKeyboard}
          >
            Graphics
          </button>
        </h2>
        {resizeHandles.map((handle) => (
          <button
            className={`editor-resize-handle editor-resize-handle--${handle}`}
            data-editor-action={`resize-${handle}`}
            key={handle}
            type="button"
            aria-label={`Resize Graphics from the ${handle} corner`}
            onKeyDown={(event) => resizeWithKeyboard(event, handle)}
          />
        ))}
      </div>
      <span
        className={`editor-cursor${cursor.visible ? " is-visible" : ""}`}
        aria-hidden="true"
        style={{ left: `${cursor.x}%`, top: `${cursor.y}%` }}
      >
        <MousePointer2 size={20} strokeWidth={1.8} />
      </span>
      <p className="offline-editor-hint" id="offline-editor-hint">
        CLICK THE TITLE TO ANIMATE · DRAG TO MOVE · DRAG CORNERS TO RESIZE
      </p>
      <span className="sr-only" id="offline-editor-keyboard-help">
        Use the arrow keys to move the title or resize it with a focused corner
        handle. Hold Shift with an arrow key for a larger adjustment.
      </span>
    </div>
  );
}
