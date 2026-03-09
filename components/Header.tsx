"use client";

export function Header() {
  return (
    <header className="pt-8 pb-8">
      <div className="text-center max-w-3xl mx-auto px-4">
        {/* Title */}
        <h1 className="text-[30px] font-semibold text-[#feffff] leading-[36px]">
          What can we help you find?
        </h1>
        <p className="mt-5 text-[16px] font-normal text-[#feffff] max-w-3xl mx-auto leading-[26px]">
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
            className="inline-flex items-center gap-2 rounded-[24px] bg-[#dc2626] hover:bg-[#ef4444] px-4 py-2 text-[16px] font-normal text-white border border-[#dc2626] transition-colors"
          >
            Official website
          </a>
          <a
            href="https://discord.gg/P5jT2tk3TC"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-[24px] border border-[#414445] bg-[#2b2c2c] hover:bg-[#363737] px-4 py-2 text-[16px] font-normal text-[#bdc1c3] transition-colors"
          >
            Contact support
          </a>
        </div>
      </div>
    </header>
  );
}
