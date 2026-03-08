"use client";

import { ArrowRight, Heart } from "lucide-react";
import Link from "next/link";
import type { DocItem, Framework } from "@/lib/docs-data";

interface ResourceCardProps {
  doc: DocItem;
}

const frameworkBadge: Record<
  Framework,
  { bg: string; text: string; border: string }
> = {
  ESX: {
    bg: "bg-blue-500/10",
    text: "text-blue-400",
    border: "border-blue-500/20",
  },
  QB: {
    bg: "bg-purple-500/10",
    text: "text-purple-400",
    border: "border-purple-500/20",
  },
  QBOX: {
    bg: "bg-indigo-500/10",
    text: "text-indigo-400",
    border: "border-indigo-500/20",
  },
  STANDALONE: {
    bg: "bg-green-500/10",
    text: "text-green-400",
    border: "border-green-500/20",
  },
};

// Generate a gradient based on the slug for visual variety
function getCardGradient(slug: string): string {
  const gradients = [
    "from-red-950/60 via-red-900/30 to-neutral-900/80",
    "from-blue-950/60 via-blue-900/30 to-neutral-900/80",
    "from-purple-950/60 via-purple-900/30 to-neutral-900/80",
    "from-amber-950/60 via-amber-900/30 to-neutral-900/80",
    "from-emerald-950/60 via-emerald-900/30 to-neutral-900/80",
    "from-cyan-950/60 via-cyan-900/30 to-neutral-900/80",
    "from-rose-950/60 via-rose-900/30 to-neutral-900/80",
    "from-indigo-950/60 via-indigo-900/30 to-neutral-900/80",
  ];
  let hash = 0;
  for (let i = 0; i < slug.length; i++) {
    hash = slug.charCodeAt(i) + ((hash << 5) - hash);
  }
  return gradients[Math.abs(hash) % gradients.length];
}

export function ResourceCard({ doc }: ResourceCardProps) {
  const gradient = getCardGradient(doc.slug);

  return (
    <Link href={`/docs/${doc.slug}`}>
      <div className="group glass-card rounded-xl overflow-hidden transition-all duration-300 hover:scale-[1.02] cursor-pointer">
        {/* Image/Banner Area */}
        <div
          className={`relative h-40 bg-gradient-to-br ${gradient} flex items-center justify-center overflow-hidden`}
        >
          {/* Large icon in center */}
          <span className="text-6xl opacity-30 group-hover:opacity-50 group-hover:scale-110 transition-all duration-500">
            {doc.icon}
          </span>

          {/* Decorative elements */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent" />

          {/* Heart/favorite icon (decorative, like Quasar) */}
          <div className="absolute top-3 right-3">
            <Heart className="h-4 w-4 text-white/20 group-hover:text-red-400/50 transition-colors" />
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-lg">{doc.icon}</span>
            <h3 className="text-sm font-bold text-white group-hover:text-red-400 transition-colors truncate">
              {doc.title}
            </h3>
          </div>

          <p className="text-xs text-white/40 line-clamp-2 leading-relaxed mb-3 min-h-[2.5rem]">
            {doc.description}
          </p>

          {/* Framework badges */}
          <div className="flex flex-wrap gap-1.5">
            {doc.frameworks.map((fw) => (
              <span
                key={fw}
                className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[10px] font-bold ${frameworkBadge[fw].bg} ${frameworkBadge[fw].text} ${frameworkBadge[fw].border}`}
              >
                {fw}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}
