"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Search, X } from "lucide-react";
import Image from "next/image";
import { docsData } from "@/lib/docs-data";
import { useState } from "react";

const subPages = [
  { slug: "installation", label: "Installation" },
  { slug: "configuration", label: "Configuration" },
  { slug: "commands-exports", label: "Commands & Exports" },
];

export function Sidebar() {
  const pathname = usePathname();
  const [searchQuery, setSearchQuery] = useState("");

  // Determine which doc is currently active
  const activeSlug = pathname.startsWith("/docs/")
    ? pathname.split("/")[2]
    : null;

  // Filter docs based on search
  const filteredDocs = searchQuery
    ? docsData.filter(
        (doc) =>
          doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          doc.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : docsData;

  return (
    <aside className="hidden lg:flex flex-col w-[300px] shrink-0 border-r border-white/[0.08] bg-[#1a1a1a] h-screen sticky top-0">
      {/* Logo */}
      <div className="px-4 pt-5 pb-4">
        <Link href="/" className="flex items-center gap-2.5">
          <Image
            src="/logostore.webp"
            alt="Grand Store"
            width={28}
            height={28}
            className="h-7 w-7 rounded-md"
          />
          <span className="text-[15px] font-semibold text-white/90">
            Grand Store Docs
          </span>
        </Link>
      </div>

      {/* Search */}
      <div className="px-4 pb-4">
        <div className="relative">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-white/25" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search..."
            className="w-full rounded-lg border border-white/[0.08] bg-white/[0.04] py-2 pl-8 pr-8 text-[13px] text-white/80 placeholder:text-white/25 focus:border-white/15 focus:outline-none transition-colors"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-white/25 hover:text-white/50"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
          {!searchQuery && (
            <span className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] text-white/20 border border-white/10 rounded px-1 py-0.5">
              Ctrl .
            </span>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 pb-4 scrollbar-thin">
        {/* Grand Portal */}
        <Link
          href="/"
          className={`flex items-center gap-2 px-2.5 py-[7px] rounded-md text-[14px] font-medium transition-colors mb-3 ${
            pathname === "/"
              ? "bg-red-500/15 text-red-400"
              : "text-white/60 hover:text-white/80 hover:bg-white/[0.04]"
          }`}
        >
          Grand Portal
        </Link>

        {/* Section Header */}
        <div className="px-2.5 pt-2 pb-2">
          <span className="text-[11px] font-semibold text-white/30 uppercase tracking-wider">
            Scripts
          </span>
        </div>

        {/* Script Items */}
        <div className="space-y-[2px]">
          {filteredDocs.map((doc) => {
            const isActive = activeSlug === doc.slug;
            const isExpanded = isActive;

            return (
              <div key={doc.slug}>
                {/* Main item */}
                <Link
                  href={`/docs/${doc.slug}`}
                  className={`flex items-center justify-between px-2.5 py-[7px] rounded-md text-[14px] transition-colors group ${
                    isActive
                      ? "text-white/90 font-medium"
                      : "text-white/50 hover:text-white/70 hover:bg-white/[0.03]"
                  }`}
                >
                  <span className="flex items-center gap-2.5 truncate">
                    <span className="text-[16px] leading-none">{doc.icon}</span>
                    <span className="truncate">{doc.title}</span>
                  </span>
                  <ChevronRight
                    className={`h-3.5 w-3.5 shrink-0 text-white/20 transition-transform ${
                      isExpanded ? "rotate-90" : ""
                    }`}
                  />
                </Link>

                {/* Sub-items (shown when expanded) */}
                {isExpanded && (
                  <div className="ml-[22px] pl-3 border-l border-white/[0.06] mt-[2px] mb-1 space-y-[1px]">
                    {subPages.map((sub) => {
                      const subPath = `/docs/${doc.slug}#${sub.slug}`;
                      // Highlight first sub-item by default when on the doc page
                      const isSubActive =
                        sub.slug === "installation" &&
                        pathname === `/docs/${doc.slug}`;
                      return (
                        <a
                          key={sub.slug}
                          href={`/docs/${doc.slug}#${sub.slug}`}
                          className={`block px-2.5 py-[6px] rounded-md text-[13px] transition-colors ${
                            isSubActive
                              ? "bg-red-500/15 text-red-400 font-medium"
                              : "text-white/40 hover:text-white/60 hover:bg-white/[0.03]"
                          }`}
                        >
                          {sub.label}
                        </a>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </nav>

      {/* Footer */}
      <div className="px-4 py-3 border-t border-white/[0.06]">
        <div className="flex items-center gap-2 text-white/20">
          <div className="h-4 w-4 rounded bg-white/10 flex items-center justify-center">
            <span className="text-[8px] font-bold">G</span>
          </div>
          <span className="text-[11px]">Powered by Grand Store</span>
        </div>
      </div>
    </aside>
  );
}
