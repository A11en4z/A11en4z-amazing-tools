import { useState } from "react";
import { BookOpen, Keyboard, Plus, Search, Settings } from "lucide-react";
import { CommandMenu, type CommandEntry } from "../components";

export function CommandDemo() {
  const [open, setOpen] = useState(false);
  const [chosen, setChosen] = useState("尚未选择");

  const items: CommandEntry[] = [
    {
      id: "new-project",
      label: "新建项目",
      group: "操作",
      hint: "N",
      icon: <Plus size={15} aria-hidden="true" />,
      keywords: ["create", "新增"],
      onSelect: () => setChosen("新建项目"),
    },
    {
      id: "search-all",
      label: "全局搜索",
      group: "操作",
      hint: "/",
      icon: <Search size={15} aria-hidden="true" />,
      keywords: ["find", "查找"],
      onSelect: () => setChosen("全局搜索"),
    },
    {
      id: "open-settings",
      label: "打开设置",
      group: "操作",
      icon: <Settings size={15} aria-hidden="true" />,
      keywords: ["preferences", "配置"],
      onSelect: () => setChosen("打开设置"),
    },
    {
      id: "docs",
      label: "组件文档",
      group: "跳转",
      icon: <BookOpen size={15} aria-hidden="true" />,
      keywords: ["docs", "文档"],
      onSelect: () => setChosen("组件文档"),
    },
    {
      id: "shortcuts",
      label: "键盘快捷键",
      group: "跳转",
      icon: <Keyboard size={15} aria-hidden="true" />,
      keywords: ["shortcut", "热键"],
      onSelect: () => setChosen("键盘快捷键"),
    },
  ];

  return (
    <div className="demo-command">
      <button type="button" className="at-btn at-btn--primary" onClick={() => setOpen(true)}>
        <Search size={15} aria-hidden="true" />
        打开搜索面板
      </button>
      <p className="demo-note" role="status" aria-live="polite">
        当前选择：{chosen}
      </p>
      <CommandMenu
        open={open}
        onOpenChange={setOpen}
        items={items}
        placeholder="搜索命令或页面…"
        emptyText="没有找到匹配的命令"
        shortcut="Esc"
      />
    </div>
  );
}
