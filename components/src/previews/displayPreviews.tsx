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
        <span className="pv-number-label">今日步数</span>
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
  { kicker: "01 / 早晨", title: "今天中午吃牛肉面", text: "出门前记得把垃圾带下去。", tone: "a" },
  { kicker: "02 / 午后", title: "下午去取快递", text: "回来的路上顺手买点水果。", tone: "b" },
  { kicker: "03 / 傍晚", title: "晚上给绿萝浇水", text: "然后再下楼散步半小时。", tone: "c" },
  { kicker: "04 / 周末", title: "周末整理书架", text: "把衬衫也送去干洗店。", tone: "d" },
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
        label="周末日常"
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
  { id: "discover", label: "早上煮个鸡蛋", meta: "自己" },
  { id: "flow", label: "下午取快递", meta: "室友" },
  { id: "build", label: "晚上浇绿萝", meta: "家人" },
  { id: "check", label: "周末整理书架", meta: "朋友" },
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
      <SortableList items={items} onChange={setItems} ariaLabel="日常小事" />
    </div>
  );
}

/* ---------- 09 表格 ---------- */

interface TableRow {
  id: string;
  customer: string;
  amount: number;
  status: "已完成" | "进行中" | "还没做";
}

const TABLE_ROWS: TableRow[] = [
  { id: "AT-2401", customer: "超市", amount: 20, status: "已完成" },
  { id: "AT-2402", customer: "菜市场", amount: 15, status: "进行中" },
  { id: "AT-2403", customer: "快递点", amount: 40, status: "还没做" },
  { id: "AT-2404", customer: "花店", amount: 25, status: "已完成" },
  { id: "AT-2405", customer: "水果摊", amount: 30, status: "进行中" },
];

const TABLE_COLUMNS: ColumnDef<TableRow, unknown>[] = [
  {
    accessorKey: "id",
    header: "编号",
    cell: ({ getValue }) => <span className="pv-mono">{getValue<string>()}</span>,
  },
  { accessorKey: "customer", header: "地点" },
  {
    accessorKey: "amount",
    header: "用时（分钟）",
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
        ariaLabel="日常小事表格"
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
  { id: "s1", title: "晚上给绿萝浇水", meta: "今晚", content: "晚饭后下楼散步半小时。" },
  { id: "s2", title: "把衬衫送去干洗", meta: "明天", content: "回来的路上买点水果。" },
  { id: "s3", title: "给妈妈回个电话", meta: "周末", content: "记得提醒自己带伞。" },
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
      <SpringLayout items={items} defaultOpenIds={["s1"]} ariaLabel="日常安排示例" />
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
