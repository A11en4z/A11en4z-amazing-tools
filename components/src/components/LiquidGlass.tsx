import LiquidGlassEffect from "liquid-glass-react";
import { useReducedMotion } from "motion/react";
import type { CSSProperties, ReactNode, RefObject } from "react";

export type LiquidGlassMode = "standard" | "polar" | "prominent" | "shader";

export interface LiquidGlassProps {
  children: ReactNode;
  displacementScale?: number;
  blurAmount?: number;
  saturation?: number;
  aberrationIntensity?: number;
  elasticity?: number;
  cornerRadius?: number;
  padding?: string;
  mode?: LiquidGlassMode;
  overLight?: boolean;
  onClick?: () => void;
  mouseContainer?: RefObject<HTMLElement | null> | null;
  className?: string;
  style?: CSSProperties;
}

export function LiquidGlass({
  children,
  elasticity = 0.15,
  mode = "standard",
  onClick,
  className = "",
  style,
  ...rest
}: LiquidGlassProps) {
  const reduceMotion = useReducedMotion();

  const glass = (
    <LiquidGlassEffect
      className="at-liquid-glass"
      elasticity={reduceMotion ? 0 : elasticity}
      mode={mode}
      onClick={onClick ? () => {} : undefined}
      style={{ position: "relative", top: "50%", left: "50%", ...style }}
      {...rest}
    >
      <div className="at-liquid-glass-content">{children}</div>
    </LiquidGlassEffect>
  );

  const frame = (
    <div className={["at-liquid-glass-frame", className].filter(Boolean).join(" ")}>
      {glass}
    </div>
  );

  if (!onClick) return frame;

  return (
    <button type="button" className="at-liquid-glass-trigger" onClick={onClick}>
      {frame}
    </button>
  );
}
