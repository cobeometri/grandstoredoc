"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ChevronRight, ChevronLeft } from "lucide-react";
import { getDocBySlug, docsData } from "@/lib/docs-data";

export default function DocOverviewPage() {
  const params = useParams();
  const slug = params.slug as string;
  const doc = getDocBySlug(slug);

  if (!doc) {
    return (
      <div className="min-h-screen bg-[#1d1d1d] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-2">Not Found</h1>
          <p className="text-white/40 mb-6">
            This documentation page does not exist.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-red-400 hover:text-red-300 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Docs
          </Link>
        </div>
      </div>
    );
  }

  // Find previous and next scripts
  const currentIndex = docsData.findIndex((d) => d.slug === slug);
  const prevDoc = currentIndex > 0 ? docsData[currentIndex - 1] : null;
  const nextDoc =
    currentIndex < docsData.length - 1 ? docsData[currentIndex + 1] : null;

  // YouTube embed URL (convert watch URL to embed URL)
  const getEmbedUrl = (url: string) => {
    const match = url.match(
      /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&?]+)/
    );
    return match ? `https://www.youtube.com/embed/${match[1]}` : url;
  };

  return (
    <div className="min-h-screen bg-[#1d1d1d]">
      <div className="flex">
        {/* Main Content */}
        <main className="flex-1 min-w-0 max-w-[1536px] p-8">
          {/* Breadcrumb */}
          <nav className="mb-1">
            <ol className="flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.3px] text-[#bdc1c3]">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Scripts
                </Link>
              </li>
            </ol>
          </nav>

          {/* Title */}
          <h1 className="flex items-center gap-3 text-[36px] font-bold text-[#feffff] leading-[45px] mb-6">
            <span className="text-[28px]">{doc.icon}</span>
            {doc.title}
          </h1>

          {/* Video Embed Section */}
          {doc.videoUrl ? (
            <div className="mb-8">
              <div className="relative w-full aspect-video rounded-lg overflow-hidden bg-black/50 border border-white/[0.06]">
                <iframe
                  src={getEmbedUrl(doc.videoUrl)}
                  title={`${doc.title} - Preview`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="absolute inset-0 w-full h-full"
                />
              </div>
            </div>
          ) : (
            /* Placeholder when no video */
            <div className="mb-8">
              <div className="relative w-full aspect-video rounded-lg overflow-hidden bg-gradient-to-br from-red-900/30 via-zinc-900 to-zinc-900 border border-white/[0.06] flex items-center justify-center">
                <div className="text-center">
                  <span className="text-8xl opacity-30 block mb-4">
                    {doc.icon}
                  </span>
                  <p className="text-white/20 text-[14px]">
                    Preview coming soon
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Gallery Thumbnails */}
          {doc.galleryImages && doc.galleryImages.length > 0 && (
            <div className="mb-8 flex gap-3 overflow-x-auto pb-2 scrollbar-thin">
              {doc.galleryImages.map((img, i) => (
                <div
                  key={i}
                  className="shrink-0 w-[120px] h-[68px] rounded-md overflow-hidden bg-white/[0.04] border border-white/[0.06]"
                >
                  <img
                    src={img}
                    alt={`${doc.title} screenshot ${i + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          )}

          {/* Previous / Next Navigation - like Quasar's GitBook */}
          <div className="border-t border-white/[0.06] pt-6 mt-4">
            <div className="flex items-center justify-between">
              {/* Previous */}
              {prevDoc ? (
                <Link
                  href={`/docs/${prevDoc.slug}`}
                  className="group flex items-center gap-3 text-white/40 hover:text-white/70 transition-colors"
                >
                  <ChevronLeft className="h-5 w-5 text-white/20 group-hover:text-white/40 transition-colors" />
                  <div className="flex flex-col">
                    <span className="text-[12px] text-white/30">Previous</span>
                    <span className="text-[14px] font-medium text-[#feffff] group-hover:text-white">
                      {prevDoc.title}
                    </span>
                  </div>
                </Link>
              ) : (
                <Link
                  href="/"
                  className="group flex items-center gap-3 text-white/40 hover:text-white/70 transition-colors"
                >
                  <ChevronLeft className="h-5 w-5 text-white/20 group-hover:text-white/40 transition-colors" />
                  <div className="flex flex-col">
                    <span className="text-[12px] text-white/30">Previous</span>
                    <span className="text-[14px] font-medium text-[#feffff] group-hover:text-white">
                      Grand Portal
                    </span>
                  </div>
                </Link>
              )}

              {/* Next */}
              <Link
                href={`/docs/${slug}/installation`}
                className="group flex items-center gap-3 text-white/40 hover:text-white/70 transition-colors"
              >
                <div className="flex flex-col items-end">
                  <span className="text-[12px] text-white/30">Next</span>
                  <span className="text-[14px] font-medium text-[#feffff] group-hover:text-white">
                    Installation
                  </span>
                </div>
                <ChevronRight className="h-5 w-5 text-white/20 group-hover:text-white/40 transition-colors" />
              </Link>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
