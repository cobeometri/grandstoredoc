"use client";

export function Header() {
  return (
    <header className="pt-10 pb-6">
      <div className="text-center max-w-3xl mx-auto px-4">
        {/* Title */}
        <h1 className="text-[28px] sm:text-[32px] font-bold text-white tracking-tight">
          What can we help you find?
        </h1>
        <p className="mt-2.5 text-[15px] text-white/55 max-w-2xl mx-auto leading-relaxed">
          Discover all Grand Store resources in one place. Select a script to
          access its full documentation, including installation, configuration,
          and exports.
        </p>

        {/* CTA Buttons */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <a
            href="https://grandstorewebsite.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#dc2626] hover:bg-[#ef4444] px-5 py-2.5 text-[14px] font-medium text-white transition-colors"
          >
            Official website
          </a>
          <a
            href="https://discord.gg/P5jT2tk3TC"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.04] hover:bg-white/[0.08] px-5 py-2.5 text-[14px] font-medium text-white/70 transition-colors"
          >
            Contact support
          </a>
        </div>
      </div>
    </header>
  );
}
