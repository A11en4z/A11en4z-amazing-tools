import { useRef, useState } from "react";
import { SpringLayout, type SpringLayoutItem } from "../components";

const initialItems: SpringLayoutItem[] = [
  {
    id: "motion-1",
    title: "视觉规范",
    meta: "UI",
    content: (
      <p className="spring-text">
        展开或收起时，内容高度会沿弹簧过渡，下面的卡片同步让位，不会出现跳变。
      </p>
    ),
  },
  {
    id: "motion-2",
    title: "布局过渡",
    meta: "LAYOUT",
    content: (
      <p className="spring-text">
        点击下方“打乱顺序”，卡片位置变化由 Motion 的 layout 能力自动补间。
      </p>
    ),
  },
  {
    id: "motion-3",
    title: "出入场动画",
    meta: "SPRING",
    content: (
      <p className="spring-text">
        添加或移除条目时，AnimatePresence 与弹簧过渡共同处理透明度、缩放与高度。
      </p>
    ),
  },
];

export function SpringLayoutDemo() {
  const [items, setItems] = useState<SpringLayoutItem[]>(initialItems);
  const nextIdRef = useRef(initialItems.length + 1);

  const addItem = () => {
    const id = nextIdRef.current;
    nextIdRef.current += 1;
    setItems((previous) => [
      ...previous,
      {
        id: `motion-${id}`,
        title: `新增模块 ${String(id).padStart(2, "0")}`,
        meta: "NEW",
        content: (
          <p className="spring-text">
            这是新加入的条目，出入场和相邻卡片的位置变化都使用弹簧动画。
          </p>
        ),
      },
    ]);
  };

  const shuffle = () => {
    setItems((previous) => {
      const next = [...previous];
      for (let index = next.length - 1; index > 0; index -= 1) {
        const target = Math.floor(Math.random() * (index + 1));
        [next[index], next[target]] = [next[target], next[index]];
      }
      return next;
    });
  };

  const removeLast = () => {
    setItems((previous) => (previous.length > 1 ? previous.slice(0, -1) : previous));
  };

  return (
    <div className="demo-spring">
      <SpringLayout items={items} defaultOpenIds={["motion-1"]} ariaLabel="弹簧布局示例" />
      <div className="demo-row demo-row--center">
        <button type="button" className="at-btn at-btn--sm at-btn--primary" onClick={addItem}>
          添加卡片
        </button>
        <button type="button" className="at-btn at-btn--sm" onClick={shuffle}>
          打乱顺序
        </button>
        <button
          type="button"
          className="at-btn at-btn--sm"
          onClick={removeLast}
          disabled={items.length <= 1}
        >
          移除末项
        </button>
      </div>
      <p className="demo-note">
        展开、添加、移除与重排均由 motion/react 的 layout 与弹簧过渡驱动。
      </p>
    </div>
  );
}
