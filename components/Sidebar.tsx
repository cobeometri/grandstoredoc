"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Search } from "lucide-react";
import Image from "next/image";
import { docsData, getAllCategories } from "@/lib/docs-data";
import { useState } from "react";

export function Sidebar() {
  const pathname = usePathname();
  const categories = getAllCategories();
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);

  return (
    <aside className="hidden lg:flex flex-col w-[280px] shrink-0 border-r border-white/5 bg-[#0c0c0c] h-screen sticky top-0 overflow-y-auto">
      {/* Logo */}
      <div className="px-5 py-4 border-b border-white/5">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/logostore.webp"
            alt="Grand Store"
            width={140}
            height={40}
            className="h-8 w-auto"
          />
          <span className="text-[10px] text-white/20 font-medium bg-white/5 px-1.5 py-0.5 rounded">
            Docs
          </span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        <Link
          href="/"
          className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
            pathname === "/"
              ? "bg-red-500/10 text-red-400 border border-red-500/20"
              : "text-white/50 hover:text-white hover:bg-white/5"
          }`}
        >
          Grand Portal
        </Link>

        <div className="pt-3 pb-1.5 px-3">
          <span className="text-[10px] font-bold text-white/20 uppercase tracking-wider">
            Scripts
          </span>
        </div>

        {docsData.map((doc) => (
          <div key={doc.slug}>
            <Link
              href={`/docs/${doc.slug}`}
              className={`flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                pathname === `/docs/${doc.slug}`
                  ? "bg-white/5 text-white font-medium"
                  : "text-white/40 hover:text-white/70 hover:bg-white/[0.03]"
              }`}
            >
              <span className="flex items-center gap-2 truncate">
                <span className="text-base">{doc.icon}</span>
                <span className="truncate">{doc.title}</span>
              </span>
              <ChevronRight className="h-3 w-3 shrink-0 opacity-30" />
            </Link>
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-5 py-3 border-t border-white/5">
        <span className="text-[10px] text-white/15">
          &copy; 2026 Grand Roleplay
        </span>
      </div>
    </aside>
  );
}
