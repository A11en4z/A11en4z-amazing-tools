import { useEffect, useMemo, useRef, useState } from "react";
import { BookOpen, Keyboard, Plus, Search, Settings, SlidersHorizontal } from "lucide-react";
import {
  AsyncButton,
  BounceSwitch,
  CommandMenu,
  Popover,
  ToastHost,
  Tooltip,
  notify,
  type CommandEntry,
} from "../components";
import {
  setNativeInputValue,
  useLoop,
  useReducedMotion,
  useReporter,
  wait,
} from "./shared";

/* ---------- 01 消息弹窗 ---------- */

const TOAST_STEPS = 4;

export function ToastPreview({ id }: { id: string }) {
  const reduced = useReducedMotion();
  const report = useReporter(id);
  const [step, setStep] = useState(0);

  useLoop(() => setStep((current) => current + 1), 2200, !reduced);

  useEffect(() => {
    if (reduced) {
      const toastId = notify.success("已记下", {
        description: "下午去取快递",
        duration: 999999,
      });
      report("toast:success-static");
      return () => {
        notify.dismiss(toastId);
      };
    }
    const kind = step % TOAST_STEPS;
    if (kind === 0) {
      notify.success("已记下", { description: "下午去取快递", duration: 1900 });
      report("toast:success");
    } else if (kind === 1) {
      notify.error("没记上", { description: "等会儿再试一次吧", duration: 1900 });
      report("toast:error");
    } else if (kind === 2) {
      report("toast:loading");
      notify.promise(
        new Promise<void>((resolve) => window.setTimeout(resolve, 1050)),
        { loading: "正在整理书架…", success: "书架整理好了", error: "没整理完，等会儿再试" },
      );
    } else {
      notify.message("记得带伞", {
        description: "下午可能会下雨",
        duration: 1900,
      });
      report("toast:message");
    }
    return undefined;
  }, [step, reduced, report]);

  return (
    <div className="pv-wrap pv-toast">
      <ToastHost position="bottom-right" richColors closeButton={false} duration={1900} />
      <div className="pv-toast-hint">
        {reduced ? "prefers-reduced-motion：静态成功态" : "自动循环：成功 / 失败 / 异步 / 消息"}
      </div>
    </div>
  );
}

/* ---------- 02 搜索面板 ---------- */

const COMMAND_ITEMS: { id: string; label: string; group: string; hint?: string; icon: "plus" | "search" | "settings" | "book" | "keyboard"; keywords?: string[] }[] = [
  { id: "new-project", label: "买点水果", group: "操作", hint: "N", icon: "plus", keywords: ["create", "水果"] },
  { id: "search-all", label: "翻翻相册", group: "操作", hint: "/", icon: "search", keywords: ["find", "相册"] },
  { id: "open-settings", label: "打开设置", group: "操作", icon: "settings", keywords: ["preferences", "配置"] },
  { id: "docs", label: "看一集纪录片", group: "跳转", icon: "book", keywords: ["docs", "纪录"] },
  { id: "shortcuts", label: "键盘快捷键", group: "跳转", icon: "keyboard", keywords: ["shortcut", "热键"] },
];

function commandIcon(kind: (typeof COMMAND_ITEMS)[number]["icon"]) {
  if (kind === "plus") return <Plus size={14} aria-hidden="true" />;
  if (kind === "search") return <Search size={14} aria-hidden="true" />;
  if (kind === "settings") return <Settings size={14} aria-hidden="true" />;
  if (kind === "book") return <BookOpen size={14} aria-hidden="true" />;
  return <Keyboard size={14} aria-hidden="true" />;
}

export function CommandPreview({ id }: { id: string }) {
  const reduced = useReducedMotion();
  const report = useReporter(id);
  const [open, setOpen] = useState(false);
  const [chosen, setChosen] = useState("尚未选择");
  const chosenRef = useRef("尚未选择");

  const items: CommandEntry[] = useMemo(
    () =>
      COMMAND_ITEMS.map((item) => ({
        id: item.id,
        label: item.label,
        group: item.group,
        hint: item.hint,
        icon: commandIcon(item.icon),
        keywords: item.keywords,
        onSelect: () => {
          chosenRef.current = item.label;
          setChosen(item.label);
        },
      })),
    [],
  );

  useEffect(() => {
    report(`command:chosen:${chosen}`);
  }, [chosen, report]);

  useEffect(() => {
    if (reduced) {
      setOpen(true);
      report("command:open-static");
      const timer = window.setTimeout(() => {
        const input = document.querySelector<HTMLInputElement>(".at-cmd-input");
        if (input) setNativeInputValue(input, "设置");
      }, 260);
      return () => window.clearTimeout(timer);
    }
    let cancelled = false;
    const run = async () => {
      let round = 0;
      while (!cancelled) {
        setOpen(true);
        report("command:open");
        await wait(420);
        if (cancelled) return;
        const input = document.querySelector<HTMLInputElement>(".at-cmd-input");
        if (!input) {
          await wait(250);
          continue;
        }
        const query = ["设置", "纪录", "水果"][round % 3];
        for (let index = 1; index <= query.length; index += 1) {
          if (cancelled) return;
          setNativeInputValue(input, query.slice(0, index));
          report(`command:query:${query.slice(0, index)}`);
          await wait(190);
        }
        await wait(380);
        if (cancelled) return;
        input.dispatchEvent(
          new KeyboardEvent("keydown", { key: "ArrowDown", code: "ArrowDown", bubbles: true, cancelable: true }),
        );
        await wait(160);
        input.dispatchEvent(
          new KeyboardEvent("keydown", { key: "Enter", code: "Enter", bubbles: true, cancelable: true }),
        );
        await wait(420);
        if (cancelled) return;
        report(`command:selected:${chosenRef.current}`);
        setOpen(false);
        await wait(650);
        round += 1;
      }
    };
    void run();
    return () => {
      cancelled = true;
    };
  }, [reduced, report]);

  return (
    <div className="pv-wrap pv-command">
      <div className="pv-command-status">
        <Search size={12} aria-hidden="true" />
        当前选择：{chosen}
      </div>
      <CommandMenu
        open={open}
        onOpenChange={setOpen}
        items={items}
        placeholder="搜索今天要做的小事…"
        emptyText="没有找到匹配的小事"
        shortcut="Esc"
      />
    </div>
  );
}

