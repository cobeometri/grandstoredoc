"use client";

import { Heart } from "lucide-react";
import Link from "next/link";
import type { DocItem, Framework } from "@/lib/docs-data";

interface ResourceCardProps {
  doc: DocItem;
}

const frameworkBadge: Record<Framework, string> = {
  ESX: "bg-white/10 text-white/70",
  QB: "bg-white/10 text-white/70",
  QBOX: "bg-white/10 text-white/70",
  STANDALONE: "bg-white/10 text-white/70",
};

// Generate a gradient based on slug for visual variety (like Quasar's colorful images)
function getCardGradient(slug: string): string {
  const gradients = [
    "from-rose-600/40 via-red-800/30 to-zinc-900",
    "from-blue-600/40 via-indigo-800/30 to-zinc-900",
    "from-violet-600/40 via-purple-800/30 to-zinc-900",
    "from-amber-600/40 via-orange-800/30 to-zinc-900",
    "from-emerald-600/40 via-teal-800/30 to-zinc-900",
    "from-cyan-600/40 via-blue-800/30 to-zinc-900",
    "from-pink-600/40 via-rose-800/30 to-zinc-900",
    "from-fuchsia-600/40 via-purple-800/30 to-zinc-900",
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
      <div className="group rounded-xl overflow-hidden bg-[#1e1e1e] border border-white/[0.06] hover:border-white/[0.12] transition-all duration-300 cursor-pointer">
        {/* Image Area - tall like Quasar */}
        <div
          className={`relative h-[180px] bg-gradient-to-br ${gradient} flex items-center justify-center overflow-hidden`}
        >
          {/* Large icon as placeholder for actual product image */}
          <span className="text-7xl opacity-40 group-hover:opacity-60 group-hover:scale-110 transition-all duration-500 select-none">
            {doc.icon}
          </span>

          {/* Heart icons like Quasar */}
          <div className="absolute top-3 left-3">
            <Heart className="h-4 w-4 text-white/30 fill-white/10" />
          </div>
          <div className="absolute top-3 right-3">
            <Heart className="h-4 w-4 text-white/30" />
          </div>
        </div>

        {/* Content - matching Quasar's card layout */}
        <div className="p-4 pb-5">
          {/* Icon + Title */}
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[16px]">{doc.icon}</span>
            <h3 className="text-[15px] font-semibold text-white group-hover:text-white/90 transition-colors">
              {doc.title}
            </h3>
          </div>

          {/* Description */}
          <p className="text-[13px] text-white/45 leading-relaxed line-clamp-3 mb-4 min-h-[3.5rem]">
            {doc.description}
          </p>

          {/* Framework badges - bottom, like Quasar */}
          <div className="flex flex-wrap gap-1.5">
            {doc.frameworks.map((fw) => (
              <span
                key={fw}
                className={`inline-flex items-center rounded-md px-2.5 py-1 text-[11px] font-semibold ${frameworkBadge[fw]} border border-white/[0.08]`}
              >
                {fw === "QB" ? "QBCORE" : fw}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}
