"use client";

import { Header } from "@/components/Header";
import { ResourceCard } from "@/components/ResourceCard";
import { docsData } from "@/lib/docs-data";

export default function DocsHome() {
  return (
    <div className="min-h-screen bg-[#1d1d1d]">
      <Header />

      {/* Cards Grid - 3 columns like Quasar, max-width constrained */}
      <main className="p-8 max-w-[1536px]">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {docsData.map((doc) => (
            <ResourceCard key={doc.slug} doc={doc} />
          ))}
        </div>
      </main>
    </div>
  );
}
