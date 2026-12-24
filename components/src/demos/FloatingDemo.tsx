import { useState } from "react";
import type { Placement } from "@floating-ui/react";
import { SlidersHorizontal } from "lucide-react";
import { Popover, Tooltip } from "../components";

const placements: Placement[] = ["top", "right", "bottom", "left"];
const placementLabels: Record<string, string> = {
  top: "上方",
  right: "右侧",
  bottom: "下方",
  left: "左侧",
};

export function FloatingDemo() {
  const [placement, setPlacement] = useState<Placement>("top");

  return (
    <div className="demo-floating">
      <div className="floating-grid">
        <div className="floating-card">
          <span className="number-label">Tooltip</span>
          <h3>气泡提示</h3>
          <p>鼠标悬停或键盘聚焦时出现，移开即消失。</p>
          <Tooltip placement={placement} content="这是一条补充说明，不会打断当前操作。">
            <button type="button" className="at-btn">
              悬停查看提示
            </button>
          </Tooltip>
        </div>
        <div className="floating-card">
          <span className="number-label">Popover</span>
          <h3>浮层卡片</h3>
          <p>点击展开，点击空白处或按 Esc 关闭。</p>
          <Popover
            placement={placement}
            trigger={
              <>
                <SlidersHorizontal size={15} aria-hidden="true" />
                打开浮层
              </>
            }
          >
            {(close) => (
              <>
                <p className="at-popover-title">快速筛选</p>
                <p className="at-popover-text">
                  浮层空间不足时会自动翻转方向，并贴着视口边缘避免溢出。
                </p>
                <div className="demo-row">
                  <button type="button" className="at-btn at-btn--sm at-btn--primary" onClick={close}>
                    应用
                  </button>
                  <button type="button" className="at-btn at-btn--sm" onClick={close}>
                    取消
                  </button>
                </div>
              </>
            )}
          </Popover>
        </div>
      </div>
      <div className="demo-row demo-row--center" role="group" aria-label="选择弹出方向">
        <span className="demo-caption">弹出方向</span>
        {placements.map((item) => (
          <button
            key={item}
            type="button"
            className={`at-btn at-btn--sm ${placement === item ? "is-active" : ""}`}
            aria-pressed={placement === item}
            onClick={() => setPlacement(item)}
          >
            {placementLabels[item]}
          </button>
        ))}
      </div>
    </div>
  );
}
