# Vue 3 开源组件与动效库清单（候选收集）

- 收集日期：2026-12-31
- 核实方式：GitHub REST API（星数、许可证、最近提交时间）与 npm registry（包名、最新版本、license 字段）逐个查询，查询结果即下表数据，未凭印象填写。
- 覆盖范围：动效与交互、与本仓库现有 10 个组件对应的 Vue 版本、基础无样式组件与整套 UI 库。
- 未覆盖：X（Twitter）平台无法直接检索，本清单全部来自 GitHub 与 npm。
- 许可证提示：`license` 列写「npm 无 license 字段」的是 registry 未声明，GitHub 侧显示 MIT；写 NOASSERTION 的是 GitHub 未能自动识别，需要读上游 LICENSE 确认；primevue 为自定义许可。收录前请按上游 LICENSE 原文复核。

## A. 动效与交互

| 包（npm） | 版本 | 许可证 | GitHub | 星 | 最近提交 | 用途 | 建议 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `motion-v` | 2.15.0 | MIT | motiondivision/motion-vue | 2242 | 2026-12-20 | Motion 官方 Vue 版，弹簧、布局动画、手势 | 收 |
| `@vueuse/motion` | 3.0.3 | MIT | vueuse/motion | 2763 | 2026-12-19 | VueUse 的动效 composable，声明式指令 | 收 |
| `@formkit/auto-animate` | 0.11.0 | MIT | formkit/auto-animate | 14039 | 2026-11-24 | 零配置列表增删改过渡，框架无关 | 收 |
| `animejs` | 5.1.0 | MIT | juliangarnier/anime | 76774 | 2026-12-16 | 通用 JS 动画引擎，框架无关 | 收 |
| `lenis` | 1.3.32 | MIT | darkroomengineering/lenis | 18109 | 2026-12-30 | 平滑滚动，框架无关 | 收 |
| `v-wave` | 3.1.1 | MIT | justintaddei/v-wave | 413 | 2026-12-28 | Material 风格水波纹指令 | 收 |
| `@tsparticles/vue3` | 4.6.0 | MIT | tsparticles/tsparticles | 9208 | 2026-12-30 | 粒子背景 | 谨慎，粒子在低配机上开销大 |
| `vue3-lottie` | 4.0.0 | MIT | megasanjay/vue3-lottie | 429 | 2026-12-27 | Lottie 动画播放 | 谨慎，需确认 Lottie 素材许可 |
| `vue-kinesis` | 1.3.3 | npm 无 license 字段（GitHub 显示 MIT） | Aminerman/vue-kinesis | 1491 | 2026-10-06 | 复杂交互动画 | 谨慎，需读 LICENSE |
| `vaul-vue` | 0.4.1 | npm 无 license 字段（GitHub 显示 MIT） | Elliot-Alexander/vaul-vue | 498 | 2026-06-29 | 无样式抽屉 | 谨慎，半年未更新 |

## B. 与本仓库现有组件对应的 Vue 版本

