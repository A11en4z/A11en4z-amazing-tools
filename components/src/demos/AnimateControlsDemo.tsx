import { useState } from "react";
import { AsyncButton, BounceSwitch } from "../components";

export function AnimateControlsDemo() {
  const [notifyOn, setNotifyOn] = useState(true);
  const [autoSave, setAutoSave] = useState(false);
  const [status, setStatus] = useState("等待操作");

  const handlePublish = () =>
    new Promise<void>((resolve) => {
      window.setTimeout(() => {
        setStatus("发布完成，已同步到云端");
        resolve();
      }, 1400);
    });

  return (
    <div className="demo-animate">
      <div className="animate-card">
        <BounceSwitch
          label="桌面通知"
          description="按下时滑块拉伸，松开后由弹簧回弹到另一侧。"
          checked={notifyOn}
          onCheckedChange={(checked) => {
            setNotifyOn(checked);
            setStatus(checked ? "已开启桌面通知" : "已关闭桌面通知");
          }}
        />
        <BounceSwitch
          label="自动保存"
          description="关闭后需要手动保存草稿。"
          checked={autoSave}
          onCheckedChange={setAutoSave}
        />
      </div>
      <div className="animate-actions">
        <AsyncButton
          className="at-btn--primary"
          pendingText="正在发布…"
          doneText="发布完成"
          onAction={handlePublish}
        >
          发布更新
        </AsyncButton>
        <span className="demo-caption" role="status" aria-live="polite">
          {status}
        </span>
      </div>
      <p className="demo-note">
        开关与按钮使用 Animate UI 的 Radix Switch / Button 原语，等待与完成态由组件内部维护。
      </p>
    </div>
  );
}
