function TopBar() {
  return (
    <div className="hidden border-b border-white/10 bg-[#050505] text-white md:block">
      <div className="mx-auto grid max-w-[1300px] grid-cols-3 items-center px-6 py-3">
        {/* Email */}
        <div className="flex items-center gap-2 text-xs">
          <span className="text-yellow-400">✉</span>

          <a
            href="mailto:info@prdigitalmarketing.com"
            className="transition hover:text-yellow-400"
          >
            info@prdigitalmarketing.com
          </a>
        </div>

        {/* Center Tagline */}
        <div className="text-center text-[11px] font-bold tracking-widest text-yellow-400">
          DIGITAL GROWTH. REAL RESULTS.
        </div>

        {/* Social */}
        <div className="text-right text-xs">
          <span className="mr-2 text-yellow-400">◎</span>
          <span>Follow Us</span>
        </div>
      </div>
    </div>
  );
}

export default TopBar;
