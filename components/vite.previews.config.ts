import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";

// 构建目录页 14 个 React 组件的自动循环预览入口，产物输出到 docs/catalog/。
// 使用 IIFE 经典脚本，保证 file:// 直接打开目录页时也能在卡片 iframe 里加载。
export default defineConfig({
  plugins: [react()],
  define: {
    "process.env.NODE_ENV": JSON.stringify("production"),
  },
  build: {
    outDir: fileURLToPath(new URL("../docs/catalog", import.meta.url)),
    emptyOutDir: false,
    cssCodeSplit: false,
    lib: {
      entry: fileURLToPath(new URL("./src/previews/entry.tsx", import.meta.url)),
      name: "AmazingToolsPreviews",
      formats: ["iife"],
      fileName: () => "react-previews.js",
    },
    rollupOptions: {
      output: {
        assetFileNames: (assetInfo) => {
          const name = assetInfo.names?.[0] ?? "";
          return name.endsWith(".css") ? "react-previews.css" : "assets/[name][extname]";
        },
      },
    },
  },
});
