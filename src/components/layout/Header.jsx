import { useState } from "react";
import AgencyMegaMenu from "./AgencyMegaMenu";

const navigation = [
  { name: "Home", link: "/" },
  { name: "About", link: "/about" },
  {
    name: "Agency",
    link: "/agency",
    submenu: [
      "Digital Marketing",
      "Website & Technology",
      "Creative & Growth",
      "Software Solutions",
    ],
  },
  {
    name: "Academy",
    link: "/academy",
    submenu: ["Digital Growth Mastery", "Explore Academy"],
  },
  {
    name: "Clientele",
    link: "/clientele",
    submenu: [
      "Our Clientele",
      "Industries We Serve",
      "Client Testimonials",
      "Success Stories",
    ],
  },
  {
    name: "Projects",
    link: "/projects",
    submenu: [
      "All Projects",
      "Website Portfolio",
      "eCommerce Projects",
      "Marketing Case Studies",
    ],
  },
  {
    name: "Blogs",
    link: "/blogs",
    submenu: [
      "All Blogs",
      "SEO & Local SEO",
      "Website Development",
      "Digital Marketing",
      "AI & Automation",
    ],
  },
  { name: "Contact", link: "/contact" },
];

// DROPDOWN LINKS
function getSubmenuLink(menu, sub) {
  const links = {
    Agency: {
      "Digital Marketing": "/agency#digital-marketing",
      "Website & Technology": "/agency#website-technology",
      "Creative & Growth": "/agency#creative-growth",
      "Software Solutions": "/agency#smart-business-technology",
    },

    Academy: {
      "Digital Growth Mastery": "/academy#courses",
      "Explore Academy": "/academy#academy-overview",
    },

    Clientele: {
      "Our Clientele": "/clientele#our-clientele",
      "Industries We Serve": "/clientele#industries-we-serve",
      "Client Testimonials": "/clientele#client-testimonials",
      "Success Stories": "/clientele#success-stories",
    },

    Projects: {
      "All Projects": "/projects#all-projects",
      "Website Portfolio": "/projects#website-portfolio",
      "eCommerce Projects": "/projects#ecommerce-projects",
      "Marketing Case Studies": "/projects#marketing-case-studies",
    },

    Blogs: {
      "All Blogs": "/blogs#all-blogs",
      "SEO & Local SEO": "/blogs#seo-local-seo",
      "Website Development": "/blogs#website-development",
      "Digital Marketing": "/blogs#digital-marketing",
      "AI & Automation": "/blogs#ai-automation",
    },
  };

  return (
    links[menu]?.[sub] ||
    navigation.find((item) => item.name === menu)?.link ||
    "/"
  );
}

