import React from "react";

export default function TopBar() {
  return (
    <div className="w-full border-b border-white/10 bg-black text-white">
      <div className="mx-auto flex w-full max-w-[1450px] flex-wrap items-center justify-between gap-x-3 gap-y-2 px-3 py-2 sm:px-5 md:px-8">
        {/* Email */}
        {/* <a
          href="mailto:info@prdigitalmarketing.com"
          className="flex items-center gap-1.5 text-[10px] text-white transition hover:text-yellow-400 sm:text-xs md:text-sm"
        >
          <span className="text-yellow-400">✉</span>
          <span className="whitespace-nowrap">info@prdigitalmarketing.com</span>
        </a> */}

        {/* Center Tagline */}
        <div className="order-3 w-full text-center text-[9px] font-extrabold tracking-[1px] text-yellow-400 sm:order-none sm:w-auto sm:text-[10px] md:text-xs md:tracking-[2px]">
          DIGITAL GROWTH. REAL RESULTS.
        </div>

        {/* Follow Us */}
        <div className="flex items-center gap-1.5 text-[10px] sm:text-xs md:text-sm">
          <span className="text-yellow-400">◎</span>
          <span className="whitespace-nowrap">Follow Us</span>
        </div>
      </div>
    </div>
  );
}
