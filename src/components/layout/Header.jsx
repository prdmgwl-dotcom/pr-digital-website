import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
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
      "Our Clientele": "/clientele/our-clientele",
      "Industries We Serve": "/clientele/industries",
      "Client Testimonials": "/clientele/testimonials",
      "Success Stories": "/clientele/success-stories",
    },
    Projects: {
      "All Projects": "/projects",
      "Website Portfolio": "/projects/website-portfolio",
      "eCommerce Projects": "/projects/ecommerce",
      "Marketing Case Studies": "/projects/marketing-case-studies",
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

function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState("");
  const [activeDropdown, setActiveDropdown] = useState("");
  const headerRef = useRef(null);

  const closeMenus = () => {
    setMobileOpen(false);
    setMobileExpanded("");
    setActiveDropdown("");
  };

  const toggleMobileSubmenu = (name) => {
    setMobileExpanded((previous) => (previous === name ? "" : name));
  };

  const toggleDesktopDropdown = (name) => {
    setActiveDropdown((previous) => (previous === name ? "" : name));
  };

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        closeMenus();
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") closeMenus();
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

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-[100] w-full border-b border-[#D6AE55]/25 bg-[#080808] text-white"
    >
      <style>{`
        .premium-nav-dropdown {
          transform-origin: top center;
          animation: navDropdownEnter 220ms ease both;
        }

        @keyframes navDropdownEnter {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .nav-arrow {
          transition: transform 220ms ease;
        }

        .nav-arrow-open {
          transform: rotate(180deg);
        }

        @media (prefers-reduced-motion: reduce) {
          .premium-nav-dropdown,
          .nav-arrow {
            animation: none;
            transition: none;
          }
        }
      `}</style>

      {/* HEADER BAR */}
      <div className="relative mx-auto flex max-w-[1450px] items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          to="/"
          onClick={closeMenus}
          className="flex h-[58px] w-[145px] shrink-0 items-center sm:h-[70px] sm:w-[175px] lg:h-[86px] lg:w-[220px]"
        >
          <img
            src="/images/pr-digital-logo.webp"
            alt="PR Digital Marketing Agency and Academy"
            className="h-full w-full object-contain"
          />
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden items-center gap-4 lg:flex xl:gap-6">
          {navigation.map((item) => {
            const isOpen = activeDropdown === item.name;

            return (
              <div
                key={item.name}
                className="relative"
                onMouseEnter={() => {
                  if (item.submenu) setActiveDropdown(item.name);
                }}
                onMouseLeave={() => {
                  if (item.submenu) setActiveDropdown("");
                }}
              >
                <div className="flex items-center gap-1">
                  <Link
                    to={item.link}
                    onClick={closeMenus}
                    className={`relative py-5 text-[13px] font-bold transition ${
                      isOpen
                        ? "text-[#F2C45E]"
                        : "text-white hover:text-[#F2C45E]"
                    }`}
                  >
                    {item.name}
                    <span
                      className={`absolute -bottom-1 left-0 h-[2px] bg-[#E9BC55] transition-all ${
                        isOpen ? "w-full" : "w-0"
                      }`}
                    />
                  </Link>

                  {item.submenu && (
                    <button
                      type="button"
                      onClick={() => toggleDesktopDropdown(item.name)}
                      aria-label={`Toggle ${item.name} menu`}
                      aria-expanded={isOpen}
                      className="flex h-8 w-7 items-center justify-center rounded-md text-[#E9BC55] hover:bg-[#E9BC55]/10"
                    >
                      <svg
                        className={`nav-arrow ${isOpen ? "nav-arrow-open" : ""}`}
                        width="14"
                        height="14"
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

                {/* DESKTOP AGENCY MEGA MENU */}
                {item.name === "Agency" && isOpen && (
                  <div className="premium-nav-dropdown absolute left-1/2 top-full z-[120] w-[min(1200px,calc(100vw-32px))] -translate-x-1/2 pt-3">
                    <div className="max-h-[80vh] overflow-y-auto overscroll-contain rounded-2xl border border-[#D6AE55]/30 bg-[#101010] shadow-[0_25px_80px_rgba(0,0,0,0.65)]">
                      <AgencyMegaMenu onNavigate={closeMenus} />
                    </div>
                  </div>
                )}

                {/* OTHER DESKTOP DROPDOWNS */}
                {item.submenu && item.name !== "Agency" && isOpen && (
                  <div className="premium-nav-dropdown absolute left-1/2 top-full z-[120] w-[320px] -translate-x-1/2 pt-3">
                    <div className="overflow-hidden rounded-xl border border-[#D6AE55]/30 bg-[#101010] p-3 shadow-2xl">
                      <p className="border-b border-white/10 px-3 pb-3 pt-2 text-[10px] font-bold uppercase tracking-[2px] text-[#E9BC55]">
                        Explore {item.name}
                      </p>

                      {item.submenu.map((sub, index) => (
                        <Link
                          key={sub}
                          to={getSubmenuLink(item.name, sub)}
                          onClick={closeMenus}
                          className="group flex items-center gap-3 rounded-lg px-3 py-3 text-xs text-gray-300 transition hover:translate-x-1 hover:bg-[#D6AE55]/10 hover:text-white"
                        >
                          <span className="text-[10px] font-bold text-[#E9BC55]">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span className="flex-1">{sub}</span>
                          <span className="text-[#E9BC55] opacity-0 group-hover:opacity-100">
                            ↗
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          <Link
            to="/contact"
            onClick={closeMenus}
            className="shrink-0 rounded-lg bg-gradient-to-r from-[#F4CE68] to-[#EFAF19] px-5 py-3.5 text-xs font-black text-[#17120A] shadow-lg transition hover:-translate-y-1"
          >
            Get a Proposal ↗
          </Link>
        </nav>

        {/* MOBILE TOGGLE */}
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
        <nav className="max-h-[calc(100dvh-82px)] overflow-y-auto overscroll-contain border-t border-[#D6AE55]/20 bg-[#0D0D0D] px-4 pb-7 pt-3 shadow-2xl lg:hidden">
          {navigation.map((item) => {
            const isExpanded = mobileExpanded === item.name;

            return (
              <div key={item.name} className="border-b border-white/10">
                <div className="flex items-center justify-between gap-2">
                  <Link
                    to={item.link}
                    onClick={closeMenus}
                    className="flex min-h-12 flex-1 items-center py-3 text-sm font-semibold text-white transition hover:text-[#E9BC55]"
                  >
                    {item.name}
                  </Link>

                  {item.submenu && (
                    <button
                      type="button"
                      onClick={() => toggleMobileSubmenu(item.name)}
                      aria-label={`Toggle ${item.name} submenu`}
                      aria-expanded={isExpanded}
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-[#E9BC55] transition hover:bg-[#D6AE55]/10 ${
                        isExpanded ? "bg-[#D6AE55]/10" : ""
                      }`}
                    >
                      <svg
                        className={`nav-arrow ${isExpanded ? "nav-arrow-open" : ""}`}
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

                {/* MOBILE AGENCY MENU: SAME COMPONENT AS DESKTOP */}
                {item.name === "Agency" && isExpanded && (
                  <div className="premium-nav-dropdown mb-4 max-h-[65vh] overflow-y-auto overscroll-contain rounded-xl border border-[#D6AE55]/30 bg-[#101010]">
                    <AgencyMegaMenu onNavigate={closeMenus} />
                  </div>
                )}

                {/* OTHER MOBILE SUBMENUS */}
                {item.submenu && item.name !== "Agency" && isExpanded && (
                  <div className="mb-4 overflow-hidden rounded-xl border border-[#D6AE55]/25 bg-[#101010] p-2">
                    {item.submenu.map((sub, index) => (
                      <Link
                        key={sub}
                        to={getSubmenuLink(item.name, sub)}
                        onClick={closeMenus}
                        className="flex min-h-12 items-center gap-3 rounded-lg px-3 py-3 text-xs font-medium text-gray-300 transition hover:bg-[#D6AE55]/10 hover:text-white"
                      >
                        <span className="text-[10px] font-bold text-[#E9BC55]">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="flex-1">{sub}</span>
                        <span className="text-[#E9BC55]">↗</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}

          <Link
            to="/contact"
            onClick={closeMenus}
            className="mt-5 block rounded-xl bg-gradient-to-r from-[#F4CE68] to-[#EFAF19] px-5 py-4 text-center text-sm font-black text-[#17120A] shadow-lg"
          >
            Get a Proposal ↗
          </Link>
        </nav>
      )}
    </header>
  );
}

export default Header;
