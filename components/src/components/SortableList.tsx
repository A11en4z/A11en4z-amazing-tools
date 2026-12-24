import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical } from "lucide-react";
import type { ReactNode } from "react";

export interface SortableItem {
  id: string;
  label: ReactNode;
  meta?: ReactNode;
}

export interface SortableListProps {
  items: SortableItem[];
  onChange: (items: SortableItem[]) => void;
  ariaLabel?: string;
  className?: string;
}

function SortableRow({ item, index }: { item: SortableItem; index: number }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: item.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const labelText = typeof item.label === "string" ? item.label : item.id;

  return (
    <li
      ref={setNodeRef}
      style={style}
      className={["at-sortable-item", isDragging ? "at-sortable-item--dragging" : ""]
        .filter(Boolean)
        .join(" ")}
    >
      <button
        type="button"
        ref={setActivatorNodeRef}
        className="at-sortable-handle"
        aria-label={`拖动排序：${labelText}`}
        {...attributes}
        {...listeners}
      >
        <GripVertical size={16} aria-hidden="true" />
      </button>
      <span className="at-sortable-index" aria-hidden="true">
        {String(index + 1).padStart(2, "0")}
      </span>
      <span className="at-sortable-label">{item.label}</span>
      {item.meta ? <span className="at-sortable-meta">{item.meta}</span> : null}
    </li>
  );
}

export function SortableList({
  items,
  onChange,
  ariaLabel = "可排序列表",
  className = "",
}: SortableListProps) {
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const oldIndex = items.findIndex((item) => item.id === active.id);
    const newIndex = items.findIndex((item) => item.id === over.id);
    if (oldIndex < 0 || newIndex < 0) return;
    onChange(arrayMove(items, oldIndex, newIndex));
  };

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <SortableContext items={items.map((item) => item.id)} strategy={verticalListSortingStrategy}>
        <ul className={["at-sortable", className].filter(Boolean).join(" ")} aria-label={ariaLabel}>
          {items.map((item, index) => (
            <SortableRow key={item.id} item={item} index={index} />
          ))}
        </ul>
      </SortableContext>
    </DndContext>
  );
}
