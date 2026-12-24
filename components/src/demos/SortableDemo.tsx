import { useState } from "react";
import { RotateCcw } from "lucide-react";
import { SortableList, type SortableItem } from "../components";

const initialItems: SortableItem[] = [
  { id: "discover", label: "梳理用户要完成的任务", meta: "调研" },
  { id: "flow", label: "画出关键路径", meta: "设计" },
  { id: "build", label: "搭建第一个可运行版本", meta: "开发" },
  { id: "check", label: "在真实设备上走查", meta: "验证" },
  { id: "ship", label: "整理交付说明", meta: "发布" },
];

export function SortableDemo() {
  const [items, setItems] = useState(initialItems);

  return (
    <div className="demo-sortable">
      <SortableList items={items} onChange={setItems} ariaLabel="任务步骤" />
      <div className="demo-row demo-row--between">
        <p className="demo-caption">
          拖动左侧手柄调整顺序；键盘可用空格拾起、方向键移动、空格放下
        </p>
        <button type="button" className="at-btn at-btn--sm" onClick={() => setItems(initialItems)}>
          <RotateCcw size={14} aria-hidden="true" />
          恢复初始顺序
        </button>
      </div>
    </div>
  );
}
