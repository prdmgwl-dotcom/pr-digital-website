import { Link } from "react-router-dom";

const menuGroups = [
  {
    title: "DIGITAL MARKETING",
    items: [
      { name: "SEO Services", link: "/seo-services" },
      { name: "Local SEO & Google Business", link: "/seo-services" },
      { name: "Social Media Marketing", link: "/agency#digital-marketing" },
      { name: "Google Ads / PPC", link: "/agency#digital-marketing" },
      { name: "Meta Ads & Lead Generation", link: "/agency#digital-marketing" },
      { name: "Content Marketing", link: "/agency#digital-marketing" },
      { name: "AI Marketing & Automation", link: "/agency#digital-marketing" },
    ],
  },
  {
    title: "WEBSITE & TECHNOLOGY",
    items: [
      { name: "Website Design", link: "/agency#website-technology" },
      { name: "WordPress Development", link: "/agency#website-technology" },
      { name: "Shopify & eCommerce", link: "/agency#website-technology" },
      {
        name: "Custom Website Development",
        link: "/agency#website-technology",
      },
      { name: "Mobile App Development", link: "/agency#website-technology" },
      { name: "Website Maintenance", link: "/agency#website-technology" },
    ],
  },
  {
    title: "CREATIVE & GROWTH",
    items: [
      { name: "Branding & Graphic Design", link: "/agency#creative-growth" },
      { name: "Reels & Video Editing", link: "/agency#creative-growth" },
      { name: "Marketing Packages", link: "/agency#creative-growth" },
      { name: "Industries We Serve", link: "/clientele#industries-we-serve" },
      { name: "Our Projects", link: "/projects#all-projects" },
    ],
  },
];

const smartSolutions = [
  "School Management",
  "Gym Management",
  "Hospital Management",
  "Clinic Management",
  "College Management",
  "ERP & CRM",
  "Customer Portals",
  "Employee Management",
  "Inventory Management",
  "Booking Systems",
  "Real Estate Portals",
  "Custom Software",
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
                  className="group flex items-center justify-between rounded-md px-3 py-3 text-sm text-gray-300 transition hover:bg-yellow-400/10 hover:text-yellow-400"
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
            to="/agency#smart-business-technology"
            onClick={onNavigate}
            className="rounded-md border border-yellow-500/40 px-4 py-2 text-xs font-bold text-yellow-400 transition hover:bg-yellow-400 hover:text-black"
          >
            Explore Solutions ↗
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
          {smartSolutions.map((solution, index) => (
            <Link
              key={solution}
              to="/agency#smart-business-technology"
              onClick={onNavigate}
              className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-3 text-xs text-gray-300 transition hover:border-yellow-500/50 hover:text-yellow-400"
            >
              <span className="mr-2 font-bold text-yellow-400">
                {String(index + 1).padStart(2, "0")}
              </span>
              {solution}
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
          className="rounded-md bg-yellow-400 px-5 py-3 text-xs font-black text-black transition hover:bg-white"
        >
          Talk to Our Team ↗
        </Link>
      </div>
    </div>
  );
}

export default AgencyMegaMenu;
