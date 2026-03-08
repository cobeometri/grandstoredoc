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
      <div className="group rounded-2xl overflow-hidden bg-[#232323] border border-white/[0.06] hover:border-white/[0.15] transition-all duration-300 cursor-pointer">
        {/* Image Area */}
        <div
          className={`relative h-[200px] bg-gradient-to-br ${gradient} flex items-center justify-center overflow-hidden`}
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

        {/* Content */}
        <div className="p-5 pb-5">
          {/* Icon + Title */}
          <div className="flex items-center gap-2.5 mb-2">
            <span className="text-[17px]">{doc.icon}</span>
            <h3 className="text-[16px] font-semibold text-white group-hover:text-white/90 transition-colors">
              {doc.title}
            </h3>
          </div>

          {/* Description */}
          <p className="text-[14px] text-white/50 leading-relaxed line-clamp-3 mb-5 min-h-[3.5rem]">
            {doc.description}
          </p>

          {/* Framework badges */}
          <div className="flex flex-wrap gap-2">
            {doc.frameworks.map((fw) => (
              <span
                key={fw}
                className="inline-flex items-center rounded-md px-2.5 py-1 text-[12px] font-medium bg-white/[0.06] text-white/60 border border-white/[0.06]"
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
