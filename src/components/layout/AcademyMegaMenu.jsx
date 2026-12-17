import { Link } from "react-router-dom";

export default function AcademyMegaMenu({ onNavigate = () => {}, mobile = false }) {
  return (
    <div className={`w-full overflow-hidden border-t-2 border-[#E9BC55] bg-[#101010] text-white shadow-[0_25px_70px_rgba(0,0,0,0.65)] ${mobile ? "rounded-xl" : "rounded-b-2xl"}`}>
      <div className="p-4 sm:p-5">
        <p className="mb-4 text-[10px] font-extrabold tracking-[2px] text-[#E9BC55]">
          LEARN WITH US
        </p>

        <Link
          to="/academy#courses"
          onClick={onNavigate}
          className="group flex min-h-[74px] items-center gap-3 rounded-xl border border-[#D6AE55]/25 bg-[#171717] p-3 transition duration-300 hover:border-[#E9BC55]/70 hover:bg-[#211b0e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9BC55]"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#E9BC55]/15 text-[#E9BC55] transition group-hover:bg-[#E9BC55]/25">
            <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m2 10 10-5 10 5-10 5-10-5Z" />
              <path d="M6 12v5c3.5 2.5 8.5 2.5 12 0v-5M22 10v6" />
            </svg>
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[13px] font-bold text-white">Digital Growth Mastery</span>
            <span className="mt-1 block text-[11px] leading-4 text-gray-400">From beginner to advanced</span>
          </span>
          <span className="shrink-0 text-lg text-[#E9BC55] transition-transform group-hover:translate-x-1">→</span>
        </Link>

        <Link
          to="/academy#academy-overview"
          onClick={onNavigate}
          className="group mt-4 flex min-h-9 items-center justify-between gap-3 text-[12px] font-bold text-[#E9BC55] transition hover:text-[#ffdb72] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9BC55]"
        >
          <span>Explore Academy</span>
          <span className="text-base transition-transform group-hover:translate-x-1">→</span>
        </Link>
      </div>
    </div>
  );
}
