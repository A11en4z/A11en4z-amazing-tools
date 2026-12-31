import { useEffect, useRef, useState } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import {
  Carousel,
  DataTable,
  LiquidGlass,
  NumberTicker,
  SortableList,
  SpringLayout,
  type LiquidGlassMode,
  type SortableItem,
  type SpringLayoutItem,
} from "../components";
import { useLoop, useReducedMotion, useReporter } from "./shared";

/* ---------- 04 数字滚动 ---------- */

const NUMBER_VALUES = [128450, 84320, 246780, 59300];

export function NumberPreview({ id }: { id: string }) {
  const reduced = useReducedMotion();
  const report = useReporter(id);
  const [index, setIndex] = useState(0);
  const value = reduced ? NUMBER_VALUES[0] : NUMBER_VALUES[index % NUMBER_VALUES.length];

  useLoop(() => setIndex((current) => current + 1), 2100, !reduced);
  useEffect(() => {
    report(`number:${value}`);
  }, [value, report]);

  return (
    <div className="pv-wrap pv-number">
      <div className="pv-number-main">
        <span className="pv-number-label">本月访问</span>
        <NumberTicker value={value} format={{ maximumFractionDigits: 0 }} />
      </div>
      <div className="pv-number-sub">
        <NumberTicker
          value={value}
          format={{ style: "currency", currency: "CNY", maximumFractionDigits: 0 }}
        />
        <span className="pv-number-dot" aria-hidden="true" />
        <NumberTicker value={value} format={{ notation: "compact", maximumFractionDigits: 1 }} />
      </div>
    </div>
  );
}

/* ---------- 05 轮播图 ---------- */

const CAROUSEL_SLIDES = [
  { kicker: "01 / 发现", title: "先把问题看全", text: "从真实入口出发，记录每一步任务。", tone: "a" },
  { kicker: "02 / 结构", title: "让秩序自己说话", text: "层级、间距和对比度决定可读性。", tone: "b" },
  { kicker: "03 / 反馈", title: "每个动作都有回应", text: "加载、空数据与成功状态都值得设计。", tone: "c" },
  { kicker: "04 / 可达", title: "键盘也能走得通", text: "焦点可见，动效可以随时停下来。", tone: "d" },
];

export function CarouselPreview({ id }: { id: string }) {
  const reduced = useReducedMotion();
  const report = useReporter(id);
  const rootRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  useLoop(
    () => {
      const next = rootRef.current?.querySelector<HTMLButtonElement>('button[aria-label="下一张"]');
      next?.click();
      setIndex((current) => (current + 1) % CAROUSEL_SLIDES.length);
    },
    2000,
    !reduced,
  );

  useEffect(() => {
    report(`carousel:slide-${reduced ? 1 : index + 1}`);
  }, [index, reduced, report]);

  return (
    <div className="pv-wrap pv-carousel" ref={rootRef}>
      <Carousel
        label="设计流程"
        slides={CAROUSEL_SLIDES.map((slide) => (
          <article key={slide.kicker} className={`pv-slide pv-slide--${slide.tone}`}>
            <span className="pv-slide-kicker">{slide.kicker}</span>
            <strong className="pv-slide-title">{slide.title}</strong>
            <span className="pv-slide-text">{slide.text}</span>
          </article>
        ))}
      />
    </div>
  );
}

/* ---------- 06 拖拽排序 ---------- */

const SORTABLE_BASE: SortableItem[] = [
  { id: "discover", label: "梳理用户任务", meta: "调研" },
  { id: "flow", label: "画出关键路径", meta: "设计" },
  { id: "build", label: "搭建可运行版本", meta: "开发" },
  { id: "check", label: "真实设备走查", meta: "验证" },
];

