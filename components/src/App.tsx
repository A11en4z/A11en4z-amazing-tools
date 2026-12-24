import { useEffect, useMemo, useState } from "react";
import { Check, Copy, Search } from "lucide-react";
import { CommandMenu, ToastHost, type CommandEntry } from "./components";
import { catalog } from "./catalog";

function getEntryFromHash() {
  const hash = window.location.hash.replace(/^#\/?/, "");
  return catalog.find((item) => item.id === hash)?.id ?? catalog[0].id;
}

export function App() {
  const [activeId, setActiveId] = useState(getEntryFromHash);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const entry = catalog.find((item) => item.id === activeId) ?? catalog[0];
  const Demo = entry.demo;

  useEffect(() => {
    if (window.location.hash.replace(/^#\/?/, "") !== activeId) {
      window.location.hash = activeId;
    }
  }, [activeId]);

  useEffect(() => {
    const onHashChange = () => setActiveId(getEntryFromHash());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen((open) => !open);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    setCopied(false);
  }, [activeId]);

  const paletteItems: CommandEntry[] = useMemo(
    () =>
      catalog.map((item) => ({
        id: item.id,
        label: `${item.index}  ${item.name}`,
        group: "组件",
        hint: item.english,
        keywords: [item.lib, item.english, item.category],
        onSelect: () => setActiveId(item.id),
      })),
    [],
  );

  const copySnippet = async () => {
    try {
      await navigator.clipboard.writeText(entry.snippet);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="at-app">
      <aside className="at-sidebar">
        <div className="at-brand">
          <span className="at-brand-mark">AMAZING TOOLS</span>
          <span className="at-brand-title">组件工坊</span>
          <span className="at-brand-sub">10 个开源组件 · 统一封装与演示</span>
        </div>
        <nav className="at-nav" aria-label="组件目录">
          <ol className="at-nav-list">
            {catalog.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  className={`at-nav-item ${item.id === entry.id ? "is-active" : ""}`}
                  aria-current={item.id === entry.id ? "page" : undefined}
                  onClick={() => setActiveId(item.id)}
                >
                  <span className="at-nav-index">{item.index}</span>
                  <span className="at-nav-text">
                    <span className="at-nav-name">{item.name}</span>
                    <span className="at-nav-english">{item.english}</span>
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </nav>
        <div className="at-sidebar-foot">
          <span>React 19 + TypeScript + Vite</span>
          <a
            href="https://github.com/A11en4z/A11en4z-amazing-tools"
            target="_blank"
            rel="noreferrer"
          >
            GitHub 仓库 ↗
          </a>
        </div>
      </aside>

      <main className="at-main">
        <header className="at-topbar">
          <span className="at-crumb">Amazing Tools / 组件目录 / {entry.index}</span>
          <button
            type="button"
            className="at-palette-trigger"
            onClick={() => setPaletteOpen(true)}
          >
            <Search size={15} aria-hidden="true" />
            <span>跳转组件</span>
            <kbd className="at-kbd">Ctrl K</kbd>
          </button>
        </header>

        <div className="at-content">
          <section className="at-hero">
            <span className="at-hero-index" aria-hidden="true">
              {entry.index}
            </span>
            <div className="at-hero-body">
              <p className="at-eyebrow">
                <span>{entry.english}</span>
                <span aria-hidden="true">·</span>
                <a href={entry.repo} target="_blank" rel="noreferrer">
                  {entry.lib} ↗
                </a>
              </p>
              <h1>{entry.name}</h1>
              <p className="at-lede">{entry.summary}</p>
              <div className="at-tags">
                {entry.tags.map((tag) => (
                  <span key={tag} className="at-tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </section>

          <section className="at-stage" aria-label={`${entry.name}实时演示`}>
            <div className="at-stage-head">
              <span className="at-stage-live">
                <i aria-hidden="true" />
                实时演示
              </span>
              <span className="at-stage-meta">
                {entry.index} / {String(catalog.length).padStart(2, "0")} · 基于 {entry.lib}
              </span>
            </div>
            <div className="at-stage-body" key={entry.id}>
              <Demo />
            </div>
          </section>

          <section className="at-code-section">
            <div className="at-section-head">
              <h2>用法</h2>
              <button type="button" className="at-btn at-btn--sm" onClick={copySnippet}>
                {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                {copied ? "已复制" : "复制代码"}
              </button>
            </div>
            <pre className="at-code">
              <code>{entry.snippet}</code>
            </pre>
          </section>

          <footer className="at-foot">
            <span>Amazing Tools · 组件工坊</span>
            <span>演示由真实依赖驱动，可直接在本页操作</span>
          </footer>
        </div>
      </main>

      <CommandMenu
        open={paletteOpen}
        onOpenChange={setPaletteOpen}
        items={paletteItems}
        placeholder="搜索组件名或依赖库…"
        emptyText="没有找到匹配的组件"
        shortcut="Ctrl K"
      />
      <ToastHost />
    </div>
  );
}
