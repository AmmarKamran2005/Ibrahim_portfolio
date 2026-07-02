"use client";

import { useRef, useState, type KeyboardEvent } from "react";

interface Tab {
  id: string;
  label: string;
  content: React.ReactNode;
}

interface ProjectTabsProps {
  tabs: Tab[];
}

export default function ProjectTabs({ tabs }: ProjectTabsProps) {
  const [active, setActive] = useState(tabs[0]?.id ?? "");
  const tabRefs = useRef<Map<string, HTMLButtonElement>>(new Map());

  // WAI-ARIA tabs pattern: arrow keys move + activate, Home/End jump
  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const idx = tabs.findIndex((t) => t.id === active);
    let nextIdx = -1;

    if (e.key === "ArrowRight") nextIdx = (idx + 1) % tabs.length;
    else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = tabs.length - 1;

    if (nextIdx === -1) return;
    e.preventDefault();
    const next = tabs[nextIdx];
    setActive(next.id);
    tabRefs.current.get(next.id)?.focus();
  };

  return (
    <div>
      <div className="tab-bar" role="tablist">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            id={`tab-${tab.id}`}
            ref={(el) => {
              if (el) tabRefs.current.set(tab.id, el);
              else tabRefs.current.delete(tab.id);
            }}
            role="tab"
            aria-selected={active === tab.id}
            aria-controls={`tabpanel-${tab.id}`}
            tabIndex={active === tab.id ? 0 : -1}
            onClick={() => setActive(tab.id)}
            onKeyDown={handleKeyDown}
            className={`tab-btn${active === tab.id ? " active" : ""}`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {tabs.map((tab) =>
        active === tab.id ? (
          <div
            key={tab.id}
            id={`tabpanel-${tab.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${tab.id}`}
            tabIndex={0}
          >
            {tab.content}
          </div>
        ) : null
      )}
    </div>
  );
}