/* ---------- 10 气泡提示 ---------- */

function fireEnter(element: HTMLElement) {
  // @floating-ui/react 的 useHover 直接在 reference 上挂原生 mouseenter/mouseleave 监听。
  element.dispatchEvent(new MouseEvent("mouseenter", { clientX: 20, clientY: 20 }));
}

function fireLeave(element: HTMLElement) {
  element.dispatchEvent(new MouseEvent("mouseleave", { relatedTarget: document.body }));
}

export function FloatingPreview({ id }: { id: string }) {
  const reduced = useReducedMotion();
  const report = useReporter(id);
  const rootRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(reduced);

  useEffect(() => {
    if (reduced) {
      setOpen(true);
      report("floating:popover-static");
      return;
    }
    let cancelled = false;
    let tick = 0;
    const say = (label: string) => {
      tick += 1;
      report(`floating:${tick}:${label}`);
    };
    const run = async () => {
      while (!cancelled) {
        setOpen(false);
        const trigger = rootRef.current?.querySelector<HTMLElement>(".at-floating-trigger");
        if (trigger) fireEnter(trigger);
        say("tooltip-open");
        await wait(1500);
        if (cancelled) return;
        if (trigger) fireLeave(trigger);
        say("tooltip-closed");
        await wait(350);
        if (cancelled) return;
        setOpen(true);
        say("popover-open");
        await wait(1500);
        if (cancelled) return;
        setOpen(false);
        say("popover-closed");
        await wait(450);
      }
    };
    void run();
    return () => {
      cancelled = true;
    };
  }, [reduced, report]);

  return (
    <div className="pv-wrap pv-floating" ref={rootRef}>
      <Tooltip placement="top" content="下午记得去取快递。">
        <span className="pv-trigger-chip">悬停查看提示</span>
      </Tooltip>
      <Popover
        placement="bottom"
        open={open}
        onOpenChange={setOpen}
        trigger={
          <>
            <SlidersHorizontal size={13} aria-hidden="true" />
            打开浮层
          </>
        }
      >
        {() => (
          <div className="pv-popover-body">
            <strong>今天的小事</strong>
            <span>晚上给绿萝浇水，周末整理书架。</span>
          </div>
        )}
      </Popover>
    </div>
  );
}

/* ---------- 13 动效控件 ---------- */

export function AnimateControlsPreview({ id }: { id: string }) {
  const reduced = useReducedMotion();
  const report = useReporter(id);
  const rootRef = useRef<HTMLDivElement>(null);
  const [notifyOn, setNotifyOn] = useState(true);
  const [autoSave, setAutoSave] = useState(false);

  useLoop(() => setNotifyOn((value) => !value), 1400, !reduced);
  useLoop(() => setAutoSave((value) => !value), 2300, !reduced);
  useLoop(
    () => {
      const button = rootRef.current?.querySelector<HTMLButtonElement>(".at-async-btn");
      button?.click();
      report("animate:async-click");
    },
    3000,
    !reduced,
  );

  useEffect(() => {
    report(
      `animate:${notifyOn ? "on" : "off"}-${autoSave ? "on" : "off"}${reduced ? "-static" : ""}`,
    );
  }, [notifyOn, autoSave, reduced, report]);

  const handlePublish = () =>
    new Promise<void>((resolve) => {
      window.setTimeout(resolve, 900);
    });

  return (
    <div className="pv-wrap pv-animate" ref={rootRef}>
      <div className="pv-animate-card">
        <BounceSwitch
          label="晚上散步半小时"
          checked={notifyOn}
          onCheckedChange={setNotifyOn}
        />
        <BounceSwitch label="出门记得带伞" checked={autoSave} onCheckedChange={setAutoSave} />
      </div>
      <div className="pv-animate-actions">
        <AsyncButton
          className="at-btn--primary pv-async-btn"
          pendingText="正在整理书架…"
          doneText="书架整理好了"
          onAction={handlePublish}
        >
          整理书架
        </AsyncButton>
      </div>
    </div>
  );
}

export const FEEDBACK_PREVIEWS = {
  "react-toast": ToastPreview,
  "react-command": CommandPreview,
  "react-floating": FloatingPreview,
  "react-animate-ui": AnimateControlsPreview,
} as const;
