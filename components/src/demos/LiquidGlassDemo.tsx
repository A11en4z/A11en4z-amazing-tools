import { useRef, useState } from "react";
import { LiquidGlass, type LiquidGlassMode } from "../components";

const modes: { value: LiquidGlassMode; label: string }[] = [
  { value: "standard", label: "标准" },
  { value: "polar", label: "极地" },
  { value: "prominent", label: "强折射" },
];

export function LiquidGlassDemo() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<LiquidGlassMode>("standard");
  const [displacementScale, setDisplacementScale] = useState(70);
  const [elasticity, setElasticity] = useState(0.35);
  const [clicks, setClicks] = useState(0);

  return (
    <div className="demo-liquid">
      <div className="liquid-scene" ref={sceneRef}>
        <div className="liquid-backdrop" aria-hidden="true">
          <span>LIQUID GLASS</span>
          <span>折射 · 弯折 · 弹性</span>
          <span>REFRACTION 2026</span>
          <i className="liquid-blob liquid-blob--a" />
          <i className="liquid-blob liquid-blob--b" />
          <i className="liquid-blob liquid-blob--c" />
        </div>
        <div className="liquid-glass-layer">
          <LiquidGlass
            mode={mode}
            displacementScale={displacementScale}
            elasticity={elasticity}
            cornerRadius={28}
            padding="16px 22px"
            mouseContainer={sceneRef}
          >
            <span className="liquid-eyebrow">LIQUID LENS</span>
            <strong className="liquid-title">液态玻璃卡片</strong>
            <span className="liquid-text">移动鼠标观察边缘折射与弹性位移</span>
          </LiquidGlass>
          <LiquidGlass
            mode={mode}
            displacementScale={displacementScale}
            elasticity={elasticity}
            cornerRadius={999}
            padding="10px 22px"
            mouseContainer={sceneRef}
            onClick={() => setClicks((value) => value + 1)}
          >
            <span className="liquid-pill">点击透镜按钮 · {clicks}</span>
          </LiquidGlass>
        </div>
      </div>

      <div className="liquid-controls">
        <div className="demo-row demo-row--center" role="group" aria-label="选择折射模式">
          <span className="demo-caption">折射模式</span>
          {modes.map((item) => (
            <button
              key={item.value}
              type="button"
              className={`at-btn at-btn--sm ${mode === item.value ? "is-active" : ""}`}
              aria-pressed={mode === item.value}
              onClick={() => setMode(item.value)}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="demo-row demo-row--center liquid-sliders">
          <label className="liquid-range">
            <span>折射强度 {displacementScale}</span>
            <input
              type="range"
              min={20}
              max={120}
              step={1}
              value={displacementScale}
              onChange={(event) => setDisplacementScale(Number(event.target.value))}
            />
          </label>
          <label className="liquid-range">
            <span>弹性 {elasticity.toFixed(2)}</span>
            <input
              type="range"
              min={0}
              max={0.8}
              step={0.05}
              value={elasticity}
              onChange={(event) => setElasticity(Number(event.target.value))}
            />
          </label>
        </div>
      </div>
      <p className="demo-note">
        边缘折射基于 SVG 位移滤镜，Safari 与 Firefox 对其支持不完整，位移效果可能不可见。
      </p>
    </div>
  );
}
