import { useCallback, useEffect, useRef, useState } from "react";

/** 把预览状态上报给父页面（用于懒挂载后的状态观测），同时写到 iframe 根节点。 */
export function reportPreviewState(id: string, state: string | number) {
  const text = String(state);
  const root = document.documentElement;
  root.dataset.previewState = text;
  root.dataset.previewTick = String((Number(root.dataset.previewTick) || 0) + 1);
  root.dataset.previewId = id;
  try {
    if (window.parent && window.parent !== window) {
      window.parent.postMessage({ type: "at-preview-state", id, state: text }, "*");
    }
  } catch {
    /* 跨域 iframe 下忽略 */
  }
}

export function useReporter(id: string) {
  return useCallback((state: string | number) => reportPreviewState(id, state), [id]);
}

export function useReducedMotion() {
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

/** 自动循环定时器；callback 始终使用最新闭包。 */
export function useLoop(callback: () => void, delay: number, enabled = true) {
  const ref = useRef(callback);
  useEffect(() => {
    ref.current = callback;
  }, [callback]);

  useEffect(() => {
    if (!enabled) return;
    const timer = window.setInterval(() => ref.current(), delay);
    return () => window.clearInterval(timer);
  }, [delay, enabled]);
}

export function wait(ms: number) {
  return new Promise<void>((resolve) => window.setTimeout(resolve, ms));
}

export function setNativeInputValue(input: HTMLInputElement, value: string) {
  const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set;
  if (setter) setter.call(input, value);
  else input.value = value;
  input.dispatchEvent(new Event("input", { bubbles: true }));
}