export function SortablePreview({ id }: { id: string }) {
  const reduced = useReducedMotion();
  const report = useReporter(id);
  const [items, setItems] = useState<SortableItem[]>(SORTABLE_BASE);

  useLoop(
    () =>
      setItems((current) => {
        if (current.length < 2) return current;
        const [first, ...rest] = current;
        return [...rest, first];
      }),
    1900,
    !reduced,
  );

  useEffect(() => {
    report(`sortable:${items.map((item) => item.id).join(">")}`);
  }, [items, report]);

  return (
    <div className="pv-wrap pv-sortable">
      <SortableList items={items} onChange={setItems} ariaLabel="任务步骤" />
    </div>
  );
}

/* ---------- 09 表格 ---------- */

interface TableRow {
  id: string;
  customer: string;
  amount: number;
  status: "已付款" | "待处理" | "已发货";
}

const TABLE_ROWS: TableRow[] = [
  { id: "AT-2401", customer: "林间书店", amount: 12800, status: "已付款" },
  { id: "AT-2402", customer: "山岚咖啡", amount: 4260, status: "已发货" },
  { id: "AT-2403", customer: "青禾设计", amount: 23800, status: "待处理" },
  { id: "AT-2404", customer: "北岸设计", amount: 6800, status: "已付款" },
  { id: "AT-2405", customer: "云杉教育", amount: 15900, status: "已发货" },
];

const TABLE_COLUMNS: ColumnDef<TableRow, unknown>[] = [
  {
    accessorKey: "id",
    header: "订单",
    cell: ({ getValue }) => <span className="pv-mono">{getValue<string>()}</span>,
  },
  { accessorKey: "customer", header: "客户" },
  {
    accessorKey: "amount",
    header: "金额",
    cell: ({ getValue }) => <span className="pv-mono">{getValue<number>().toLocaleString("zh-CN")}</span>,
  },
  {
    accessorKey: "status",
    header: "状态",
    cell: ({ getValue }) => <span className="pv-pill">{getValue<TableRow["status"]>()}</span>,
  },
];

export function TablePreview({ id }: { id: string }) {
  const reduced = useReducedMotion();
  const report = useReporter(id);
  const rootRef = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);

  useLoop(() => setStep((current) => current + 1), 1600, !reduced);

  useEffect(() => {
    if (reduced) {
      report("table:initial");
      return;
    }
    const buttons = rootRef.current?.querySelectorAll<HTMLButtonElement>(".at-table-sort");
    const order = [2, 1, 3, 0];
    if (buttons && buttons.length > 0) {
      buttons[order[step % order.length] % buttons.length]?.click();
    }
    const timer = window.setTimeout(() => {
      const firstCell = rootRef.current?.querySelector(".at-table tbody tr td")?.textContent ?? "";
      report(`table:step-${step}:${firstCell}`);
    }, 90);
    return () => window.clearTimeout(timer);
  }, [step, reduced, report]);

  return (
    <div className="pv-wrap pv-table" ref={rootRef}>
      <DataTable
        data={TABLE_ROWS}
        columns={TABLE_COLUMNS}
        pageSize={3}
        initialSorting={[{ id: "amount", desc: true }]}
        ariaLabel="示例订单表格"
      />
    </div>
  );
}

/* ---------- 11 液态玻璃 ---------- */

const GLASS_MODES: LiquidGlassMode[] = ["standard", "polar", "prominent"];