function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState("");
  const [agencyOpen, setAgencyOpen] = useState(false);

  return (
    <header className="sticky top-0 z-[100] border-b border-yellow-500/30 bg-[#080808] text-white">
      {/* MAIN HEADER */}
      <div className="relative mx-auto flex max-w-[1450px] items-center justify-between px-5 py-3 md:px-8">
        {/* LOGO */}
        <a
          href="/"
          className="flex h-[76px] w-[190px] shrink-0 items-center md:h-[86px] md:w-[240px]"
        >
          <img
            src="/images/pr-digital-logo.webp"
            alt="PR Digital Marketing Agency and Academy"
            className="h-full w-full object-contain"
          />
        </a>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden items-center gap-5 lg:flex xl:gap-7">
          {navigation.map((item) => (
            <div
              key={item.name}
              className="group relative"
              onMouseEnter={() => {
                if (item.name === "Agency") setAgencyOpen(true);
              }}
              onMouseLeave={() => {
                if (item.name === "Agency") setAgencyOpen(false);
              }}
            >
              {/* NAVIGATION LINK */}
              <a
                href={item.link}
                onClick={(e) => {
                  if (item.name === "Agency") {
                    e.preventDefault();
                    setAgencyOpen((previous) => !previous);
                  }
                }}
                aria-expanded={item.name === "Agency" ? agencyOpen : undefined}
                className="flex items-center gap-1 py-5 text-[13px] font-bold transition hover:text-yellow-400"
              >
                {item.name}
                {item.submenu && <span className="text-yellow-400">⌄</span>}
              </a>

              {/* AGENCY MEGA MENU */}
              {item.name === "Agency" && (
                <div
                  className={`invisible absolute left-1/2 top-full z-[110] w-[min(1200px,calc(100vw-32px))] -translate-x-1/2 translate-y-2 pt-1 opacity-0 transition-all duration-200 ${
                    agencyOpen
                      ? "visible translate-y-0 opacity-100"
                      : "group-hover:visible group-hover:translate-y-0 group-hover:opacity-100"
                  }`}
                >
                  <div className="max-h-[80vh] overflow-y-auto rounded-b-xl">
                    <AgencyMegaMenu />
                  </div>
                </div>
              )}

              {/* OTHER DESKTOP DROPDOWNS */}
              {item.submenu && item.name !== "Agency" && (
                <div className="invisible absolute left-0 top-full z-[110] w-64 translate-y-2 rounded-b-xl border border-yellow-500/30 border-t-2 border-t-yellow-400 bg-[#111111] p-3 opacity-0 shadow-2xl transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  <p className="mb-3 px-2 text-[10px] font-bold uppercase tracking-widest text-yellow-400">
                    {item.name}
                  </p>

                  {item.submenu.map((sub) => (
                    <a
                      key={sub}
                      href={getSubmenuLink(item.name, sub)}
                      className="block border-b border-white/10 px-2 py-3 text-xs text-gray-300 transition hover:translate-x-1 hover:text-yellow-400"
                    >
                      {sub}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}

          {/* PROPOSAL BUTTON */}
          <a
            href="/contact"
            className="shrink-0 rounded-md bg-yellow-400 px-5 py-3.5 text-xs font-black text-black shadow-lg shadow-yellow-500/10 transition hover:scale-105 hover:bg-yellow-300"
          >
            Get a Proposal ↗
          </a>
        </nav>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => setMobileOpen((previous) => !previous)}
          className="rounded-md border border-yellow-500/40 px-4 py-2 text-2xl text-yellow-400 lg:hidden"
          aria-label="Toggle navigation"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* MOBILE NAVIGATION */}
      {mobileOpen && (
        <nav className="max-h-[75vh] overflow-y-auto border-t border-yellow-500/20 bg-[#101010] p-5 lg:hidden">
          {navigation.map((item) => (
            <div key={item.name} className="border-b border-white/10">
              <div className="flex items-center justify-between">
                <a
                  href={item.link}
                  onClick={() => setMobileOpen(false)}
                  className="block py-4 text-sm font-semibold transition hover:text-yellow-400"
                >
                  {item.name}
                </a>

                {item.submenu && (
                  <button
                    type="button"
                    onClick={() =>
                      setMobileExpanded((previous) =>
                        previous === item.name ? "" : item.name,
                      )
                    }
                    className="px-4 py-3 text-yellow-400"
                    aria-label={`Toggle ${item.name} submenu`}
                    aria-expanded={mobileExpanded === item.name}
                  >
                    {mobileExpanded === item.name ? "−" : "+"}
                  </button>
                )}
              </div>

              {/* MOBILE SUBMENU */}
              {item.submenu && mobileExpanded === item.name && (
                <div className="space-y-1 pb-4 pl-4">
                  {item.submenu.map((sub) => (
                    <a
                      key={sub}
                      href={getSubmenuLink(item.name, sub)}
                      onClick={() => setMobileOpen(false)}
                      className="block py-2 text-xs text-gray-400 transition hover:text-yellow-400"
                    >
                      → {sub}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}

          {/* MOBILE PROPOSAL BUTTON */}
          <a
            href="/contact"
            onClick={() => setMobileOpen(false)}
            className="mt-5 block rounded-md bg-yellow-400 px-5 py-4 text-center text-sm font-black text-black"
          >
            Get a Proposal ↗
          </a>
        </nav>
      )}
    </header>
  );
}

export default Header;
