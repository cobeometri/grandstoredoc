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

// Determine the active sub-page from pathname
function getActiveSubPage(pathname: string, docSlug: string): string | null {
  const base = `/docs/${docSlug}`;
  if (pathname === `${base}/installation`) return "installation";
  if (pathname === base) return null; // overview page
  return null;
}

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
    <aside className="hidden lg:flex flex-col w-[288px] shrink-0 border-r border-white/[0.08] bg-[#1d1d1d] h-screen sticky top-0">
      {/* Logo */}
      <div className="px-4 pt-4 pb-4">
        <Link href="/" className="flex items-center">
          <Image
            src="/logostore.webp"
            alt="Grand Store"
            width={140}
            height={36}
            className="h-9 w-auto rounded-md"
          />
        </Link>
      </div>

      {/* Search */}
      <div className="px-4 pb-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/30" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search..."
            className="w-full rounded-lg border border-white/[0.08] bg-white/[0.03] py-2 pl-9 pr-16 text-[14px] text-white/80 placeholder:text-white/30 focus:border-white/15 focus:outline-none transition-colors"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/50"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
          {!searchQuery && (
            <div className="absolute right-2.5 top-1/2 -translate-y-1/2 flex items-center gap-0.5">
              <span className="text-[11px] text-white/25 bg-white/[0.06] border border-white/[0.08] rounded px-1.5 py-0.5 font-medium">
                Ctrl
              </span>
              <span className="text-[11px] text-white/25 bg-white/[0.06] border border-white/[0.08] rounded px-1.5 py-0.5 font-medium">
                K
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 pb-4 scrollbar-thin">
        {/* Grand Portal */}
        <Link
          href="/"
          className={`flex items-center gap-2.5 px-3 py-[7px] rounded-lg text-[14px] font-semibold transition-colors mb-2 ${
            pathname === "/"
              ? "bg-[#252d31] text-[#14adde]"
              : "text-white/60 hover:text-white/80 hover:bg-white/[0.04]"
          }`}
        >
          <svg className="h-4 w-4" viewBox="0 0 16 16" fill="currentColor">
            <path d="M2 2h5v5H2V2zm7 0h5v5H9V2zm-7 7h5v5H2V9zm7 0h5v5H9V9z" />
          </svg>
          Grand Portal
        </Link>

        {/* Section Header */}
        <div className="px-3 pt-3 pb-2">
          <span className="text-[12px] font-semibold text-[#feffff] uppercase tracking-[0.3px]">
            Scripts
          </span>
        </div>

        {/* Script Items */}
        <div className="space-y-[1px]">
          {filteredDocs.map((doc) => {
            const isActive = activeSlug === doc.slug;
            const isExpanded = isActive;
            const isOnOverview = pathname === `/docs/${doc.slug}`;

            return (
              <div key={doc.slug}>
                {/* Main item */}
                <Link
                  href={`/docs/${doc.slug}`}
                  className={`flex items-center justify-between px-3 py-[7px] rounded-lg text-[14px] transition-colors group ${
                    isOnOverview
                      ? "bg-[#252d31] text-[#14adde] font-medium"
                      : isActive
                        ? "text-white font-medium"
                        : "text-white/64 hover:text-white/80 hover:bg-white/[0.04]"
                  }`}
                >
                  <span className="flex items-center gap-2.5 truncate">
                    <span className="text-[15px] leading-none opacity-80">{doc.icon}</span>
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
                  <div className="ml-[26px] pl-3 border-l border-white/[0.08] mt-[2px] mb-2 space-y-[1px]">
                    {subPages.map((sub) => {
                      const activeSubPage = getActiveSubPage(pathname, doc.slug);
                      const isSubActive = sub.slug === "installation"
                        ? pathname === `/docs/${doc.slug}/installation`
                        : false;
                      // For installation, link to actual page; others link to hash on installation page
                      const href = sub.slug === "installation"
                        ? `/docs/${doc.slug}/installation`
                        : `/docs/${doc.slug}/installation#${sub.slug}`;
                      return (
                        <Link
                          key={sub.slug}
                          href={href}
                          className={`block px-3 py-[6px] rounded-lg text-[13px] transition-colors ${
                            isSubActive
                              ? "bg-[#252d31] text-[#14adde] font-medium"
                              : "text-white/40 hover:text-white/60 hover:bg-white/[0.04]"
                          }`}
                        >
                          {sub.label}
                        </Link>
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
        <div className="flex items-center gap-2 text-white/25">
          <Image
            src="/logostore.webp"
            alt="Grand Store"
            width={16}
            height={16}
            className="h-4 w-4 rounded opacity-50"
          />
          <span className="text-[12px]">Powered by Grand Store</span>
        </div>
      </div>
    </aside>
  );
}
