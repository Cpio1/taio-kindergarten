"use client";

import type { KeyboardEvent, ReactNode } from "react";

/** Қолжетімді қойындылар тізімі: ←/→, Home/End пернелерімен басқарылады */
export default function TabList({
  idBase,
  label,
  count,
  selected,
  onSelect,
  className,
  tabClassName,
  children,
}: {
  idBase: string;
  label: string;
  count: number;
  selected: number;
  onSelect: (i: number) => void;
  className?: string;
  tabClassName: (active: boolean, i: number) => string;
  children: (i: number, active: boolean) => ReactNode;
}) {
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const next = {
      ArrowRight: (selected + 1) % count,
      ArrowLeft: (selected - 1 + count) % count,
      Home: 0,
      End: count - 1,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    onSelect(next);
    document.getElementById(`${idBase}-tab-${next}`)?.focus();
  };

  return (
    <div role="tablist" aria-label={label} onKeyDown={onKeyDown} className={className}>
      {Array.from({ length: count }, (_, i) => (
        <button
          key={i}
          type="button"
          role="tab"
          id={`${idBase}-tab-${i}`}
          aria-selected={selected === i}
          aria-controls={`${idBase}-panel`}
          tabIndex={selected === i ? 0 : -1}
          onClick={() => onSelect(i)}
          className={tabClassName(selected === i, i)}
        >
          {children(i, selected === i)}
        </button>
      ))}
    </div>
  );
}
