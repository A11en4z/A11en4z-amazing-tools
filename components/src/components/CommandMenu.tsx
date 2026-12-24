import { Command } from "cmdk";
import { useEffect, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Search } from "lucide-react";

export interface CommandEntry {
  id: string;
  label: string;
  group?: string;
  hint?: string;
  icon?: ReactNode;
  keywords?: string[];
  onSelect?: () => void;
}

export interface CommandMenuProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  items: CommandEntry[];
  placeholder?: string;
  emptyText?: string;
  shortcut?: string;
}

export function CommandMenu({
  open,
  onOpenChange,
  items,
  placeholder = "输入关键词...",
  emptyText = "没有匹配的结果",
  shortcut,
}: CommandMenuProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onOpenChange(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onOpenChange]);

  if (!open) return null;

  const groups = new Map<string, CommandEntry[]>();
  for (const item of items) {
    const group = item.group ?? "建议";
    const list = groups.get(group);
    if (list) list.push(item);
    else groups.set(group, [item]);
  }

  return createPortal(
    <div
      className="at-cmd-overlay"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onOpenChange(false);
      }}
    >
      <Command label="搜索面板" className="at-cmd" loop>
        <div className="at-cmd-input-row">
          <Search size={16} aria-hidden="true" />
          <Command.Input
            autoFocus
            placeholder={placeholder}
            className="at-cmd-input"
            aria-label="搜索命令"
          />
          {shortcut ? <kbd className="at-kbd">{shortcut}</kbd> : null}
        </div>
        <Command.List className="at-cmd-list">
          <Command.Empty className="at-cmd-empty">{emptyText}</Command.Empty>
          {[...groups.entries()].map(([group, entries]) => (
            <Command.Group key={group} heading={group} className="at-cmd-group">
              {entries.map((item) => (
                <Command.Item
                  key={item.id}
                  value={`${item.label} ${item.keywords?.join(" ") ?? ""}`}
                  keywords={item.keywords}
                  onSelect={() => {
                    item.onSelect?.();
                    onOpenChange(false);
                  }}
                  className="at-cmd-item"
                >
                  {item.icon ? <span className="at-cmd-icon">{item.icon}</span> : null}
                  <span className="at-cmd-label">{item.label}</span>
                  {item.hint ? <span className="at-cmd-hint">{item.hint}</span> : null}
                </Command.Item>
              ))}
            </Command.Group>
          ))}
        </Command.List>
        <div className="at-cmd-footer" aria-hidden="true">
          <span>
            <kbd className="at-kbd">↑</kbd>
            <kbd className="at-kbd">↓</kbd> 选择
          </span>
          <span>
            <kbd className="at-kbd">↵</kbd> 确认
          </span>
          <span>
            <kbd className="at-kbd">Esc</kbd> 关闭
          </span>
        </div>
      </Command>
    </div>,
    document.body,
  );
}
