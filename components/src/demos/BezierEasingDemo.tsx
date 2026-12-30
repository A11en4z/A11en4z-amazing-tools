import { useCallback, useMemo, useState } from "react";
import { BezierEasing, useBezierEasing, type BezierPoints } from "../components";

const presets: { id: string; label: string; points: BezierPoints }[] = [
  { id: "out", label: "缓出", points: [0.22, 1, 0.36, 1] },
  { id: "in-out", label: "缓入缓出", points: [0.65, 0, 0.35, 1] },
  { id: "in", label: "缓入", points: [0.42, 0, 1, 1] },
  { id: "back", label: "回弹", points: [0.34, 1.56, 0.64, 1] },
  { id: "linear", label: "线性", points: [0, 0, 1, 1] },
];

const VIEW_SIZE = 260;
const PAD = 30;
const PLOT_SIZE = VIEW_SIZE - PAD * 2;
const Y_MIN = -0.5;
const Y_MAX = 1.7;

function toX(x: number) {
  return PAD + x * PLOT_SIZE;
}

function toY(y: number) {
  return PAD + ((Y_MAX - y) / (Y_MAX - Y_MIN)) * PLOT_SIZE;
}

export function BezierEasingDemo() {
  const [presetId, setPresetId] = useState("out");
  const [points, setPoints] = useState<BezierPoints>(presets[0].points);
  const [target, setTarget] = useState(0);
  const [progress, setProgress] = useState(0);
  const easing = useBezierEasing(points);

  const handleProgress = useCallback((value: number) => setProgress(value), []);

  const curvePath = useMemo(() => {
    const samples = 48;
    const commands: string[] = [];
    for (let index = 0; index <= samples; index += 1) {
      const x = index / samples;
      const y = easing(x);
      commands.push(
        `${index === 0 ? "M" : "L"} ${toX(x).toFixed(2)} ${toY(y).toFixed(2)}`,
      );
    }
    return commands.join(" ");
  }, [easing]);

  const updatePoint = (index: number, value: number) => {
    setPresetId("custom");
    setPoints((previous) => {
      const next = [...previous] as [number, number, number, number];
      next[index] = value;
      return next as BezierPoints;
    });
  };

  const applyPreset = (id: string, nextPoints: BezierPoints) => {
    setPresetId(id);
    setPoints(nextPoints);
  };

  const play = () => setTarget((value) => (value === 1 ? 0 : 1));

  const sliders: { index: number; label: string; min: number; max: number; step: number }[] = [
    { index: 0, label: "P1.x", min: 0, max: 1, step: 0.01 },
    { index: 1, label: "P1.y", min: -0.5, max: 1.7, step: 0.01 },
    { index: 2, label: "P2.x", min: 0, max: 1, step: 0.01 },
    { index: 3, label: "P2.y", min: -0.5, max: 1.7, step: 0.01 },
  ];

  return (
    <div className="demo-bezier">
      <div className="bezier-top">
        <div className="bezier-graph">
          <span className="number-label">缓动曲线</span>
          <svg viewBox={`0 0 ${VIEW_SIZE} ${VIEW_SIZE}`} role="img" aria-label="cubic-bezier 缓动曲线">
            <rect x={PAD} y={PAD} width={PLOT_SIZE} height={PLOT_SIZE} rx="8" className="bezier-plot" />
            <line x1={PAD} y1={toY(0)} x2={PAD + PLOT_SIZE} y2={toY(0)} className="bezier-guide" />
            <line x1={PAD} y1={toY(1)} x2={PAD + PLOT_SIZE} y2={toY(1)} className="bezier-guide" />
            <path d={curvePath} className="bezier-curve" />
            <circle cx={toX(1)} cy={toY(1)} r="4" className="bezier-end" />
          </svg>
          <code className="bezier-formula">
            cubic-bezier({points.map((point) => point.toFixed(2)).join(", ")})
          </code>
        </div>

        <div className="bezier-panel">
          <div className="bezier-presets" role="group" aria-label="缓动预设">
            {presets.map((preset) => (
              <button
                key={preset.id}
                type="button"
                className={`at-btn at-btn--sm ${presetId === preset.id ? "is-active" : ""}`}
                aria-pressed={presetId === preset.id}
                onClick={() => applyPreset(preset.id, preset.points)}
              >
                {preset.label}
              </button>
            ))}
          </div>

          <div className="bezier-sliders">
            {sliders.map((slider) => (
              <label key={slider.label} className="bezier-range">
                <span>{slider.label}</span>
                <input
                  type="range"
                  min={slider.min}
                  max={slider.max}
                  step={slider.step}
                  value={points[slider.index]}
                  onChange={(event) => updatePoint(slider.index, Number(event.target.value))}
                />
                <output>{points[slider.index].toFixed(2)}</output>
              </label>
            ))}
          </div>

          <div className="bezier-preview">
            <div className="demo-row demo-row--between">
              <span className="number-label">进度预览</span>
              <span className="bezier-percent">{Math.round(progress * 100)}%</span>
            </div>
            <BezierEasing
              value={target}
              points={points}
              duration={900}
              label="缓动进度"
              onProgress={handleProgress}
            />
            <button type="button" className="at-btn at-btn--sm at-btn--primary" onClick={play}>
              {target === 1 ? "回到起点" : "播放缓动"}
            </button>
          </div>
        </div>
      </div>
      <p className="demo-note">
        曲线预览、滑块数值与进度条全部由 bezier-easing 计算，切换预设后会按新的 cubic-bezier 重新播放。
      </p>
    </div>
  );
}