export function LiquidGlassPreview({ id }: { id: string }) {
  const reduced = useReducedMotion();
  const report = useReporter(id);
  const sceneRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<LiquidGlassMode>("standard");
  const tickRef = useRef(0);

  useEffect(() => {
    if (!reduced) return;
    const scene = sceneRef.current;
    if (scene) {
      const rect = scene.getBoundingClientRect();
      scene.dispatchEvent(
        new MouseEvent("mousemove", {
          bubbles: true,
          clientX: rect.left + rect.width * 0.5,
          clientY: rect.top + rect.height * 0.5,
        }),
      );
    }
    report(`liquid:${mode}:center`);
  }, [reduced, report, mode]);

  useLoop(
    () => {
      const scene = sceneRef.current;
      if (!scene) return;
      const tick = tickRef.current;
      tickRef.current += 1;
      const rect = scene.getBoundingClientRect();
      const angle = (tick / 6) * Math.PI * 2;
      const x = rect.left + rect.width * (0.5 + 0.33 * Math.cos(angle));
      const y = rect.top + rect.height * (0.5 + 0.27 * Math.sin(angle));
      scene.dispatchEvent(new MouseEvent("mousemove", { bubbles: true, clientX: x, clientY: y }));
      if (tick > 0 && tick % 5 === 0) {
        setMode((current) => GLASS_MODES[(GLASS_MODES.indexOf(current) + 1) % GLASS_MODES.length]);
      }
      report(`liquid:${mode}:${Math.round(x)}-${Math.round(y)}`);
    },
    700,
    !reduced,
  );

  return (
    <div className="pv-wrap pv-liquid">
      <div className="pv-liquid-scene" ref={sceneRef}>
        <div className="pv-liquid-backdrop" aria-hidden="true">
          <span>LIQUID GLASS</span>
          <span>折射 · 弯折 · 弹性</span>
          <i className="pv-blob pv-blob--a" />
          <i className="pv-blob pv-blob--b" />
          <i className="pv-blob pv-blob--c" />
        </div>
        <div className="pv-liquid-layer">
          <LiquidGlass
            mode={mode}
            displacementScale={70}
            elasticity={0.35}
            cornerRadius={20}
            padding="10px 16px"
            mouseContainer={sceneRef}
          >
            <span className="pv-liquid-eyebrow">LIQUID LENS</span>
            <strong className="pv-liquid-title">液态玻璃卡片</strong>
          </LiquidGlass>
        </div>
      </div>
    </div>
  );
}

/* ---------- 12 弹簧布局 ---------- */

const SPRING_BASE: SpringLayoutItem[] = [
  { id: "s1", title: "视觉规范", meta: "UI", content: "展开或收起时内容高度沿弹簧过渡。" },
  { id: "s2", title: "布局过渡", meta: "LAYOUT", content: "卡片位置变化由 layout 动画补间。" },
  { id: "s3", title: "出入场动画", meta: "SPRING", content: "移除条目时由弹簧处理透明度与高度。" },
];

export function SpringLayoutPreview({ id }: { id: string }) {
  const reduced = useReducedMotion();
  const report = useReporter(id);
  const rootRef = useRef<HTMLDivElement>(null);
  const tickRef = useRef(0);
  const [items, setItems] = useState<SpringLayoutItem[]>(SPRING_BASE);

  useLoop(
    () => {
      const tick = tickRef.current;
      tickRef.current += 1;
      const triggers = rootRef.current?.querySelectorAll<HTMLButtonElement>("button.at-spring-trigger");
      if (triggers && triggers.length > 0) {
        triggers[tick % Math.min(2, triggers.length)]?.click();
      }
      if (tick > 0 && tick % 5 === 4) {
        setItems((current) => [...current].reverse());
      }
      report(`spring:step-${tick}:${items.map((item) => item.id).join(">")}`);
    },
    1500,
    !reduced,
  );

  useEffect(() => {
    report(`spring:${reduced ? "static" : "init"}:${items.map((item) => item.id).join(">")}`);
  }, [items, reduced, report]);

  return (
    <div className="pv-wrap pv-spring" ref={rootRef}>
      <SpringLayout items={items} defaultOpenIds={["s1"]} ariaLabel="弹簧布局示例" />
    </div>
  );
}

/* 导出给入口映射用 */
export const DISPLAY_PREVIEWS = {
  "react-number": NumberPreview,
  "react-carousel": CarouselPreview,
  "react-sortable": SortablePreview,
  "react-table": TablePreview,
  "react-liquid-glass": LiquidGlassPreview,
  "react-motion": SpringLayoutPreview,
} as const;

export type DisplayPreviewId = keyof typeof DISPLAY_PREVIEWS;
