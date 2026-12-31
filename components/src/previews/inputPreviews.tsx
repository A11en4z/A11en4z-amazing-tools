import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { addDays, format } from "date-fns";
import { CircleCheck } from "lucide-react";
import type { Accept } from "react-dropzone";
import {
  BezierEasing,
  DateCalendar,
  FileDropzone,
  OtpInput,
  useBezierEasing,
  type BezierPoints,
} from "../components";
import { useLoop, useReducedMotion, useReporter, wait } from "./shared";

/* ---------- 03 数字输入 ---------- */

type OtpStatus = "idle" | "checking" | "verified";

export function OtpPreview({ id }: { id: string }) {
  const reduced = useReducedMotion();
  const report = useReporter(id);
  const rootRef = useRef<HTMLDivElement>(null);
  const [code, setCode] = useState(reduced ? "123456" : "");
  const [status, setStatus] = useState<OtpStatus>(reduced ? "verified" : "idle");

  useEffect(() => {
    const input = rootRef.current?.querySelector<HTMLInputElement>("input");
    input?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    if (reduced) return;
    let cancelled = false;
    const run = async () => {
      while (!cancelled) {
        setCode("");
        setStatus("idle");
        report("otp:idle");
        await wait(350);
        if (cancelled) return;
        for (let index = 1; index <= 6; index += 1) {
          setCode("123456".slice(0, index));
          report(`otp:typing-${index}`);
          await wait(210);
          if (cancelled) return;
        }
        setStatus("checking");
        report("otp:checking");
        await wait(680);
        if (cancelled) return;
        setStatus("verified");
        report("otp:verified");
        await wait(1700);
      }
    };
    void run();
    return () => {
      cancelled = true;
    };
  }, [reduced, report]);

  useEffect(() => {
    if (reduced) report("otp:verified-static");
  }, [reduced, report]);

  return (
    <div className="pv-wrap pv-otp" ref={rootRef}>
      <OtpInput
        value={code}
        onChange={(value) => setCode(value)}
        disabled={status !== "idle"}
        ariaLabel="输入六位数字"
      />
      <div className={`pv-otp-status pv-otp-status--${status}`} role="status" aria-live="polite">
        {status === "idle" ? (code.length > 0 ? "正在输入…" : "等待输入…") : null}
        {status === "checking" ? "正在核对…" : null}
        {status === "verified" ? (
          <>
            <CircleCheck size={13} aria-hidden="true" /> 核对完成
          </>
        ) : null}
      </div>
    </div>
  );
}

/* ---------- 07 日历 ---------- */

export function CalendarPreview({ id }: { id: string }) {
  const reduced = useReducedMotion();
  const report = useReporter(id);
  const today = useMemo(() => new Date(), []);
  const dates = useMemo(
    () => [today, addDays(today, 1), addDays(today, 2), addDays(today, 5), addDays(today, 12)],
    [today],
  );
  const [index, setIndex] = useState(0);
  const selected = reduced ? today : dates[index % dates.length];

  useLoop(() => setIndex((current) => current + 1), 1500, !reduced);

  useEffect(() => {
    report(`calendar:${reduced ? "static" : index % dates.length}:${format(selected, "yyyy-MM-dd")}`);
  }, [selected, index, dates.length, reduced, report]);

  return (
    <div className="pv-wrap pv-calendar">
      <DateCalendar mode="single" selected={selected} month={selected} />
    </div>
  );
}

/* ---------- 08 文件上传 ---------- */

const DROP_ACCEPT: Accept = {
  "image/*": [".png", ".jpg", ".jpeg", ".webp"],
  "application/pdf": [".pdf"],
};

const SAMPLE_CONTENT = "Amazing Tools sample file. ".repeat(180);

function sampleFile(round: number) {
  const name = round % 2 === 0 ? "买菜清单.pdf" : `阳台照片-${round}.png`;
  const type = round % 2 === 0 ? "application/pdf" : "image/png";
  return new File([SAMPLE_CONTENT], name, { type });
}

