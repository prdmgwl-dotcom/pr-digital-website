import { useEffect, useRef, useState } from "react";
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
    link: "/blog",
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
      "All Blogs": "/blog",
      "SEO & Local SEO": "/blog/category/seo-local-seo",
      "Website Development": "/blog/category/website-development",
      "Digital Marketing": "/blog/category/digital-marketing",
      "AI & Automation": "/blog/category/ai-automation",
    },
  };

  return links[menu]?.[sub] || "/";
}

const menuDescriptions = {
  Academy: {
    subtitle: "LEARN. BUILD. GROW.",
    description: "Explore professional learning and career development.",
    footer: "Upgrade your skills. Shape your future.",
  },
  Clientele: {
    subtitle: "TRUSTED PARTNERSHIPS",
    description: "Discover the businesses and industries we work with.",
    footer: "Building relationships. Creating impact.",
  },
  Projects: {
    subtitle: "OUR CREATIVE WORK",
    description: "Explore digital experiences built for real businesses.",
    footer: "Ideas transformed into digital experiences.",
  },
  Blogs: {
    subtitle: "INSIGHTS & IDEAS",
    description: "Explore insights, strategies and digital trends.",
    footer: "Knowledge that moves businesses forward.",
  },
};

function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState("");
  const [activeDropdown, setActiveDropdown] = useState("");
  const headerRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setActiveDropdown("");
        setMobileOpen(false);
        setMobileExpanded("");
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setActiveDropdown("");
        setMobileOpen(false);
        setMobileExpanded("");
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("touchstart", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("touchstart", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const closeMenus = () => {
    setActiveDropdown("");
    setMobileOpen(false);
    setMobileExpanded("");
  };

  const toggleDropdown = (name) => {
    setActiveDropdown((previous) => (previous === name ? "" : name));
  };

  const toggleMobileSubmenu = (name) => {
    setMobileExpanded((previous) => (previous === name ? "" : name));
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-[100] w-full border-b border-[#C9A34E]/25 bg-[#080808] text-white"
    >
      <style>{`
        .premium-nav-dropdown {
          transform-origin: top center;
          animation: nav-dropdown-enter 260ms cubic-bezier(.2,.8,.2,1) both;
        }

        @keyframes nav-dropdown-enter {
          from {
            opacity: 0;
            transform: translateY(12px) scale(.98);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .nav-arrow {
          display: inline-block;
          transition: transform 250ms ease;
        }

        .nav-arrow-open {
          transform: rotate(180deg);
        }

        .mobile-submenu-enter {
          animation: mobile-submenu-enter 250ms ease both;
        }

        @keyframes mobile-submenu-enter {
          from {
            opacity: 0;
            transform: translateY(-8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .premium-menu-item {
          position: relative;
          overflow: hidden;
          transition: all 250ms ease;
        }

        .premium-menu-item::before {
          content: "";
          position: absolute;
          left: 0;
          top: 20%;
          width: 2px;
          height: 60%;
          border-radius: 10px;
          background: #E9BC55;
          opacity: 0;
          transition: opacity 250ms ease;
        }

        .premium-menu-item:hover::before {
          opacity: 1;
        }

        @media (max-width: 1023px) {
          .mobile-agency-menu {
            width: 100%;
            max-width: 100%;
            overflow-x: hidden;
          }

          .mobile-agency-menu > div {
            max-width: 100%;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .premium-nav-dropdown,
          .mobile-submenu-enter,
          .nav-arrow,
          .premium-menu-item {
            animation: none;
            transition: none;
          }
        }
      `}</style>

      {/* HEADER BAR */}
      <div className="relative mx-auto flex max-w-[1450px] items-center justify-between gap-3 px-4 py-3 sm:px-5 md:px-8">
        {/* LOGO */}
        <a
          href="/"
          onClick={closeMenus}
          className="flex h-[58px] w-[145px] shrink-0 items-center sm:h-[70px] sm:w-[175px] lg:h-[86px] lg:w-[220px]"
        >
          <img
            src="/images/pr-digital-logo.webp"
            alt="PR Digital Marketing Agency and Academy"
            className="h-full w-full object-contain"
          />
        </a>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden items-center gap-4 lg:flex xl:gap-7">
          {navigation.map((item) => {
            const isOpen = activeDropdown === item.name;

            return (
              <div key={item.name} className="relative">
                <div className="flex items-center gap-1">
                  <a
                    href={item.link}
                    onClick={closeMenus}
                    className={`relative py-5 text-[13px] font-bold tracking-[0.015em] transition-all duration-300 ${
                      isOpen
                        ? "text-[#F2C45E]"
                        : "text-white hover:text-[#F2C45E]"
                    }`}
                  >
                    {item.name}

                    <span
                      className={`absolute -bottom-1 left-0 h-[2px] rounded-full bg-gradient-to-r from-[#E9BC55] to-[#F59E0B] transition-all duration-300 ${
                        isOpen ? "w-full" : "w-0"
                      }`}
                    />
                  </a>

                  {item.submenu && (
                    <button
                      type="button"
                      onClick={() => toggleDropdown(item.name)}
                      aria-label={`Toggle ${item.name} menu`}
                      aria-expanded={isOpen}
                      className={`flex h-8 w-7 items-center justify-center rounded-md text-[#E9BC55] transition hover:bg-[#E9BC55]/10 ${
                        isOpen ? "bg-[#E9BC55]/10" : ""
                      }`}
                    >
                      <svg
                        className={`nav-arrow ${
                          isOpen ? "nav-arrow-open" : ""
                        }`}
                        width="13"
                        height="13"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </button>
                  )}
                </div>

                {/* AGENCY MEGA MENU */}
                {item.name === "Agency" && isOpen && (
                  <div className="premium-nav-dropdown absolute left-1/2 top-full z-[120] w-[min(1200px,calc(100vw-32px))] -translate-x-1/2 pt-3">
                    <div className="rounded-2xl border border-[#D6AE55]/30 bg-[#101010] shadow-[0_25px_80px_rgba(0,0,0,0.65)]">
                      <AgencyMegaMenu onNavigate={closeMenus} />
                    </div>
                  </div>
                )}

                {/* PREMIUM DESKTOP DROPDOWNS */}
                {item.submenu && item.name !== "Agency" && isOpen && (
                  <div className="premium-nav-dropdown absolute left-1/2 top-full z-[120] w-[340px] -translate-x-1/2 pt-3">
                    <div className="overflow-hidden rounded-2xl border border-[#D6AE55]/30 border-t-[2px] border-t-[#E9BC55] bg-[#101010] shadow-[0_25px_80px_rgba(0,0,0,0.7)]">
                      {/* DROPDOWN HEADER */}
                      <div className="relative overflow-hidden border-b border-white/[0.08] px-6 pb-5 pt-5">
                        <div className="pointer-events-none absolute -right-10 -top-12 h-32 w-32 rounded-full bg-[#D6AE55]/[0.08] blur-2xl" />

                        <div className="relative">
                          <div className="mb-3 flex items-center gap-2">
                            <span className="h-[2px] w-6 rounded-full bg-[#E9BC55]" />
                            <p className="text-[10px] font-extrabold tracking-[0.2em] text-[#E9BC55]">
                              {menuDescriptions[item.name]?.subtitle}
                            </p>
                          </div>

                          <h3 className="text-lg font-bold tracking-tight text-white">
                            Explore {item.name}
                          </h3>

                          <p className="mt-1.5 text-[11px] leading-5 text-[#99958C]">
                            {menuDescriptions[item.name]?.description}
                          </p>
                        </div>
                      </div>

                      {/* NUMBERED MENU ITEMS */}
                      <div className="space-y-1 p-3">
                        {item.submenu.map((sub, index) => (
                          <a
                            key={sub}
                            href={getSubmenuLink(item.name, sub)}
                            onClick={closeMenus}
                            className="premium-menu-item group flex min-h-[55px] items-center gap-3 rounded-xl border border-transparent px-3 py-2.5 text-decoration-none hover:border-[#D6AE55]/20 hover:bg-gradient-to-r hover:from-[#D6AE55]/[0.12] hover:to-transparent"
                          >
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#D6AE55]/15 bg-[#D6AE55]/[0.08] text-[10px] font-extrabold tracking-wide text-[#E9BC55] transition-all duration-300 group-hover:border-[#E9BC55]/50 group-hover:bg-[#E9BC55] group-hover:text-[#17120A]">
                              {String(index + 1).padStart(2, "0")}
                            </span>

                            <span className="min-w-0 flex-1 text-[12px] font-semibold tracking-[0.01em] text-[#D5D2CA] transition-colors duration-300 group-hover:text-white">
                              {sub}
                            </span>

                            <span className="translate-x-[-4px] text-sm text-[#E9BC55] opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
                              ↗
                            </span>
                          </a>
                        ))}
                      </div>

                      {/* DROPDOWN FOOTER */}
                      <div className="flex items-center gap-2 border-t border-white/[0.08] bg-[#D6AE55]/[0.045] px-5 py-3.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#E9BC55] shadow-[0_0_10px_rgba(233,188,85,0.7)]" />
                        <p className="text-[10px] font-medium tracking-wide text-[#AAA59B]">
                          {menuDescriptions[item.name]?.footer}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          {/* PROPOSAL BUTTON */}
          <a
            href="/contact"
            onClick={closeMenus}
            className="shrink-0 rounded-lg bg-gradient-to-r from-[#F4CE68] via-[#F6BD35] to-[#EFAF19] px-5 py-3.5 text-xs font-black tracking-wide text-[#17120A] shadow-[0_5px_22px_rgba(226,177,55,0.16)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_28px_rgba(226,177,55,0.28)]"
          >
            Get a Proposal ↗
          </a>
        </nav>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => {
            setMobileOpen((previous) => !previous);
            setMobileExpanded("");
          }}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D6AE55]/40 text-2xl text-[#E9BC55] transition hover:bg-[#D6AE55]/10 lg:hidden"
          aria-label="Toggle navigation"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* MOBILE NAVIGATION */}
      {mobileOpen && (
        <nav className="max-h-[calc(100dvh-82px)] overflow-y-auto overscroll-contain border-t border-[#D6AE55]/20 bg-[#0D0D0D] px-4 pb-6 pt-3 shadow-2xl lg:hidden">
          {navigation.map((item) => {
            const isExpanded = mobileExpanded === item.name;

            return (
              <div key={item.name} className="border-b border-white/[0.08]">
                <div className="flex items-center justify-between gap-2">
                  <a
                    href={item.link}
                    onClick={closeMenus}
                    className="block min-h-12 flex-1 py-4 text-[13px] font-semibold tracking-wide text-white transition hover:text-[#E9BC55]"
                  >
                    {item.name}
                  </a>

                  {item.submenu && (
                    <button
                      type="button"
                      onClick={() => toggleMobileSubmenu(item.name)}
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-[#E9BC55] transition hover:bg-[#D6AE55]/10 ${
                        isExpanded ? "bg-[#D6AE55]/10" : ""
                      }`}
                      aria-label={`Toggle ${item.name} submenu`}
                      aria-expanded={isExpanded}
                    >
                      <svg
                        className={`nav-arrow ${
                          isExpanded ? "nav-arrow-open" : ""
                        }`}
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </button>
                  )}
                </div>

                {/* MOBILE AGENCY MENU */}
                {item.name === "Agency" && isExpanded && (
                  <div className="mobile-submenu-enter mobile-agency-menu mb-4 max-h-[65vh] overflow-y-auto overscroll-contain rounded-xl border border-[#D6AE55]/30 bg-[#101010]">
                    <AgencyMegaMenu onNavigate={closeMenus} />
                  </div>
                )}

                {/* MOBILE PREMIUM SUBMENUS */}
                {item.submenu && item.name !== "Agency" && isExpanded && (
                  <div className="mobile-submenu-enter mb-4 overflow-hidden rounded-xl border border-[#D6AE55]/25 border-t-2 border-t-[#E9BC55] bg-[#101010]">
                    <div className="border-b border-white/[0.08] bg-[#D6AE55]/[0.04] px-4 py-4">
                      <div className="flex items-center gap-2">
                        <span className="h-[2px] w-5 rounded-full bg-[#E9BC55]" />
                        <p className="text-[10px] font-extrabold tracking-[0.18em] text-[#E9BC55]">
                          {menuDescriptions[item.name]?.subtitle}
                        </p>
                      </div>

                      <p className="mt-2 text-[11px] leading-5 text-[#99958C]">
                        {menuDescriptions[item.name]?.description}
                      </p>
                    </div>

                    <div className="space-y-1 p-2">
                      {item.submenu.map((sub, index) => (
                        <a
                          key={sub}
                          href={getSubmenuLink(item.name, sub)}
                          onClick={closeMenus}
                          className="group flex min-h-12 items-center gap-3 rounded-lg border border-transparent px-3 py-2.5 transition hover:border-[#D6AE55]/20 hover:bg-[#D6AE55]/[0.09]"
                        >
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#D6AE55]/20 bg-[#D6AE55]/[0.08] text-[10px] font-extrabold text-[#E9BC55]">
                            {String(index + 1).padStart(2, "0")}
                          </span>

                          <span className="min-w-0 flex-1 text-xs font-semibold text-[#D5D2CA] transition group-hover:text-white">
                            {sub}
                          </span>

                          <span className="text-sm text-[#E9BC55] opacity-70">
                            ↗
                          </span>
                        </a>
                      ))}
                    </div>

                    <div className="border-t border-white/[0.08] px-4 py-3">
                      <p className="text-[10px] text-[#AAA59B]">
                        {menuDescriptions[item.name]?.footer}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          {/* MOBILE PROPOSAL BUTTON */}
          <a
            href="/contact"
            onClick={closeMenus}
            className="mt-5 block rounded-xl bg-gradient-to-r from-[#F4CE68] to-[#EFAF19] px-5 py-4 text-center text-sm font-black tracking-wide text-[#17120A] shadow-lg"
          >
            Get a Proposal ↗
          </a>
        </nav>
      )}
    </header>
  );
}

export default Header;
