"use client";

import { Heart } from "lucide-react";
import Link from "next/link";
import type { DocItem, Framework } from "@/lib/docs-data";

interface ResourceCardProps {
  doc: DocItem;
}

// Generate a gradient based on slug for visual variety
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
      <div className="group rounded-xl overflow-hidden bg-[#1d1d1d] transition-all duration-300 cursor-pointer">
        {/* Image Area - 16:9 aspect ratio like Quasar */}
        <div
          className={`relative aspect-video bg-gradient-to-br ${gradient} flex items-center justify-center overflow-hidden`}
        >
          {/* Large icon as placeholder */}
          <span className="text-8xl opacity-30 group-hover:opacity-50 group-hover:scale-110 transition-all duration-500 select-none">
            {doc.icon}
          </span>

          {/* Heart icons like Quasar */}
          <div className="absolute bottom-3 left-3">
            <Heart className="h-5 w-5 text-[#14adde]/60 fill-[#14adde]/30" />
          </div>
          <div className="absolute bottom-3 right-3">
            <Heart className="h-5 w-5 text-white/25" />
          </div>
        </div>

        {/* Content - flex column, gap 12px, padding 16px */}
        <div className="flex flex-col gap-3 p-4">
          {/* Title */}
          <h4 className="flex items-center gap-2 text-[20px] font-semibold text-[#feffff] leading-[28px] group-hover:text-white/90 transition-colors">
            <span className="text-[16px] leading-none">{doc.icon}</span>
            {doc.title}
          </h4>

          {/* Description */}
          <p className="text-[14px] font-normal text-[#feffff] leading-[21px] line-clamp-3">
            {doc.description}
          </p>

          {/* Framework badges */}
          <div className="inline-flex flex-wrap gap-2">
            {doc.frameworks.map((fw) => (
              <span
                key={fw}
                className="inline-flex items-center rounded px-2 py-1 text-[14px] font-normal bg-[#252d31] text-[#f6ffff] leading-[20px]"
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
