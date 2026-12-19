import React from "react";

export default function TopBar() {
  return (
    <div className="w-full border-b border-white/10 bg-[#050505] text-white">
      <div className="mx-auto grid w-full max-w-[1600px] grid-cols-[minmax(0,1fr)_auto] items-center gap-x-2 px-3 py-2 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] sm:gap-3 sm:px-5 md:px-6 lg:px-8">
        {/* LEFT: Slogan — mobile: top-left, compact and single-line */}
        <div className="min-w-0 justify-self-start text-left text-[6.5px] font-extrabold uppercase tracking-[0.25px] text-[#F2C45E] min-[390px]:text-[7px] min-[390px]:tracking-[0.35px] sm:text-[10px] sm:tracking-[1px] md:text-xs md:tracking-[1.7px]">
          <span className="whitespace-nowrap">
            DIGITAL GROWTH. REAL RESULTS.
          </span>
        </div>

        {/* EMAIL: mobile top-right; desktop exactly centered */}
        <a
          href="mailto:info@prdigitalmarketing.com"
          aria-label="Email PR Digital Marketing Agency"
          className="inline-flex min-w-0 max-w-full items-center justify-self-end gap-1 whitespace-nowrap text-[7px] font-medium tracking-normal text-gray-200 transition hover:text-[#F2C45E] min-[390px]:gap-1.5 min-[390px]:text-[8px] sm:col-start-2 sm:justify-self-center sm:gap-2 sm:rounded-full sm:border sm:border-white/[0.07] sm:bg-white/[0.03] sm:px-3 sm:py-1 sm:text-xs md:text-sm"
        >
          <span className="shrink-0 text-[#E9BC55]" aria-hidden="true">
            ✉
          </span>
          <span>info@prdigitalmarketing.com</span>
        </a>

        {/* RIGHT: Follow Us — desktop only */}
        <a
          href="#"
          aria-label="Follow PR Digital on social media"
          className="hidden min-w-0 items-center justify-end gap-1.5 whitespace-nowrap text-[10px] text-gray-200 transition hover:text-[#F2C45E] sm:inline-flex sm:text-xs md:text-sm"
        >
          <span className="text-[#E9BC55]" aria-hidden="true">
            ◎
          </span>
          <span>Follow Us</span>
        </a>
      </div>
    </div>
  );
}
