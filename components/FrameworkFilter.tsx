"use client";

import type { Framework } from "@/lib/docs-data";

interface FrameworkFilterProps {
  selected: Framework[];
  onChange: (frameworks: Framework[]) => void;
}

const frameworkStyles: Record<
  Framework,
  { bg: string; text: string; border: string; activeBg: string }
> = {
  ESX: {
    bg: "bg-blue-500/5",
    text: "text-blue-400",
    border: "border-blue-500/20",
    activeBg: "bg-blue-500/20",
  },
  QB: {
    bg: "bg-purple-500/5",
    text: "text-purple-400",
    border: "border-purple-500/20",
    activeBg: "bg-purple-500/20",
  },
  QBOX: {
    bg: "bg-indigo-500/5",
    text: "text-indigo-400",
    border: "border-indigo-500/20",
    activeBg: "bg-indigo-500/20",
  },
  STANDALONE: {
    bg: "bg-green-500/5",
    text: "text-green-400",
    border: "border-green-500/20",
    activeBg: "bg-green-500/20",
  },
};

export function FrameworkFilter({ selected, onChange }: FrameworkFilterProps) {
  const frameworks: Framework[] = ["ESX", "QB", "QBOX", "STANDALONE"];

  const toggle = (fw: Framework) => {
    if (selected.includes(fw)) {
      onChange(selected.filter((f) => f !== fw));
    } else {
      onChange([...selected, fw]);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-xs text-white/30 font-medium mr-1">Filter:</span>
      {frameworks.map((fw) => {
        const isActive = selected.includes(fw);
        const style = frameworkStyles[fw];
        return (
          <button
            key={fw}
            onClick={() => toggle(fw)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition-all ${
              isActive
                ? `${style.activeBg} ${style.text} ${style.border}`
                : `${style.bg} ${style.text} ${style.border} opacity-50 hover:opacity-80`
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                isActive ? "bg-current" : "bg-current opacity-40"
              }`}
            />
            {fw}
          </button>
        );
      })}
      {selected.length > 0 && (
        <button
          onClick={() => onChange([])}
          className="text-xs text-white/30 hover:text-white/60 transition-colors ml-1"
        >
          Clear
        </button>
      )}
    </div>
  );
}
