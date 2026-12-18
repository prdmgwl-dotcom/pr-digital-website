import React from "react";

export default function TopBar() {
  return (
    <div className="w-full border-b border-white/10 bg-black text-white">
      {/* DESKTOP: slogan left + Follow Us right */}
      <div className="hidden w-full items-center justify-between gap-4 px-4 py-2 sm:flex md:px-8">
        <div className="text-[10px] font-extrabold tracking-[1px] text-yellow-400 md:text-xs md:tracking-[2px]">
          DIGITAL GROWTH. REAL RESULTS.
        </div>

        <a
          href="#"
          aria-label="Follow PR Digital on social media"
          className="flex items-center gap-1.5 text-[10px] transition hover:text-yellow-400 sm:text-xs md:text-sm"
        >
          <span className="text-yellow-400">◎</span>
          <span className="whitespace-nowrap">Follow Us</span>
        </a>
      </div>

      {/* DESKTOP EMAIL ROW: centered */}
      <div className="hidden border-t border-white/[0.06] sm:flex sm:items-center sm:justify-center sm:px-4 sm:py-2">
        <a
          href="mailto:info@prdigitalmarketing.com"
          className="flex items-center gap-1.5 text-[10px] text-white transition hover:text-yellow-400 sm:text-xs md:text-sm"
        >
          <span className="text-yellow-400">✉</span>
          <span className="whitespace-nowrap">info@prdigitalmarketing.com</span>
        </a>
      </div>

      {/* MOBILE: email only, compact and positioned at the top */}
      <div className="flex items-center justify-center px-2 py-[3px] sm:hidden">
        <a
          href="mailto:info@prdigitalmarketing.com"
          className="flex items-center gap-1.5 text-[10px] leading-4 text-white transition hover:text-yellow-400"
        >
          <span className="text-yellow-400">✉</span>
          <span className="whitespace-nowrap">info@prdigitalmarketing.com</span>
        </a>
      </div>
    </div>
  );
}
