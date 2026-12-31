import "../components/components.css";
import "./previews.css";
import { createRoot } from "react-dom/client";
import { ReactPreviewRoot } from "./ReactPreviewRoot";

// 预览是只读缩略图：禁止 iframe 内的自动 focus 抢走父页面焦点或触发父页面滚动。
HTMLElement.prototype.focus = function () {
  /* no-op */
};

const params = new URLSearchParams(window.location.search);
const id = params.get("id") || "";
document.documentElement.dataset.previewId = id;
document.body.className = `pv-body pv-mode-${id}`;

const rootEl = document.getElementById("root");
if (rootEl) {
  createRoot(rootEl).render(<ReactPreviewRoot id={id} />);
}
