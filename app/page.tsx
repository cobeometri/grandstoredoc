"use client";

import { useState, useMemo } from "react";
import { Header } from "@/components/Header";
import { FrameworkFilter } from "@/components/FrameworkFilter";
import { ResourceCard } from "@/components/ResourceCard";
import { Footer } from "@/components/Footer";
import { docsData, getAllCategories, type Framework } from "@/lib/docs-data";

export default function DocsHome() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFrameworks, setSelectedFrameworks] = useState<Framework[]>([]);

  const categories = getAllCategories();

  const filteredDocs = useMemo(() => {
    return docsData.filter((doc) => {
      // Search filter
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        const matchesSearch =
          doc.title.toLowerCase().includes(q) ||
          doc.description.toLowerCase().includes(q) ||
          doc.category.toLowerCase().includes(q) ||
          doc.slug.toLowerCase().includes(q);
        if (!matchesSearch) return false;
      }

      // Framework filter
      if (selectedFrameworks.length > 0) {
        const matchesFramework = selectedFrameworks.some((fw) =>
          doc.frameworks.includes(fw)
        );
        if (!matchesFramework) return false;
      }

      return true;
    });
  }, [searchQuery, selectedFrameworks]);

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <Header searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      <main className="px-6 sm:px-8 lg:px-10 py-8">
        {/* Framework Filter */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <FrameworkFilter
            selected={selectedFrameworks}
            onChange={setSelectedFrameworks}
          />
          <span className="text-xs text-white/20">
            {filteredDocs.length} resource
            {filteredDocs.length !== 1 ? "s" : ""} found
          </span>
        </div>

        {/* Cards Grid - like Quasar */}
        {filteredDocs.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {filteredDocs.map((doc) => (
              <ResourceCard key={doc.slug} doc={doc} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20">
            <p className="text-white/30 text-lg mb-2">No resources found</p>
            <p className="text-white/20 text-sm">
              Try adjusting your search or filters
            </p>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
