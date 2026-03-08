"use client";

import { Search, ExternalLink, MessageCircle } from "lucide-react";
import { useState } from "react";
import Image from "next/image";

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export function Header({ searchQuery, onSearchChange }: HeaderProps) {
  return (
    <header className="relative overflow-hidden border-b border-white/5">
      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-red-950/20 via-transparent to-transparent" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-red-600/5 rounded-full blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <a href="https://grandstorewebsite.vercel.app" target="_blank" rel="noopener noreferrer">
            <Image
              src="/logostore.webp"
              alt="Grand Store"
              width={200}
              height={56}
              className="h-12 w-auto opacity-90 hover:opacity-100 transition-opacity"
              priority
            />
          </a>
        </div>

        {/* Title */}
        <div className="text-center">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            What can we help you find?
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/40 max-w-xl mx-auto">
            Discover all Grand Store resources in one place. Documentation,
            guides, and references.
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href="https://grandstorewebsite.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-red-600 hover:bg-red-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors"
          >
            <ExternalLink className="h-4 w-4" />
            Official Website
          </a>
          <a
            href="https://discord.gg/P5jT2tk3TC"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition-colors"
          >
            <MessageCircle className="h-4 w-4" />
            Contact Support
          </a>
        </div>

        {/* Search Bar */}
        <div className="mt-10 max-w-2xl mx-auto">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-white/30" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search resources..."
              className="w-full rounded-xl border border-white/10 bg-white/5 py-3.5 pl-12 pr-4 text-sm text-white placeholder:text-white/30 focus:border-red-500/50 focus:outline-none focus:ring-1 focus:ring-red-500/50 transition-all backdrop-blur-sm"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
