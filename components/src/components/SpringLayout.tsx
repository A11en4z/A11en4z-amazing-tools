import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { useState, type ReactNode } from "react";

export interface SpringLayoutItem {
  id: string;
  title: ReactNode;
  content: ReactNode;
  meta?: ReactNode;
}

export interface SpringLayoutProps {
  items: SpringLayoutItem[];
  allowMultiple?: boolean;
  defaultOpenIds?: string[];
  ariaLabel?: string;
  className?: string;
  onOpenChange?: (openIds: string[]) => void;
}

export function SpringLayout({
  items,
  allowMultiple = true,
  defaultOpenIds = [],
  ariaLabel = "弹簧布局面板",
  className = "",
  onOpenChange,
}: SpringLayoutProps) {
  const reduceMotion = useReducedMotion();
  const [openIds, setOpenIds] = useState<string[]>(defaultOpenIds);
  const transition = reduceMotion
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 360, damping: 30, mass: 0.8 };

  const toggle = (id: string) => {
    setOpenIds((previous) => {
      const isOpen = previous.includes(id);
      const next = isOpen
        ? previous.filter((item) => item !== id)
        : allowMultiple
          ? [...previous, id]
          : [id];
      onOpenChange?.(next);
      return next;
    });
  };

  return (
    <div
      className={["at-spring-layout", className].filter(Boolean).join(" ")}
      aria-label={ariaLabel}
    >
      <AnimatePresence initial={false}>
        {items.map((item, index) => {
          const open = openIds.includes(item.id);
          return (
            <motion.section
              key={item.id}
              layout
              transition={transition}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              className={["at-spring-item", open ? "is-open" : ""].filter(Boolean).join(" ")}
            >
              <motion.button
                type="button"
                layout="position"
                transition={transition}
                className="at-spring-trigger"
                aria-expanded={open}
                onClick={() => toggle(item.id)}
              >
                <span className="at-spring-index" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="at-spring-title">{item.title}</span>
                {item.meta ? <span className="at-spring-meta">{item.meta}</span> : null}
                <motion.span
                  className="at-spring-chevron"
                  animate={{ rotate: open ? 180 : 0 }}
                  transition={transition}
                  aria-hidden="true"
                >
                  <ChevronDown size={16} />
                </motion.span>
              </motion.button>
              <AnimatePresence initial={false}>
                {open ? (
                  <motion.div
                    key="content"
                    className="at-spring-content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={transition}
                    style={{ overflow: "hidden" }}
                  >
                    <div className="at-spring-content-inner">{item.content}</div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </motion.section>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
