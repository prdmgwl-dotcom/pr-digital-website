const menuGroups = [
  {
    title: "DIGITAL MARKETING",
    items: [
      "SEO Services",
      "Local SEO & Google Business",
      "Social Media Marketing",
      "Google Ads / PPC",
      "Meta Ads & Lead Generation",
      "Content Marketing",
      "AI Marketing & Automation",
    ],
  },
  {
    title: "WEBSITE & TECHNOLOGY",
    items: [
      "Website Design",
      "WordPress Development",
      "Shopify & eCommerce",
      "Custom Website Development",
      "Mobile App Development",
      "Website Maintenance",
    ],
  },
  {
    title: "CREATIVE & GROWTH",
    items: [
      "Branding & Graphic Design",
      "Reels & Video Editing",
      "Marketing Packages",
      "Industries We Serve",
      "Our Projects",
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

function AgencyMegaMenu() {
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
                <a
                  key={item}
                  href="/agency"
                  className="group flex items-center justify-between rounded-md px-3 py-3 text-sm text-gray-300 transition hover:bg-yellow-400/10 hover:text-yellow-400"
                >
                  {item}
                  <span className="opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100">
                    ↗
                  </span>
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>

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

          <a
            href="/agency"
            className="rounded-md border border-yellow-500/40 px-4 py-2 text-xs font-bold text-yellow-400 transition hover:bg-yellow-400 hover:text-black"
          >
            Explore Solutions ↗
          </a>
        </div>

        <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
          {smartSolutions.map((solution, index) => (
            <a
              key={solution}
              href="/agency"
              className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-3 text-xs text-gray-300 transition hover:border-yellow-500/50 hover:text-yellow-400"
            >
              <span className="mr-2 font-bold text-yellow-400">
                {String(index + 1).padStart(2, "0")}
              </span>
              {solution}
            </a>
          ))}
        </div>
      </div>

      <div className="mt-7 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-gradient-to-r from-[#241d06] to-[#111111] p-5">
        <div>
          <h3 className="font-bold text-white">Ready to grow your business?</h3>
          <p className="mt-1 text-xs text-gray-400">
            Let's create your digital growth strategy.
          </p>
        </div>

        <a
          href="/contact"
          className="rounded-md bg-yellow-400 px-5 py-3 text-xs font-black text-black transition hover:bg-white"
        >
          Talk to Our Team ↗
        </a>
      </div>
    </div>
  );
}

export default AgencyMegaMenu;
