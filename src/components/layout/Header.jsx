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
      "Our Clientele": "/clientele/our-clientele",
      "Industries We Serve": "/clientele/industries",
      "Client Testimonials": "/clientele/testimonials",
      "Success Stories": "/clientele/success-stories",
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

  return (
    links[menu]?.[sub] ||
    navigation.find((item) => item.name === menu)?.link ||
    "/"
  );
}

function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState("");
  const [activeDropdown, setActiveDropdown] = useState("");

  const headerRef = useRef(null);

  // CLOSE DROPDOWN ON OUTSIDE CLICK AND ESCAPE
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

  const toggleDropdown = (name) => {
    setActiveDropdown((previous) => (previous === name ? "" : name));
  };

  // CLOSE ALL MENUS
  const closeMenus = () => {
    setActiveDropdown("");
    setMobileOpen(false);
    setMobileExpanded("");
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-[100] border-b border-yellow-500/30 bg-[#080808] text-white"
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
          transition: transform 250ms ease, color 250ms ease;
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

        @media (prefers-reduced-motion: reduce) {
          .premium-nav-dropdown,
          .mobile-submenu-enter,
          .nav-arrow {
            animation: none;
            transition: none;
          }
        }
      `}</style>

      {/* MAIN HEADER */}
      <div className="relative mx-auto flex max-w-[1450px] items-center justify-between px-5 py-3 md:px-8">
        {/* LOGO */}
        <Link
          to="/"
          onClick={closeMenus}
          className="flex h-[76px] w-[190px] shrink-0 items-center md:h-[86px] md:w-[240px]"
        >
          <img
            src="/images/pr-digital-logo.webp"
            alt="PR Digital Marketing Agency and Academy"
            className="h-full w-full object-contain"
          />
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden items-center gap-5 lg:flex xl:gap-7">
          {navigation.map((item) => {
            const isOpen = activeDropdown === item.name;

            return (
              <div
                key={item.name}
                className="relative"
                onMouseEnter={() =>
                  item.submenu &&
                  window.matchMedia("(min-width: 1024px)").matches &&
                  setActiveDropdown(item.name)
                }
                onMouseLeave={() => item.submenu && setActiveDropdown("")}
              >
                {/* NAV ITEM */}
                <div className="flex items-center gap-1">
                  <Link
                    to={item.link}
                    onClick={closeMenus}
                    className={`relative py-5 text-[13px] font-bold transition duration-300 ${
                      isOpen
                        ? "text-yellow-400"
                        : "text-white hover:text-yellow-400"
                    }`}
                  >
                    {item.name}

                    <span
                      className={`absolute -bottom-1 left-0 h-[2px] rounded-full bg-yellow-400 transition-all duration-300 ${
                        isOpen ? "w-full" : "w-0"
                      }`}
                    />
                  </Link>

                  {/* DROPDOWN ARROW BUTTON */}
                  {item.submenu && (
                    <button
                      type="button"
                      onClick={() => toggleDropdown(item.name)}
                      aria-label={`Toggle ${item.name} menu`}
                      aria-expanded={isOpen}
                      aria-haspopup="true"
                      className={`flex h-8 w-7 items-center justify-center rounded-md text-yellow-400 transition duration-300 hover:bg-yellow-400/10 hover:text-yellow-300 ${
                        isOpen ? "bg-yellow-400/10" : ""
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
                        aria-hidden="true"
                      >
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </button>
                  )}
                </div>

                {/* AGENCY MEGA MENU */}
                {item.name === "Agency" && isOpen && (
                  <div className="premium-nav-dropdown absolute left-1/2 top-full z-[120] w-[min(1200px,calc(100vw-32px))] -translate-x-1/2 pt-2">
                    <div className="max-h-[80vh] overflow-y-auto rounded-xl border border-yellow-500/30 bg-[#101010] shadow-2xl shadow-black/60">
                      <AgencyMegaMenu onNavigate={closeMenus} />
                    </div>
                  </div>
                )}

                {/* OTHER DROPDOWNS */}
                {item.submenu && item.name !== "Agency" && isOpen && (
                  <div className="premium-nav-dropdown absolute left-0 top-full z-[120] w-72 overflow-hidden rounded-xl border border-yellow-500/30 border-t-2 border-t-yellow-400 bg-[#101010] p-3 shadow-2xl shadow-black/60">
                    <div className="mb-3 border-b border-white/10 px-3 pb-3 pt-2">
                      <p className="text-[10px] font-bold uppercase tracking-[2px] text-yellow-400">
                        Explore {item.name}
                      </p>

                      <p className="mt-1 text-[11px] text-gray-500">
                        Discover more about our {item.name.toLowerCase()}.
                      </p>
                    </div>

                    <div className="space-y-1">
                      {item.submenu.map((sub, index) => (
                        <Link
                          key={sub}
                          to={getSubmenuLink(item.name, sub)}
                          onClick={closeMenus}
                          className="group flex items-center gap-3 rounded-lg px-3 py-3 text-xs font-medium text-gray-300 transition duration-200 hover:translate-x-1 hover:bg-yellow-400/10 hover:text-yellow-400"
                        >
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-white/5 text-[10px] font-bold text-yellow-400 transition group-hover:bg-yellow-400 group-hover:text-black">
                            {String(index + 1).padStart(2, "0")}
                          </span>

                          <span className="flex-1">{sub}</span>

                          <span className="text-yellow-400 opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100">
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

          {/* PROPOSAL BUTTON */}
          <Link
            to="/contact"
            onClick={closeMenus}
            className="shrink-0 rounded-lg bg-gradient-to-r from-yellow-300 to-yellow-500 px-5 py-3.5 text-xs font-black text-black shadow-lg shadow-yellow-500/10 transition duration-300 hover:-translate-y-1 hover:shadow-yellow-400/30"
          >
            Get a Proposal ↗
          </Link>
        </nav>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => {
            setMobileOpen((previous) => !previous);
            setMobileExpanded("");
          }}
          className="rounded-lg border border-yellow-500/40 px-4 py-2 text-2xl text-yellow-400 transition hover:bg-yellow-400/10 lg:hidden"
          aria-label="Toggle navigation"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* MOBILE NAVIGATION */}
      {mobileOpen && (
        <nav className="max-h-[75vh] overflow-y-auto border-t border-yellow-500/20 bg-[#101010] p-5 shadow-2xl lg:hidden">
          {navigation.map((item) => {
            const isExpanded = mobileExpanded === item.name;

            return (
              <div key={item.name} className="border-b border-white/10">
                <div className="flex items-center justify-between">
                  <Link
                    to={item.link}
                    onClick={closeMenus}
                    className="block flex-1 py-4 text-sm font-semibold transition hover:text-yellow-400"
                  >
                    {item.name}
                  </Link>

                  {item.submenu && (
                    <button
                      type="button"
                      onClick={() =>
                        setMobileExpanded((previous) =>
                          previous === item.name ? "" : item.name,
                        )
                      }
                      className={`flex h-10 w-10 items-center justify-center rounded-lg text-yellow-400 transition hover:bg-yellow-400/10 ${
                        isExpanded ? "bg-yellow-400/10" : ""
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
                        aria-hidden="true"
                      >
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </button>
                  )}
                </div>

                {/* MOBILE SUBMENU */}
                {item.submenu && isExpanded && (
                  <div className="mobile-submenu-enter space-y-1 pb-4 pl-3">
                    {item.submenu.map((sub, index) => (
                      <Link
                        key={sub}
                        to={getSubmenuLink(item.name, sub)}
                        onClick={closeMenus}
                        className="group flex items-center gap-3 rounded-lg px-3 py-3 text-xs text-gray-400 transition hover:bg-yellow-400/10 hover:text-yellow-400"
                      >
                        <span className="text-[10px] font-bold text-yellow-400">
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <span className="flex-1">{sub}</span>

                        <span className="text-yellow-400 opacity-0 transition group-hover:opacity-100">
                          ↗
                        </span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}

          {/* MOBILE PROPOSAL BUTTON */}
          <Link
            to="/contact"
            onClick={closeMenus}
            className="mt-5 block rounded-lg bg-gradient-to-r from-yellow-300 to-yellow-500 px-5 py-4 text-center text-sm font-black text-black shadow-lg"
          >
            Get a Proposal ↗
          </Link>
        </nav>
      )}
    </header>
  );
}

export default Header;
