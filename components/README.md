# 组件库

组件库位于仓库的 `components/` 目录，将十个开源 React 组件库封装成统一视觉与交互规范的组件，并附带一个可以逐项操作的实时演示站。

## 组件一览

| 序号 | 名称 | 导出 | 来源库 | 功能 |
| --- | --- | --- | --- | --- |
| 01 | 消息弹窗 | `ToastHost` `notify` `toast` | [sonner](https://github.com/emilkowalski/sonner) | 成功、错误、加载、Promise 与带操作按钮的通知 |
| 02 | 搜索面板 | `CommandMenu` | [cmdk](https://github.com/pacocoursey/cmdk) | 分组命令列表、模糊搜索、键盘导航、Esc 关闭 |
| 03 | 验证码 | `OtpInput` | [input-otp](https://github.com/guilhermerodz/input-otp) | 分组验证码格、完成回调、错误与禁用态 |
| 04 | 数字滚动 | `NumberTicker` | [@number-flow/react](https://github.com/barvian/number-flow) | 本地化数字、货币和紧凑记法的滚动动画 |
| 05 | 轮播图 | `Carousel` | [embla-carousel-react](https://github.com/davidjerleke/embla-carousel) | 触摸拖拽、循环播放、箭头与圆点指示器 |
| 06 | 拖拽排序 | `SortableList` | [@dnd-kit](https://github.com/clauderic/dnd-kit) | 指针与键盘操作的列表排序 |
| 07 | 日历 | `DateCalendar` | [react-day-picker](https://github.com/gpbl/react-day-picker) | 中文本地化、周一开头、固定六行高度 |
| 08 | 文件上传 | `FileDropzone` | [react-dropzone](https://github.com/react-dropzone/react-dropzone) | 拖拽或点击选择、类型与大小校验、文件列表 |
| 09 | 表格 | `DataTable` | [@tanstack/react-table](https://github.com/TanStack/table) | 全局搜索、列排序、分页 |
| 10 | 气泡提示 | `Tooltip` `Popover` | [@floating-ui/react](https://github.com/floating-ui/floating-ui) | 自动翻转与贴边、悬停或点击触发、Esc 关闭 |

## 快速开始

```bash
cd components
npm install

npm run dev        # 启动演示站 http://localhost:5173
npm run build      # 构建演示站到 dist/
npm run build:lib  # 构建组件库到 dist-lib/，包含 ESM、CSS 和类型声明
npm run preview    # 预览演示站构建产物 http://localhost:4173
npm run typecheck  # 运行 TypeScript 类型检查
```

包名为 `amazing-tools-ui`，`react` 与 `react-dom` 为 peer 依赖且要求 18 及以上版本。组件库产物包含：

- `dist-lib/amazing-tools-ui.js`：ES 模块入口
- `dist-lib/amazing-tools-ui.css`：组件样式与设计变量
- `dist-lib/types/index.d.ts`：类型声明

组件库当前未发布到 npm，可以直接在仓库内引用 `components` 目录，或执行 `npm pack` 生成本地安装包。

```tsx
import { ToastHost, notify, DataTable } from "amazing-tools-ui";
import "amazing-tools-ui/style.css";

<ToastHost position="bottom-right" />
notify.success("保存成功", { description: "草稿已同步到云端" });
```

## 组件 API

### ToastHost / notify

- `ToastHost`：`position`（默认 `"bottom-right"`）、`richColors`（默认 `true`）、`closeButton`（默认 `true`）、`duration`（默认 `3200` 毫秒）。
- `notify`：`success`、`error`、`info`、`warning`、`loading`、`message(text, options)`、`promise(task, messages)`、`dismiss(id)`。
- `options`：`description`、`action: { label, onClick }`、`duration`、`id`。同时导出 sonner 原生的 `toast`。

### CommandMenu

- 属性：`open`、`onOpenChange`、`items`、`placeholder`、`emptyText`、`shortcut`。
- `CommandEntry`：`id`、`label`、`group`、`hint`、`icon`、`keywords`、`onSelect`。面板支持 ↑↓ 选择、Enter 确认、Esc 关闭与点击遮罩关闭。

### OtpInput

- 属性：`length`（默认 6，6 位时按 3 + 3 分组）、`value`、`onChange`、`onComplete`、`disabled`、`invalid`、`pattern`（默认仅数字）、`ariaLabel`、`className`。

### NumberTicker

- 属性：`value`、`prefix`、`suffix`、`format`（`Intl.NumberFormatOptions`，例如货币或紧凑记法）、`locales`（默认 `"zh-CN"`）、`className`。

### Carousel

- 属性：`slides`（`ReactNode[]`）、`label`、`loop`（默认 `true`）、`showDots`、`showArrows`、`className`。

### SortableList

- 属性：`items`（`{ id, label, meta? }[]`）、`onChange(items)`、`ariaLabel`、`className`。
- 指针拖动通过手柄触发，移动距离超过 6px 才开始拖动；键盘可聚焦手柄后按空格拾起、方向键移动、再按空格放下。

### DateCalendar

- 透传 `react-day-picker` 的 `DayPickerProps`，例如 `mode`、`selected`、`onSelect`。
- 默认值：`locale` 为中文 `zhCN`，`weekStartsOn` 为 1，开启 `showOutsideDays` 与 `fixedWeeks`。

### FileDropzone

- 属性：`accept`（react-dropzone 的 `Accept` 结构）、`maxSize`、`multiple`（默认 `true`）、`files`（传入后为受控模式）、`onFilesChange`、`onReject`、`hint`、`className`。
- 组件按文件名和大小去重，并对超大、类型不支持的文件给出中文提示。

### DataTable

- 属性：`data`、`columns`（`ColumnDef<TData, any>[]`）、`searchPlaceholder`、`pageSize`（默认 5）、`emptyText`、`initialSorting`、`ariaLabel`、`className`。
- 内置全局搜索、可排序表头与翻页控制，排序状态和搜索状态由表格内部维护。

### Tooltip / Popover

- `Tooltip`：`content`、`children`、`placement`（默认 `"top"`）、`delay`（默认 120 毫秒）、`className`。支持悬停与键盘聚焦触发。
- `Popover`：`trigger`、`children`（支持 `(close) => ReactNode`）、`placement`（默认 `"bottom-start"`）、`open`、`onOpenChange`、`className`。点击外部或按 Esc 关闭。

## 演示站

演示站顶部提供 10 个组件的目录与实时演示，地址栏哈希对应组件英文名：`#toast`、`#command`、`#otp`、`#number`、`#carousel`、`#sortable`、`#calendar`、`#dropzone`、`#table`、`#floating`。按 Ctrl/⌘ + K 或点击右上角“跳转组件”可以搜索并切换组件，每个组件下方提供可复制的用法片段。

演示区使用虚构的示例数据，所有交互由真实的组件依赖驱动。

## 目录结构

```text
components/
├── index.html                 演示站 HTML 入口
├── vite.config.ts             演示站构建配置
├── vite.lib.config.ts         组件库构建配置
├── src/
│   ├── main.tsx               演示站入口
│   ├── App.tsx                演示站外壳与全站搜索面板
│   ├── catalog.tsx            组件目录、说明与用法片段
│   ├── app.css                演示站布局与演示区样式
│   ├── components/
│   │   ├── index.ts           组件统一导出
│   │   ├── components.css     设计变量与组件样式
│   │   ├── Toast.tsx
│   │   ├── CommandMenu.tsx
│   │   ├── OtpInput.tsx
│   │   ├── NumberTicker.tsx
│   │   ├── Carousel.tsx
│   │   ├── SortableList.tsx
│   │   ├── DateCalendar.tsx
│   │   ├── FileDropzone.tsx
│   │   ├── DataTable.tsx
│   │   └── Floating.tsx
│   └── demos/                 十个组件的交互演示
└── dist-lib/                  构建产物（已生成，不入库）
```

## 样式

颜色、圆角、字体和阴影集中定义在 `src/components/components.css` 的 `:root` 中，变量统一使用 `--at-` 前缀。组件样式类同样使用 `at-` 前缀，并提供 `:focus-visible` 焦点样式与 `prefers-reduced-motion` 下的动效降级。

## 依赖与许可

十个上游组件库均作为依赖引入并保留各自的许可证；封装组件的样式与交互约定集中在本目录内维护。