| 现有组件 | Vue 对应包 | 版本 | 许可证 | GitHub | 星 | 最近提交 | 建议 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 01 消息弹窗（sonner） | `vue-sonner` | 2.1.0 | MIT | xiaoluoboding/vue-sonner | 1475 | 2026-12-11 | 收，注意是第三方移植而非 sonner 官方 |
| 02 搜索面板（cmdk） | `cmdk-vue` | 1.0.0 | MIT | krushndayshmookh/cmdk-vue | 1 | 2026-04-17 | 不收，fork 且几乎无人使用 |
| 03 验证码（input-otp） | `vue-otp-input` | 1.0.0 | 无许可证 | deepaksisodiya/vue-otp-input | 6 | 2019-02-11 | 不收，无许可证且已停更 |
| 04 数字滚动（number-flow） | `@number-flow/vue` | 0.5.2 | MIT | barvian/number-flow | 8278 | 2026-12-29 | 收，官方同仓 |
| 05 轮播图（embla） | `embla-carousel-vue` | 8.6.0 | MIT | davidjerleke/embla-carousel | 8728 | 2026-12-28 | 收，官方同仓 |
| 06 拖拽排序（dnd-kit） | `vue-draggable-plus` | 0.6.1 | MIT | Alfred-Skyblue/vue-draggable-plus | 4009 | 2026-03-13 | 谨慎，近九个月未更新 |
| 07 日历（react-day-picker） | `@vuepic/vue-datepicker` | 14.1.0 | MIT | Vuepic/vue-datepicker | 1768 | 2026-11-23 | 收 |
| 07 日历（备选） | `v-calendar` | 2.4.2 | MIT | nathanreyes/v-calendar | 4507 | 2024-08-07 | 不收，2024 年后无提交 |
| 08 文件上传（react-dropzone） | `vue-filepond` | 8.0.0 | MIT | pqina/vue-filepond | 1996 | 2026-07-13 | 收，底层 filepond 5.0.8 同为 MIT |
| 09 表格（tanstack table） | `@tanstack/vue-table` | 9.3.8 | MIT | TanStack/table | 28926 | 2026-12-28 | 收，注意是 v9 线 |
| 10 气泡提示（floating-ui） | `@floating-ui/vue` | 2.0.2 | MIT | floating-ui/floating-ui | 33184 | 2026-12-27 | 收，官方同仓 |

## C. 基础无样式组件与整套 UI 库

| 包（npm） | 版本 | 许可证 | GitHub | 星 | 最近提交 | 说明 | 建议 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `reka-ui` | 2.13.2 | MIT | unovue/reka-ui | 7027 | 2026-12-31 | Radix 的 Vue 版（原 radix-vue，1.9.17 为旧名） | 收 |
| `shadcn-vue` | 2.9.0 | MIT | unovue/shadcn-vue | 10958 | 2026-12-30 | shadcn/ui 的 Vue 移植，复制粘贴式分发 | 谨慎，引入 Tailwind 体系 |
| `@headlessui/vue` | 1.7.23 | MIT | tailwindlabs/headlessui | 28879 | 2026-04-13 | Tailwind 官方无样式组件 | 谨慎，半年未更新 |
| `@tanstack/vue-virtual` | 3.14.6 | MIT | TanStack/virtual | 7276 | 2026-12-30 | 长列表虚拟滚动 | 收 |
| `element-plus` | 2.14.10 | MIT | element-plus/element-plus | 27926 | 2026-12-30 | 整套组件库 | 收，早会系统前端已在用 |
| `naive-ui` | 2.45.3 | MIT | tusen-ai/naive-ui | 18653 | 2026-11-14 | 整套组件库 | 收 |
| `vuetify` | 4.4.3 | GitHub 显示 NOASSERTION | vuetifyjs/vuetify | 41062 | 2026-12-30 | 整套组件框架 | 谨慎，需读 LICENSE |
| `primevue` | 5.0.7 | npm 显示 SEE LICENSE IN LICENSE.md | primefaces/primevue-nextchapter | 未查询 | 未查询 | 整套组件库 | 谨慎，自定义许可 |
| `lucide-vue-next` | 1.0.0 | npm 显示 ISC，GitHub NOASSERTION | lucide-icons/lucide | 26886 | 2026-12-30 | 图标库 | 谨慎，需读 LICENSE |

## 收集口径与后续

- 本清单只是候选收集，不进 `components/src/catalog.tsx`（catalog 条目必须挂 React demo 组件），不改 `package.json`、构建配置和现有 14 个组件。
- 「收」表示许可证清晰、近期活跃、可以进入下一步评估；「谨慎」表示活跃度或许可需要先确认；「不收」表示当前不建议采用。
- 动效方向如果要落到早会系统（Vue 3.4.38，无 React），`motion-v`、`@vueuse/motion`、`@formkit/auto-animate`、`animejs`、`lenis`、`v-wave` 都可以直接用；React 专用的 `liquid-glass-react`、`@animate-ui/react`、`motion/react` 不适用。
- 本清单未做的事：没有安装任何包，没有跑构建，没有验证任何组件的实际行为与体积。
