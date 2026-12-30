import bezierEasing from "bezier-easing";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";

export type BezierPoints = readonly [number, number, number, number];

export const BEZIER_DEFAULT_POINTS: BezierPoints = [0.22, 1, 0.36, 1];

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function createBezierEasing(points: BezierPoints = BEZIER_DEFAULT_POINTS) {
  const [x1, y1, x2, y2] = points;
  return bezierEasing(clamp(x1, 0, 1), y1, clamp(x2, 0, 1), y2);
}

export function useBezierEasing(points: BezierPoints = BEZIER_DEFAULT_POINTS) {
  const [x1, y1, x2, y2] = points;
  return useMemo(() => createBezierEasing([x1, y1, x2, y2]), [x1, y1, x2, y2]);
}

function useReducedMotionPreference() {
  const [reduced, setReduced] = useState(() =>
    typeof window === "undefined"
      ? false
      : window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReduced(query.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  return reduced;
}

export interface BezierEasingProps {
  value: number;
  points?: BezierPoints;
  duration?: number;
  label?: string;
  className?: string;
  onProgress?: (progress: number) => void;
  children?: (progress: number) => ReactNode;
}

export function BezierEasing({
  value,
  points = BEZIER_DEFAULT_POINTS,
  duration = 700,
  label,
  className = "",
  onProgress,
  children,
}: BezierEasingProps) {
  const reduceMotion = useReducedMotionPreference();
  const easing = useBezierEasing(points);
  const target = clamp(value, 0, 1);
  const [display, setDisplay] = useState(target);
  const displayRef = useRef(target);

  useEffect(() => {
    if (reduceMotion || duration <= 0) {
      displayRef.current = target;
      setDisplay(target);
      onProgress?.(target);
      return;
    }

    const from = displayRef.current;
    if (Math.abs(from - target) < 0.0001) {
      displayRef.current = target;
      setDisplay(target);
      onProgress?.(target);
      return;
    }

    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const next = from + (target - from) * easing(t);
      displayRef.current = next;
      setDisplay(next);
      onProgress?.(next);
      if (t < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        displayRef.current = target;
        setDisplay(target);
        onProgress?.(target);
      }
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, duration, easing, reduceMotion, onProgress]);

  if (children) return <>{children(display)}</>;

  return (
    <div
      className={["at-bezier", className].filter(Boolean).join(" ")}
      role="progressbar"
      aria-label={label ?? "缓动进度"}
      aria-valuemin={0}
      aria-valuemax={1}
      aria-valuenow={Number(clamp(display, 0, 1).toFixed(3))}
    >
      <div className="at-bezier-track">
        <span className="at-bezier-fill" style={{ width: `${display * 100}%` }} />
      </div>
      {label ? <span className="at-bezier-label">{label}</span> : null}
    </div>
  );
}