export function DropzonePreview({ id }: { id: string }) {
  const reduced = useReducedMotion();
  const report = useReporter(id);
  const rootRef = useRef<HTMLDivElement>(null);
  const [files, setFiles] = useState<File[]>([]);

  useEffect(() => {
    if (reduced) {
      setFiles([sampleFile(0)]);
      report("dropzone:done-static");
      return;
    }
    let cancelled = false;
    const run = async () => {
      let round = 0;
      while (!cancelled) {
        const file = sampleFile(round);
        setFiles([]);
        report("dropzone:idle");
        await wait(500);
        if (cancelled) return;
        const zone = rootRef.current?.querySelector<HTMLElement>(".at-dropzone");
        try {
          if (zone) {
            const enterData = new DataTransfer();
            enterData.items.add(file);
            zone.dispatchEvent(
              new DragEvent("dragenter", { bubbles: true, cancelable: true, dataTransfer: enterData }),
            );
            zone.dispatchEvent(
              new DragEvent("dragover", { bubbles: true, cancelable: true, dataTransfer: enterData }),
            );
          }
        } catch {
          /* 浏览器不支持合成 DataTransfer 时仍走下面的完成态 */
        }
        report("dropzone:dragover");
        await wait(650);
        if (cancelled) return;
        try {
          if (zone) {
            zone.dispatchEvent(new DragEvent("dragleave", { bubbles: true, cancelable: true }));
            const dropData = new DataTransfer();
            dropData.items.add(file);
            zone.dispatchEvent(
              new DragEvent("drop", { bubbles: true, cancelable: true, dataTransfer: dropData }),
            );
          }
        } catch {
          /* 忽略 */
        }
        setFiles((current) =>
          current.some((item) => item.name === file.name) ? current : [...current, file],
        );
        report(`dropzone:done-${file.name}`);
        await wait(1800);
        round += 1;
      }
    };
    void run();
    return () => {
      cancelled = true;
    };
  }, [reduced, report]);

  return (
    <div className="pv-wrap pv-dropzone" ref={rootRef}>
      <FileDropzone
        accept={DROP_ACCEPT}
        maxSize={5 * 1024 * 1024}
        hint="支持 PNG、JPG、WEBP、PDF，单个文件不超过 5 MB"
        files={files}
        onFilesChange={setFiles}
      />
    </div>
  );
}

/* ---------- 14 缓动曲线 ---------- */

const BEZIER_PRESETS: { id: string; label: string; points: BezierPoints }[] = [
  { id: "out", label: "缓出", points: [0.22, 1, 0.36, 1] },
  { id: "in-out", label: "缓入缓出", points: [0.65, 0, 0.35, 1] },
  { id: "in", label: "缓入", points: [0.42, 0, 1, 1] },
  { id: "back", label: "回弹", points: [0.34, 1.56, 0.64, 1] },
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

export function BezierPreview({ id }: { id: string }) {
  const reduced = useReducedMotion();
  const report = useReporter(id);
  const [tick, setTick] = useState(0);
  const [progress, setProgress] = useState(0);
  const handleProgress = useCallback((value: number) => setProgress(value), []);

  useLoop(() => setTick((current) => current + 1), 1200, !reduced);

  const presetIndex = reduced ? 0 : Math.floor(tick / 3) % BEZIER_PRESETS.length;
  const preset = BEZIER_PRESETS[presetIndex];
  const points = preset.points;
  const target = reduced ? 1 : tick % 2 === 0 ? 1 : 0;
  const easing = useBezierEasing(points);

  const curvePath = useMemo(() => {
    const samples = 40;
    const commands: string[] = [];
    for (let index = 0; index <= samples; index += 1) {
      const x = index / samples;
      const y = easing(x);
      commands.push(`${index === 0 ? "M" : "L"} ${toX(x).toFixed(1)} ${toY(y).toFixed(1)}`);
    }
    return commands.join(" ");
  }, [easing]);

  useEffect(() => {
    report(`bezier:${reduced ? "static" : tick}:${preset.id}:${target === 1 ? "forward" : "back"}`);
  }, [preset.id, target, tick, reduced, report]);

  return (
    <div className="pv-wrap pv-bezier">
      <div className="pv-bezier-graph">
        <svg viewBox={`0 0 ${VIEW_SIZE} ${VIEW_SIZE}`} role="img" aria-label="cubic-bezier 缓动曲线">
          <rect x={PAD} y={PAD} width={PLOT_SIZE} height={PLOT_SIZE} rx="12" className="pv-bezier-plot" />
          <line x1={PAD} y1={toY(0)} x2={PAD + PLOT_SIZE} y2={toY(0)} className="pv-bezier-guide" />
          <line x1={PAD} y1={toY(1)} x2={PAD + PLOT_SIZE} y2={toY(1)} className="pv-bezier-guide" />
          <path d={curvePath} className="pv-bezier-curve" />
          <circle cx={toX(1)} cy={toY(1)} r="8" className="pv-bezier-end" />
        </svg>
      </div>
      <div className="pv-bezier-side">
        <div className="pv-bezier-head">
          <span className="pv-bezier-name">{preset.label}</span>
          <span className="pv-bezier-percent">{Math.round(progress * 100)}%</span>
        </div>
        <BezierEasing
          value={target}
          points={points}
          duration={700}
          label="缓动进度"
          onProgress={handleProgress}
        />
        <code className="pv-bezier-formula">
          cubic-bezier({points.map((point) => point.toFixed(2)).join(", ")})
        </code>
      </div>
    </div>
  );
}

export const INPUT_PREVIEWS = {
  "react-otp": OtpPreview,
  "react-calendar": CalendarPreview,
  "react-dropzone": DropzonePreview,
  "react-bezier-easing": BezierPreview,
} as const;
