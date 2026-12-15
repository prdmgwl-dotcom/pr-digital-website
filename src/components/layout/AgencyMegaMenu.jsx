import { Link } from "react-router-dom";

const serviceGroups = [
  {
    title: "DIGITAL MARKETING",
    items: [
      ["SEO Services", "/agency/seo-services"],
      ["Local SEO & Google Business", "/agency/local-seo"],
      ["Social Media Marketing", "/agency/social-media-marketing"],
      ["Google Ads / PPC", "/agency/google-ads"],
      ["Meta Ads & Lead Generation", "/agency/meta-ads"],
      ["Content Marketing", "/agency/content-marketing"],
      ["AI Marketing & Automation", "/agency/ai-marketing"],
    ],
  },
  {
    title: "WEBSITE & TECHNOLOGY",
    items: [
      ["Website Design", "/agency/website-design"],
      ["WordPress Development", "/agency/wordpress-development"],
      ["Shopify & eCommerce", "/agency/shopify-development"],
      ["Custom Website Development", "/agency/custom-website-development"],
      ["Mobile App Development", "/agency/mobile-app-development"],
      ["Website Maintenance", "/agency/website-maintenance"],
    ],
  },
  {
    title: "CREATIVE & GROWTH",
    items: [
      ["Branding & Graphic Design", "/agency/branding-graphic-design"],
      ["Reels & Video Editing", "/agency/video-editing"],
      ["Marketing Packages", "/agency/marketing-packages"],
      ["Industries We Serve", "/clientele/industries"],
      ["Our Projects", "/projects"],
    ],
  },
];

const softwareSolutions = [
  ["School Management", "school-management"],
  ["Gym Management", "gym-management"],
  ["Hospital Management", "hospital-management"],
  ["Clinic Management", "clinic-management"],
  ["College Management", "college-management"],
  ["ERP & CRM", "erp-crm"],
  ["Customer Portals", "customer-portals"],
  ["Employee Management", "employee-management"],
  ["Inventory Management", "inventory-management"],
  ["Booking Systems", "booking-systems"],
  ["Real Estate Portals", "real-estate-portals"],
  ["Custom Software", "custom-software"],
];

function MenuLink({ to, children, onNavigate }) {
  return (
    <Link
      to={to}
      onClick={onNavigate}
      className="group flex min-h-10 items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] text-gray-300 transition hover:bg-[#d6ad43]/10 hover:text-[#f5d77d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d6ad43]"
    >
      {/* GOLDEN BULLET POINT */}
      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#edc34d] transition-all duration-300 group-hover:scale-125 group-hover:bg-[#ffc900]" />

      <span className="min-w-0 flex-1">{children}</span>

      <span className="shrink-0 text-[#e9c66c] opacity-0 transition group-hover:opacity-100">
        ↗
      </span>
    </Link>
  );
}

export default function AgencyMegaMenu({ onNavigate = () => {} }) {
  return (
    <div className="max-h-[calc(100dvh-120px)] w-full overflow-x-hidden overflow-y-auto overscroll-contain rounded-b-xl border border-[#d6ad43]/40 bg-[#10100f] text-white shadow-[0_25px_70px_rgba(0,0,0,0.65)] [scrollbar-color:#80672d_#151515] [scrollbar-width:thin]">
      {/* MAIN SERVICE CATEGORIES */}
      <div className="grid grid-cols-1 gap-6 p-4 sm:grid-cols-2 sm:p-6 lg:grid-cols-3 lg:gap-8 lg:p-7">
        {serviceGroups.map((group) => (
          <div key={group.title} className="min-w-0">
            <h3 className="border-b border-[#d6ad43]/40 pb-3 text-[11px] font-extrabold tracking-[2px] text-[#edc34d]">
              {group.title}
            </h3>

            <div className="mt-3 space-y-1">
              {group.items.map(([label, path]) => (
                <MenuLink key={label} to={path} onNavigate={onNavigate}>
                  {label}
                </MenuLink>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* SMART BUSINESS TECHNOLOGY */}
      <div className="mx-4 border-t border-white/15 py-5 sm:mx-6 lg:mx-7">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-[11px] font-extrabold tracking-[2px] text-[#edc34d]">
              SMART BUSINESS TECHNOLOGY
            </h3>

            <p className="mt-2 text-xs leading-5 text-gray-400">
              Smart digital systems for modern businesses.
            </p>
          </div>

          <Link
            to="/contact?service=Smart%20Business%20Technology"
            onClick={onNavigate}
            className="inline-flex min-h-10 w-fit items-center justify-center rounded-lg border border-[#d6ad43]/60 px-4 py-2 text-[11px] font-bold text-[#edc34d] transition hover:bg-[#edc34d] hover:text-black"
          >
            Explore Solutions ↗
          </Link>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {softwareSolutions.map(([label, slug], index) => (
            <Link
              key={slug}
              to={`/agency/${slug}`}
              onClick={onNavigate}
              className="group flex min-h-11 items-center justify-between gap-2 rounded-lg border border-white/10 bg-white/[0.025] px-3 py-2.5 text-xs text-gray-300 transition hover:border-[#d6ad43]/50 hover:bg-[#d6ad43]/10 hover:text-[#f5c84c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d6ad43]"
            >
              <span className="flex min-w-0 items-center gap-2">
                <span className="shrink-0 font-bold text-[#edc34d]">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span>{label}</span>
              </span>

              <span className="shrink-0 text-[#edc34d] opacity-0 transition group-hover:opacity-100">
                ↗
              </span>
            </Link>
          ))}
        </div>
      </div>

      {/* BOTTOM CTA */}
      <div className="mx-4 mb-4 flex flex-col justify-between gap-4 rounded-xl border border-[#d6ad43]/20 bg-gradient-to-r from-[#2a210b] to-[#17140d] p-5 sm:mx-6 sm:flex-row sm:items-center lg:mx-7">
        <div>
          <h3 className="text-sm font-bold text-white">
            Ready to grow your business?
          </h3>

          <p className="mt-1 text-xs leading-5 text-gray-400">
            Let's discuss your digital growth strategy.
          </p>
        </div>

        <Link
          to="/contact"
          onClick={onNavigate}
          className="inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-[#ffc900] px-5 py-3 text-[11px] font-extrabold text-black transition hover:-translate-y-0.5 hover:bg-[#ffdb4d] sm:w-fit"
        >
          Talk to Our Team ↗
        </Link>
      </div>
    </div>
  );
}
