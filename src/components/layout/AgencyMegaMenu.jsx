import { Link } from "react-router-dom";

const menuGroups = [
  {
    title: "DIGITAL MARKETING",
    items: [
      { name: "SEO Services", link: "/seo-services" },
      { name: "Local SEO & Google Business", link: "/agency/local-seo" },
      {
        name: "Social Media Marketing",
        link: "/agency/social-media-marketing",
      },
      { name: "Google Ads / PPC", link: "/agency/google-ads" },
      { name: "Meta Ads & Lead Generation", link: "/agency/meta-ads" },
      { name: "Content Marketing", link: "/agency/content-marketing" },
      { name: "AI Marketing & Automation", link: "/agency/ai-marketing" },
    ],
  },
  {
    title: "WEBSITE & TECHNOLOGY",
    items: [
      { name: "Website Design", link: "/agency/website-design" },
      { name: "WordPress Development", link: "/agency/wordpress-development" },
      { name: "Shopify & eCommerce", link: "/agency/shopify-ecommerce" },
      {
        name: "Custom Website Development",
        link: "/agency/custom-website-development",
      },
      {
        name: "Mobile App Development",
        link: "/agency/mobile-app-development",
      },
      { name: "Website Maintenance", link: "/agency/website-maintenance" },
    ],
  },
  {
    title: "CREATIVE & GROWTH",
    items: [
      {
        name: "Branding & Graphic Design",
        link: "/agency/branding-graphic-design",
      },
      { name: "Reels & Video Editing", link: "/agency/reels-video-editing" },
      { name: "Marketing Packages", link: "/agency/marketing-packages" },
      { name: "Industries We Serve", link: "/clientele#industries-we-serve" },
      { name: "Our Projects", link: "/projects#all-projects" },
    ],
  },
];

const smartSolutions = [
  { name: "School Management", slug: "school-management" },
  { name: "Gym Management", slug: "gym-management" },
  { name: "Hospital Management", slug: "hospital-management" },
  { name: "Clinic Management", slug: "clinic-management" },
  { name: "College Management", slug: "college-management" },
  { name: "ERP & CRM", slug: "erp-crm" },
  { name: "Customer Portals", slug: "customer-portals" },
  { name: "Employee Management", slug: "employee-management" },
  { name: "Inventory Management", slug: "inventory-management" },
  { name: "Booking Systems", slug: "booking-systems" },
  { name: "Real Estate Portals", slug: "real-estate-portals" },
  { name: "Custom Software", slug: "custom-software" },
];

function AgencyMegaMenu({ onNavigate = () => {} }) {
  const linkClass =
    "group flex min-h-11 items-center justify-between rounded-lg px-3 py-3 text-sm text-gray-300 no-underline transition hover:bg-yellow-400/10 hover:text-yellow-400";

  return (
    <div className="relative max-h-[calc(100dvh-90px)] w-full overflow-y-auto overscroll-contain rounded-b-2xl border border-yellow-500/30 bg-[#101010] p-4 shadow-2xl sm:p-6 md:p-8">
      {/* MAIN MENU GROUPS */}
      <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        {menuGroups.map((group) => (
          <div key={group.title} className="min-w-0">
            <h3 className="mb-3 border-b border-yellow-500/30 pb-3 text-xs font-black tracking-widest text-yellow-400 sm:mb-4">
              {group.title}
            </h3>

            <div className="grid grid-cols-1 gap-1">
              {group.items.map((item) => (
                <Link
                  key={item.name}
                  to={item.link}
                  onClick={onNavigate}
                  className={linkClass}
                >
                  <span>{item.name}</span>
                  <span className="ml-3 text-yellow-400 opacity-70 transition group-hover:translate-x-1">
                    ↗
                  </span>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* SMART BUSINESS TECHNOLOGY */}
      <div className="mt-7 border-t border-white/10 pt-6 sm:mt-9 sm:pt-7">
        <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-bold tracking-widest text-yellow-400">
              SMART BUSINESS TECHNOLOGY
            </p>
            <p className="mt-2 text-sm text-gray-400">
              Smart digital systems for modern businesses.
            </p>
          </div>

          <Link
            to="/agency/school-management"
            onClick={onNavigate}
            className="inline-flex min-h-10 w-fit items-center rounded-lg border border-yellow-500/40 px-4 py-2 text-xs font-bold text-yellow-400 no-underline transition hover:bg-yellow-400 hover:text-black"
          >
            Explore Solutions ↗
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {smartSolutions.map((solution, index) => (
            <Link
              key={solution.slug}
              to={`/agency/${solution.slug}`}
              onClick={onNavigate}
              className="group flex min-h-11 items-center justify-between gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-3 text-xs text-gray-300 no-underline transition hover:border-yellow-500/50 hover:bg-yellow-400/10 hover:text-yellow-400"
            >
              <span className="min-w-0">
                <span className="mr-2 font-bold text-yellow-400">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {solution.name}
              </span>
              <span className="shrink-0 text-yellow-400">↗</span>
            </Link>
          ))}
        </div>
      </div>

      {/* BOTTOM CTA */}
      <div className="mt-7 flex flex-col gap-4 rounded-xl bg-gradient-to-r from-[#241d06] to-[#111111] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div>
          <h3 className="font-bold text-white">Ready to grow your business?</h3>
          <p className="mt-1 text-xs text-gray-400">
            Let's create your digital growth strategy.
          </p>
        </div>

        <Link
          to="/contact"
          onClick={onNavigate}
          className="inline-flex min-h-11 items-center justify-center rounded-lg bg-yellow-400 px-5 py-3 text-xs font-black text-black no-underline transition hover:bg-white"
        >
          Talk to Our Team ↗
        </Link>
      </div>
    </div>
  );
}

export default AgencyMegaMenu;
