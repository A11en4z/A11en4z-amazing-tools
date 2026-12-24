# Amazing Tools

## 通用前端 skill

[frontend-design](skill/frontend-design/SKILL.md) 用于设计、实现和验证网页与 Web 应用界面，覆盖品牌页、内容页和业务应用。

### 来源

本技能以 `gemini-frontend-design` v1.0.0 为基础重新编写。原版随 AGY 的 DemoLab 插件分发，署名 Google Gemini，标注 Apache-2.0。[上游项目](https://github.com/google-gemini/demolab) · [上游许可证](skill/frontend-design/UPSTREAM-LICENSE)

### 为什么改

原版强调根据用户和内容决定视觉方向，也要求查看实际渲染。它同时把固定字号档数、部分首屏构图和控件形式写进交付清单。品牌页、内容页和业务应用的任务不同，把这些具体手法当成通用要求，容易限制模型根据实际需求做取舍。通用版将验收集中到用户能否读懂页面、找到操作并完成任务。 现有页面实测仅覆盖园区巡检看板，跨场景效果仍未验证（UNVERIFIED）。

### 改了什么

- 把用户目标、可读性、可操作性和实测列为四项验收要求。实测从实际入口出发，覆盖项目支持的视口、输入方式和关键流程。无法运行的检查标为 UNVERIFIED。
- 把字号、构图、图片和动效改成带适用条件的建议。长文优先考虑行长和行距，密集数据优先考虑扫读，品牌或叙事页面可使用更大的展示标题。
- 去掉通用的固定字号档数、单行导航和固定首屏构图要求。保留对用户指定风格、项目现有设计、阅读对比度和减少动态效果设置的尊重。

## 组件库

[components](components/README.md) 将十个开源 React 组件库封装为统一风格的组件与实时演示站，覆盖消息弹窗、搜索面板、验证码、数字滚动、轮播图、拖拽排序、日历、文件上传、表格和气泡提示。在 `components/` 目录执行 `npm install` 与 `npm run dev` 即可启动演示站。
