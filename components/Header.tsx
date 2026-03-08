"use client";

import { ExternalLink, MessageCircle } from "lucide-react";

export function Header() {
  return (
    <header className="py-12 sm:py-16">
      <div className="text-center max-w-3xl mx-auto px-4">
        {/* Title - exactly like Quasar */}
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight">
          What can we help you find?
        </h1>
        <p className="mt-3 text-sm sm:text-base text-white/40 max-w-2xl mx-auto leading-relaxed">
          Discover all Grand Store resources in one place. Select a script to
          access its full documentation, including installation, configuration,
          and exports.
        </p>

        {/* CTA Buttons - like Quasar */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <a
            href="https://grandstorewebsite.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-red-600 hover:bg-red-500 px-5 py-2 text-sm font-medium text-white transition-colors"
          >
            Official website
          </a>
          <a
            href="https://discord.gg/P5jT2tk3TC"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-transparent hover:bg-white/5 px-5 py-2 text-sm font-medium text-white/70 transition-colors"
          >
            Contact support
          </a>
        </div>
      </div>
    </header>
  );
}
