# 组件库

组件库位于仓库的 `components/` 目录，将十四个开源 React 组件库封装成统一视觉与交互规范的组件，并附带一个可以逐项操作的实时演示站。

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
| 11 | 液态玻璃 | `LiquidGlass` | [liquid-glass-react](https://github.com/rdev/liquid-glass-react) | 透镜折射、边缘色散、弹性位移与多种折射模式 |
| 12 | 弹簧布局 | `SpringLayout` | [motion](https://github.com/motiondivision/motion) | 弹簧过渡、展开收起、增减与重排的布局动画 |
| 13 | 动效控件 | `BounceSwitch` `AsyncButton` | [@animate-ui/react](https://github.com/imskyleen/animate-ui) | 滑块拉伸回弹的开关、带等待与完成态的异步按钮 |
| 14 | 缓动曲线 | `BezierEasing` `useBezierEasing` | [bezier-easing](https://github.com/gre/bezier-easing) | 自定义 cubic-bezier 缓动驱动的进度过渡 |

### 已覆盖，不重复封装

- 04 数字滚动 `NumberTicker` 已使用 [@number-flow/react](https://github.com/barvian/number-flow)（barvian/number-flow），覆盖数字滚动类需求，未再引入其他数字滚动库。
- 06 拖拽排序 `SortableList` 已使用 [@dnd-kit](https://github.com/clauderic/dnd-kit) 系列包，覆盖拖拽与键盘排序类需求，未再引入其他拖拽排序库。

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

### LiquidGlass

- 属性：`children`、`displacementScale`（默认 `70`）、`blurAmount`（默认 `0.0625`）、`saturation`（默认 `140`）、`aberrationIntensity`（默认 `2`）、`elasticity`（默认 `0.15`）、`cornerRadius`（默认 `999`）、`padding`（默认 `"24px 32px"`）、`mode`（`"standard"` / `"polar"` / `"prominent"` / `"shader"`，默认 `"standard"`）、`overLight`（默认 `false`）、`onClick`、`mouseContainer`、`className`、`style`。
- 外层由组件负责居中与包裹；传入 `onClick` 时会渲染可聚焦的原生按钮并保留按压反馈。`prefers-reduced-motion` 下关闭弹性位移与 CSS 过渡。
- 上游说明：边缘折射基于 SVG 位移滤镜，Safari 与 Firefox 仅部分支持，位移折射可能不可见。

### SpringLayout

- 属性：`items`（`{ id, title: ReactNode, content: ReactNode, meta?: ReactNode }[]`）、`allowMultiple`（默认 `true`）、`defaultOpenIds`（默认 `[]`）、`ariaLabel`、`className`、`onOpenChange(openIds)`。
- 使用 `motion/react` 的 `layout`、`AnimatePresence` 与弹簧过渡驱动展开/收起、增删与重排；触发 `prefers-reduced-motion` 时过渡时长置零，直接更新状态。

### BounceSwitch / AsyncButton

- `BounceSwitch`：`checked`、`defaultChecked`、`onCheckedChange`、`disabled`、`required`、`name`、`value`、`id`、`label`、`description`、`className`。
- 开关基于 Animate UI 的 Radix Switch 原语：按下时滑块沿弹簧拉伸，松开后回弹到另一侧；`prefers-reduced-motion` 下由 Animate UI 跳过动画。
- `AsyncButton`：`children`、`pendingText`、`doneText`、`onAction`（同步或异步）、`onClick`、`onError`、`doneDuration`（默认 `1600` 毫秒），其余属性透传 Animate UI Button，`onClick` 与 `asChild` 除外。
- 按钮内部维护 `idle` / `pending` / `done` 状态：点击后进入等待态并显示加载指示，完成后显示完成态并在 `doneDuration` 后回到默认态；等待期间自动禁用并设置 `aria-busy`。

### BezierEasing / useBezierEasing

- `BezierEasing`：`value`（0–1）、`points`（`[x1, y1, x2, y2]`，默认 `[0.22, 1, 0.36, 1]`）、`duration`（默认 `700` 毫秒）、`label`、`className`、`onProgress(progress)`、`children`（可选渲染函数 `(progress) => ReactNode`）。
- 组件用 `requestAnimationFrame` 按 `bezier-easing` 计算缓动进度，默认渲染带滑块的进度条并设置 `role="progressbar"`；`prefers-reduced-motion` 或 `duration <= 0` 时直接跳到目标值。
- `useBezierEasing(points)` 返回缓动函数；同时导出 `createBezierEasing(points)` 与默认控制点 `BEZIER_DEFAULT_POINTS`，可用于绘制曲线或自定义动画。

## 演示站

演示站顶部提供 14 个组件的目录与实时演示，地址栏哈希对应组件英文名：`#toast`、`#command`、`#otp`、`#number`、`#carousel`、`#sortable`、`#calendar`、`#dropzone`、`#table`、`#floating`、`#liquid-glass`、`#motion`、`#animate-ui`、`#bezier-easing`。按 Ctrl/⌘ + K 或点击右上角“跳转组件”可以搜索并切换组件，每个组件下方提供可复制的用法片段。

演示区使用虚构的示例数据，所有交互由真实的组件依赖驱动。

## React Bits（许可证限制，未封装）

- 名称：React Bits
- 仓库链接：[DavidHDev/react-bits](https://github.com/DavidHDev/react-bits)
- 核心用法：提供 220+ 个动画 React 组件，按文字动画、动画、组件、微交互、背景等类别组织；每个组件同时提供 JavaScript / TypeScript 与 CSS / Tailwind 四种版本。官方推荐使用 shadcn CLI（如 `npx shadcn@latest add @react-bits/<组件名>-TS-CSS`）或 jsrepo 按需添加单个组件，也可以在官网选择版本后手动复制；官方还提供 MCP、Agent Skill 与 Pro 版本以便在编码工具中检索和安装。
- 交互特性要点：文字动画覆盖文字拆分、打字机、旋转词组、滚动揭示等；动画类包含光标跟随、悬停交互、边框和图片效果；组件类包含卡片、导航、轮播和图库；微交互类包含按钮、开关、指示器等小型控件；背景类包含渐变、粒子、网格与着色器效果。每个组件演示页带有实时预览和可调参数，方便调参后直接拷贝。
- 许可与处理：上游许可证为 **MIT + Commons Clause**。Commons Clause 明确限制不得出售、再许可或再分发组件本身（单独、打包或以移植版本形式）。本仓库用于打包和分发统一风格组件库，为避免与上述限制冲突，**未封装、未复制、未移植 React Bits 的任何组件源码**，也未将其加入 `catalog.tsx`，仅在此记录名称、链接与用法要点。如需在实际应用中使用，请自行按上游许可证评估并从官方渠道安装。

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
│   │   ├── Floating.tsx
│   │   ├── LiquidGlass.tsx
│   │   ├── SpringLayout.tsx
│   │   ├── AnimateControls.tsx
│   │   └── BezierEasing.tsx
│   └── demos/                 十四个组件的交互演示
└── dist-lib/                  构建产物（已生成，不入库）
```

## 样式

颜色、圆角、字体和阴影集中定义在 `src/components/components.css` 的 `:root` 中，变量统一使用 `--at-` 前缀。组件样式类同样使用 `at-` 前缀，并提供 `:focus-visible` 焦点样式与 `prefers-reduced-motion` 下的动效降级。

## 依赖与许可

组件库通过各上游的官方 npm 包或官方分发方式引入，并保留各自许可证：

| 上游库 | 对应组件 | 许可证 |
| --- | --- | --- |
| [sonner](https://github.com/emilkowalski/sonner) | 01 消息弹窗 | MIT |
| [cmdk](https://github.com/pacocoursey/cmdk) | 02 搜索面板 | MIT |
| [input-otp](https://github.com/guilhermerodz/input-otp) | 03 验证码 | MIT |
| [@number-flow/react](https://github.com/barvian/number-flow) | 04 数字滚动 | MIT |
| [embla-carousel-react](https://github.com/davidjerleke/embla-carousel) | 05 轮播图 | MIT |
| [@dnd-kit](https://github.com/clauderic/dnd-kit) | 06 拖拽排序 | MIT |
| [react-day-picker](https://github.com/gpbl/react-day-picker) | 07 日历 | MIT |
| [react-dropzone](https://github.com/react-dropzone/react-dropzone) | 08 文件上传 | MIT |
| [@tanstack/react-table](https://github.com/TanStack/table) | 09 表格 | MIT |
| [@floating-ui/react](https://github.com/floating-ui/floating-ui) | 10 气泡提示 | MIT |
| [liquid-glass-react](https://github.com/rdev/liquid-glass-react) | 11 液态玻璃 | MIT |
| [motion](https://github.com/motiondivision/motion) | 12 弹簧布局 | MIT |
| [@animate-ui/react](https://github.com/imskyleen/animate-ui) | 13 动效控件 | MIT + Commons Clause（上游 README / LICENSE.md；限制出售或再分发组件本身） |
| [radix-ui](https://github.com/radix-ui/primitives) | 13 动效控件（Animate UI 的对等依赖） | MIT |
| [bezier-easing](https://github.com/gre/bezier-easing) | 14 缓动曲线 | MIT |
| [lucide-react](https://github.com/lucide-icons/lucide) | 组件与演示站图标 | ISC |
| [React Bits](https://github.com/DavidHDev/react-bits) | 仅文档记录，未封装 | MIT + Commons Clause |

补充说明：

- Magic UI 的官方安装路径依赖 shadcn/ui 与 Tailwind CSS，当前组件库使用自维护的 `--at-` CSS 变量与 `at-` 类名体系、未启用 Tailwind，官方 CLI 初始化校验未通过，因此本次未纳入封装。
- Animate UI 上游当前许可证为 MIT + Commons Clause（与任务清单中仅标注 MIT 不同，已在实现前按上游 LICENSE.md 核实）；本仓库按官方 npm 包 `@animate-ui/react` 引入其原语并只做统一风格封装，不单独出售或再分发上游组件本身。若后续计划对外分发组件库，请先确认该许可条款。
