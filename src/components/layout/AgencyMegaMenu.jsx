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
  return (
    <div className="w-full rounded-b-2xl border border-yellow-500/30 bg-[#101010] p-6 shadow-2xl md:p-8">
      <div className="grid gap-8 md:grid-cols-3">
        {menuGroups.map((group) => (
          <div key={group.title}>
            <h3 className="mb-5 border-b border-yellow-500/30 pb-3 text-xs font-black tracking-widest text-yellow-400">
              {group.title}
            </h3>

            <div className="space-y-1">
              {group.items.map((item) => (
                <Link
                  key={item.name}
                  to={item.link}
                  onClick={onNavigate}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = "#FACC15";
                    e.currentTarget.style.backgroundColor =
                      "rgba(250, 204, 21, 0.10)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = "#D1D5DB";
                    e.currentTarget.style.backgroundColor = "transparent";
                  }}
                  style={{
                    color: "#D1D5DB",
                    textDecoration: "none",
                    backgroundColor: "transparent",
                  }}
                  className="group flex items-center justify-between rounded-md px-3 py-3 text-sm transition-all duration-200"
                >
                  {item.name}
                  <span className="opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100">
                    ↗
                  </span>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* SMART BUSINESS TECHNOLOGY */}
      <div className="mt-8 border-t border-white/10 pt-7">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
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
            className="rounded-md border border-yellow-500/40 px-4 py-2 text-xs font-bold !text-yellow-400 no-underline transition hover:bg-yellow-400 hover:!text-black"
          >
            Explore Solutions ↗
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
          {smartSolutions.map((solution, index) => (
            <Link
              key={solution.slug}
              to={`/agency/${solution.slug}`}
              onClick={onNavigate}
              className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-3 text-xs !text-gray-300 visited:!text-gray-300 no-underline transition hover:border-yellow-500/50 hover:bg-yellow-400/10 hover:!text-yellow-400"
            >
              <span className="mr-2 font-bold text-yellow-400">
                {String(index + 1).padStart(2, "0")}
              </span>
              {solution.name}
              <span className="float-right text-yellow-400">↗</span>
            </Link>
          ))}
        </div>
      </div>

      {/* BOTTOM CTA */}
      <div className="mt-7 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-gradient-to-r from-[#241d06] to-[#111111] p-5">
        <div>
          <h3 className="font-bold text-white">Ready to grow your business?</h3>
          <p className="mt-1 text-xs text-gray-400">
            Let's create your digital growth strategy.
          </p>
        </div>

        <Link
          to="/contact"
          onClick={onNavigate}
          className="rounded-md bg-yellow-400 px-5 py-3 text-xs font-black text-black no-underline transition hover:bg-white"
        >
          Talk to Our Team ↗
        </Link>
      </div>
    </div>
  );
}

export default AgencyMegaMenu;
