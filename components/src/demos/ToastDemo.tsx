import { useState } from "react";
import { notify } from "../components";

export function ToastDemo() {
  const [last, setLast] = useState("等待触发通知");

  const runAsync = () => {
    setLast("异步任务通知");
    notify.promise(new Promise<void>((resolve) => window.setTimeout(resolve, 1800)), {
      loading: "正在发布更新…",
      success: "发布完成",
      error: "发布失败",
    });
  };

  return (
    <div className="demo-toast">
      <div className="demo-row demo-row--center">
        <button
          type="button"
          className="at-btn at-btn--primary"
          onClick={() => {
            notify.success("保存成功", { description: "草稿已同步到云端" });
            setLast("成功通知");
          }}
        >
          成功提示
        </button>
        <button
          type="button"
          className="at-btn"
          onClick={() => {
            notify.error("提交失败", { description: "网络中断，请稍后重试" });
            setLast("错误通知");
          }}
        >
          错误提示
        </button>
        <button type="button" className="at-btn" onClick={runAsync}>
          异步任务
        </button>
        <button
          type="button"
          className="at-btn at-btn--accent"
          onClick={() => {
            notify.message("新版本可用", {
              description: "刷新页面即可加载最新内容",
              action: {
                label: "立即刷新",
                onClick: () => {
                  notify.success("已刷新到最新版本");
                },
              },
            });
            setLast("带操作按钮的通知");
          }}
        >
          带操作按钮
        </button>
      </div>
      <p className="demo-note" role="status" aria-live="polite">
        最近触发：{last}
      </p>
    </div>
  );
}
