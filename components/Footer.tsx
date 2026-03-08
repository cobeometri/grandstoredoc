export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[#080808] mt-20">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-xs text-white/30">
            &copy; 2026 Grand Roleplay. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="https://grandstorewebsite.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-white/30 hover:text-white/60 transition-colors"
            >
              Store
            </a>
            <a
              href="https://discord.gg/P5jT2tk3TC"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-white/30 hover:text-white/60 transition-colors"
            >
              Discord
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
