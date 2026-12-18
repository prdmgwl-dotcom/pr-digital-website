import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import AgencyMegaMenu from "./AgencyMegaMenu";
import AcademyMegaMenu from "./AcademyMegaMenu";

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

// Searchable pages and services. Add new pages here whenever the website grows.
const searchablePages = [
  {
    title: "Home",
    category: "Main Page",
    path: "/",
    keywords: "homepage pr digital marketing agency",
  },
  {
    title: "About Us",
    category: "Company",
    path: "/about",
    keywords: "about company team story",
  },
  {
    title: "Agency",
    category: "Agency",
    path: "/agency",
    keywords: "digital agency marketing solutions",
  },
  {
    title: "Academy",
    category: "Training",
    path: "/academy",
    keywords: "courses training internship freelancing",
  },
  {
    title: "Clientele",
    category: "Our Work",
    path: "/clientele",
    keywords: "clients brands industries testimonials success stories",
  },
  {
    title: "Our Clientele",
    category: "Our Work",
    path: "/clientele/our-clientele",
    keywords: "clients brands logos",
  },
  {
    title: "Industries We Serve",
    category: "Our Work",
    path: "/clientele/industries",
    keywords: "industries sectors business",
  },
  {
    title: "Client Testimonials",
    category: "Our Work",
    path: "/clientele/testimonials",
    keywords: "reviews feedback",
  },
  {
    title: "Success Stories",
    category: "Our Work",
    path: "/clientele/success-stories",
    keywords: "case studies results growth",
  },
  {
    title: "Projects",
    category: "Portfolio",
    path: "/projects",
    keywords: "portfolio work websites ecommerce marketing",
  },
  {
    title: "Website Portfolio",
    category: "Portfolio",
    path: "/projects/website-portfolio",
    keywords: "web design development",
  },
  {
    title: "eCommerce Projects",
    category: "Portfolio",
    path: "/projects/ecommerce",
    keywords: "online store shopify",
  },
  {
    title: "Marketing Case Studies",
    category: "Portfolio",
    path: "/projects/marketing-case-studies",
    keywords: "campaign ads results",
  },
  {
    title: "Blogs",
    category: "Resources",
    path: "/blog",
    keywords: "articles guides news seo marketing technology",
  },
  {
    title: "SEO & Local SEO",
    category: "Blog Category",
    path: "/blog/category/seo-local-seo",
    keywords: "google ranking local search",
  },
  {
    title: "Website Development",
    category: "Blog Category",
    path: "/blog/category/website-development",
    keywords: "website web development",
  },
  {
    title: "Digital Marketing",
    category: "Blog Category",
    path: "/blog/category/digital-marketing",
    keywords: "online marketing promotion",
  },
  {
    title: "AI & Automation",
    category: "Blog Category",
    path: "/blog/category/ai-automation",
    keywords: "artificial intelligence automation",
  },
  {
    title: "Contact Us",
    category: "Get in Touch",
    path: "/contact",
    keywords: "contact phone email enquiry proposal",
  },
  {
    title: "SEO Services",
    category: "Digital Marketing",
    path: "/seo-services",
    keywords: "search engine optimization ranking",
  },
  {
    title: "Local SEO & Google Business",
    category: "Digital Marketing",
    path: "/agency/local-seo",
    keywords: "google business profile maps local listing",
  },
  {
    title: "Social Media Marketing",
    category: "Digital Marketing",
    path: "/agency/social-media-marketing",
    keywords: "facebook instagram social media",
  },
  {
    title: "Google Ads / PPC",
    category: "Digital Marketing",
    path: "/agency/google-ads",
    keywords: "google ads ppc paid advertising",
  },
  {
    title: "Meta Ads & Lead Generation",
    category: "Digital Marketing",
    path: "/agency/meta-ads",
    keywords: "facebook ads instagram ads leads",
  },
  {
    title: "Content Marketing",
    category: "Digital Marketing",
    path: "/agency/content-marketing",
    keywords: "content copywriting strategy",
  },
  {
    title: "AI Marketing & Automation",
    category: "Digital Marketing",
    path: "/agency/ai-marketing",
    keywords: "artificial intelligence automation",
  },
  {
    title: "Website Design",
    category: "Website & Technology",
    path: "/agency/website-design",
    keywords: "web design responsive ui ux",
  },
  {
    title: "WordPress Development",
    category: "Website & Technology",
    path: "/agency/wordpress-development",
    keywords: "wordpress cms website",
  },
  {
    title: "Shopify Development",
    category: "Website & Technology",
    path: "/agency/shopify-development",
    keywords: "shopify ecommerce online store",
  },
  {
    title: "Custom Website Development",
    category: "Website & Technology",
    path: "/agency/custom-website-development",
    keywords: "custom website coding",
  },
  {
    title: "Mobile App Development",
    category: "Website & Technology",
    path: "/agency/mobile-app-development",
    keywords: "android ios app",
  },
  {
    title: "Website Maintenance",
    category: "Website & Technology",
    path: "/agency/website-maintenance",
    keywords: "website support updates",
  },
  {
    title: "Branding & Graphic Design",
    category: "Creative & Growth",
    path: "/agency/branding-graphic-design",
    keywords: "logo branding graphics design",
  },
  {
    title: "Reels & Video Editing",
    category: "Creative & Growth",
    path: "/agency/video-editing",
    keywords: "video reels editing",
  },
  {
    title: "Marketing Packages",
    category: "Creative & Growth",
    path: "/agency/marketing-packages",
    keywords: "plans packages pricing",
  },
  {
    title: "School Management",
    category: "Software Solutions",
    path: "/agency/school-management",
    keywords: "school software management",
  },
  {
    title: "Gym Management",
    category: "Software Solutions",
    path: "/agency/gym-management",
    keywords: "gym fitness software",
  },
  {
    title: "Hospital Management",
    category: "Software Solutions",
    path: "/agency/hospital-management",
    keywords: "hospital healthcare software",
  },
  {
    title: "Clinic Management",
    category: "Software Solutions",
    path: "/agency/clinic-management",
    keywords: "clinic doctor software",
  },
  {
    title: "College Management",
    category: "Software Solutions",
    path: "/agency/college-management",
    keywords: "college education software",
  },
  {
    title: "ERP & CRM",
    category: "Software Solutions",
    path: "/agency/erp-crm",
    keywords: "enterprise resource planning customer relationship",
  },
  {
    title: "Customer Portals",
    category: "Software Solutions",
    path: "/agency/customer-portals",
    keywords: "customer login portal",
  },
  {
    title: "Employee Management",
    category: "Software Solutions",
    path: "/agency/employee-management",
    keywords: "hr employee staff",
  },
  {
    title: "Inventory Management",
    category: "Software Solutions",
    path: "/agency/inventory-management",
    keywords: "stock inventory",
  },
  {
    title: "Booking Systems",
    category: "Software Solutions",
    path: "/agency/booking-systems",
    keywords: "appointment reservation",
  },
  {
    title: "Real Estate Portals",
    category: "Software Solutions",
    path: "/agency/real-estate-portals",
    keywords: "property real estate listings",
  },
  {
    title: "Custom Software",
    category: "Software Solutions",
    path: "/agency/custom-software",
    keywords: "business software application",
  },
];

function filterSearchResults(query) {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return [];
  return searchablePages
    .map((page) => {
      const title = page.title.toLowerCase();
      const category = page.category.toLowerCase();
      const keywords = page.keywords.toLowerCase();
      const haystack = `${title} ${category} ${keywords}`;
      let score =
        title === normalized
          ? 100
          : title.startsWith(normalized)
            ? 60
            : title.includes(normalized)
              ? 40
              : haystack.includes(normalized)
                ? 20
                : 0;
      return { ...page, score };
    })
    .filter((page) => page.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 7);
}

const breadcrumbLabels = {
  about: "About Us",
  agency: "Agency",
  academy: "Academy",
  clientele: "Clientele",
  projects: "Projects",
  contact: "Contact Us",
  blog: "Blogs",
  blogs: "Blogs",
  "seo-services": "SEO Services",
  "local-seo": "Local SEO",
  "social-media-marketing": "Social Media Marketing",
  "google-ads": "Google Ads",
  "meta-ads": "Meta Ads",
  "content-marketing": "Content Marketing",
  "ai-marketing": "AI Marketing",
  "website-design": "Website Design",
  "wordpress-development": "WordPress Development",
  "shopify-development": "Shopify Development",
  "custom-website-development": "Custom Website Development",
  "mobile-app-development": "Mobile App Development",
  "website-maintenance": "Website Maintenance",
  "branding-graphic-design": "Branding & Graphic Design",
  "video-editing": "Video Editing",
  "marketing-packages": "Marketing Packages",
  "school-management": "School Management",
  "gym-management": "Gym Management",
  "hospital-management": "Hospital Management",
  "clinic-management": "Clinic Management",
  "college-management": "College Management",
  "erp-crm": "ERP & CRM",
  "customer-portals": "Customer Portals",
  "employee-management": "Employee Management",
  "inventory-management": "Inventory Management",
  "booking-systems": "Booking Systems",
  "real-estate-portals": "Real Estate Portals",
  "custom-software": "Custom Software",
  "website-portfolio": "Website Portfolio",
  ecommerce: "eCommerce Projects",
  "marketing-case-studies": "Marketing Case Studies",
  "our-clientele": "Our Clientele",
  industries: "Industries We Serve",
  testimonials: "Client Testimonials",
  "success-stories": "Success Stories",
};

function getBreadcrumbLabel(segment) {
  return (
    breadcrumbLabels[segment] ||
    segment
      .replace(/-/g, " ")
      .replace(/\b\w/g, (character) => character.toUpperCase())
  );
}

function Breadcrumbs({ pathname }) {
  if (!pathname || pathname === "/") return null;

  const segments = pathname.split("/").filter(Boolean);

  const items = segments.map((segment, index) => {
    let label = getBreadcrumbLabel(segment);

    // Blog article and category routes start under the Blogs section.
    if (segments[0] === "blog" && index === 0) label = "Blogs";

    return {
      label,
      path: "/" + segments.slice(0, index + 1).join("/"),
      isLast: index === segments.length - 1,
    };
  });

  // Avoid repeating "Blog" as a separate level for article/category URLs.
  if (segments[0] === "blog" && segments.length > 1) {
    items.shift();
    items.unshift({
      label: "Blogs",
      path: "/blog",
      isLast: false,
    });
  }

  const currentTitle = items[items.length - 1]?.label || "Page";

  return (
    <section
      aria-label="Breadcrumb navigation"
      className="relative isolate overflow-hidden border-b border-[#D6AE55]/35 bg-gradient-to-r from-[#17150F] via-[#211B0D] to-[#17150F] text-white shadow-[inset_0_1px_0_rgba(255,224,138,0.05),0_12px_35px_rgba(0,0,0,0.18)]"
    >
      <div className="pointer-events-none absolute -left-20 top-0 h-44 w-64 rounded-full bg-[#D6AE55]/16 blur-[90px]" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-44 w-64 rounded-full bg-[#F0C96A]/12 blur-[90px]" />

      <div className="relative mx-auto flex min-h-[150px] max-w-[1450px] flex-col items-center justify-center px-4 py-8 text-center sm:min-h-[170px] sm:px-6 sm:py-10 lg:px-8">
        <p className="mb-3 text-[9px] font-extrabold uppercase tracking-[0.28em] text-[#E4BE69] sm:text-[10px] sm:tracking-[0.35em]">
          PR DIGITAL MARKETING AGENCY & ACADEMY
        </p>

        <h1 className="max-w-full break-words text-2xl font-black leading-tight text-white sm:text-3xl md:text-4xl">
          {currentTitle}
          <span className="text-[#E9BC55]">.</span>
        </h1>

        <span className="mt-4 h-[2px] w-12 rounded-full bg-gradient-to-r from-[#A77B25] via-[#FFE08A] to-[#A77B25]" />

        <nav aria-label="Breadcrumb" className="mt-4 max-w-full">
          <ol className="flex flex-wrap items-center justify-center gap-x-2 gap-y-2 text-[10px] font-medium sm:text-xs">
            <li>
              <Link
                to="/"
                aria-label="Home"
                className="inline-flex items-center gap-1.5 text-gray-400 transition hover:text-[#E9BC55]"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m3 10 9-7 9 7" />
                  <path d="M5 9v11h14V9" />
                  <path d="M9 20v-7h6v7" />
                </svg>
                Home
              </Link>
            </li>

            {items.map((item) => (
              <li key={item.path} className="flex min-w-0 items-center gap-2">
                <svg
                  width="11"
                  height="11"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="shrink-0 text-[#D6AE55]"
                  aria-hidden="true"
                >
                  <path d="m9 18 6-6-6-6" />
                </svg>

                {item.isLast ? (
                  <span
                    aria-current="page"
                    className="max-w-[190px] truncate font-bold text-[#E9BC55] sm:max-w-[320px]"
                  >
                    {item.label}
                  </span>
                ) : (
                  <Link
                    to={item.path}
                    className="text-gray-400 transition hover:text-[#E9BC55]"
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </section>
  );
}

function Header() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState("");
  const [activeDropdown, setActiveDropdown] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchInputRef = useRef(null);
  const headerRef = useRef(null);
  const searchResults = filterSearchResults(searchQuery);

  const closeMenus = () => {
    setMobileOpen(false);
    setMobileExpanded("");
    setActiveDropdown("");
    setSearchOpen(false);
    setSearchQuery("");
  };

  const toggleMobileSubmenu = (name) => {
    setMobileExpanded((previous) => (previous === name ? "" : name));
  };

  const toggleDesktopDropdown = (name) => {
    setActiveDropdown((previous) => (previous === name ? "" : name));
  };

  const submitSearch = (event) => {
    event.preventDefault();
    if (searchResults.length > 0) {
      navigate(searchResults[0].path);
      closeMenus();
    }
  };

  const openSearch = () => {
    setSearchOpen((previous) => !previous);
    setActiveDropdown("");
    setTimeout(() => searchInputRef.current?.focus(), 50);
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
    setSearchOpen(false);
    setSearchQuery("");
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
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

        {/* PREMIUM EMAIL TOP STRIP: centered on desktop, compact on mobile */}
        <div className="hidden relative flex min-h-9 items-center justify-center border-b border-white/[0.06] bg-[#050505] px-3 py-2 sm:min-h-10">
          <a
            href="mailto:info@prdigitalmarketing.com"
            className="inline-flex max-w-full items-center justify-center gap-2 rounded-full px-3 py-1 text-[10px] font-medium tracking-wide text-gray-300 transition hover:text-[#F2C45E] sm:text-xs"
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="shrink-0 text-[#E9BC55]"
            >
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m4 7 8 6 8-6" />
            </svg>
            <span className="truncate">info@prdigitalmarketing.com</span>
          </a>
        </div>

        {/* HEADER BAR */}
        <div className="relative mx-auto flex max-w-[1450px] items-center justify-between gap-3 px-1 py-3 sm:px-4 lg:px-6">
          <Link
            to="/"
            onClick={closeMenus}
            className="flex h-[62px] w-[158px] shrink-0 items-center sm:h-[74px] sm:w-[190px] lg:h-[90px] lg:w-[230px] lg:-ml-[100px] max-lg:-ml-3"
          >
            <img
              src="/images/pr-digital-logo.webp"
              alt="PR Digital Marketing Agency and Academy"
              className="h-full w-full scale-[1.04] object-contain"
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
                      onClick={(event) => {
                        if (item.name === "Academy") {
                          event.preventDefault();
                          toggleDesktopDropdown(item.name);
                        } else {
                          closeMenus();
                        }
                      }}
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

                  {/* DESKTOP ACADEMY DROPDOWN: SCREENSHOT-STYLE PANEL */}
                  {item.name === "Academy" && isOpen && (
                    <div className="premium-nav-dropdown absolute left-1/2 top-full z-[120] w-[min(320px,calc(100vw-24px))] -translate-x-1/2 pt-0">
                      <AcademyMegaMenu onNavigate={closeMenus} />
                    </div>
                  )}

                  {/* OTHER DESKTOP DROPDOWNS */}
                  {item.submenu &&
                    item.name !== "Agency" &&
                    item.name !== "Academy" &&
                    isOpen && (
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

            <button
              type="button"
              onClick={openSearch}
              aria-label="Open website search"
              aria-expanded={searchOpen}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D6AE55]/40 text-[#E9BC55] transition hover:bg-[#D6AE55]/10"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-4-4" />
              </svg>
            </button>

            <Link
              to="/contact"
              onClick={closeMenus}
              className="shrink-0 rounded-lg bg-gradient-to-r from-[#F4CE68] to-[#EFAF19] px-5 py-3.5 text-xs font-black text-[#17120A] shadow-lg transition hover:-translate-y-1"
            >
              Get a Proposal ↗
            </Link>
          </nav>

          {/* MOBILE ACTIONS: KEEP SEARCH CLOSE TO THE MENU BUTTON */}
          <div className="ml-auto flex shrink-0 items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={openSearch}
              aria-label="Open website search"
              aria-expanded={searchOpen}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D6AE55]/40 text-[#E9BC55] transition hover:bg-[#D6AE55]/10"
            >
              <svg
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-4-4" />
              </svg>
            </button>

            <button
              type="button"
              onClick={() => {
                setMobileOpen((previous) => !previous);
                setMobileExpanded("");
              }}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D6AE55]/40 text-2xl text-[#E9BC55] transition hover:bg-[#D6AE55]/10"
              aria-label="Toggle navigation"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>

        {/* GLOBAL SEARCH PANEL */}
        {searchOpen && (
          <div className="absolute left-4 right-4 top-full z-[150] mx-auto max-w-[620px] lg:left-auto lg:right-8 lg:mx-0 lg:w-[min(520px,calc(100vw-40px))]">
            <div className="rounded-2xl border border-[#D6AE55]/35 bg-[#111111] p-3 shadow-[0_24px_70px_rgba(0,0,0,0.7)] sm:p-4">
              <form
                onSubmit={submitSearch}
                className="flex items-center gap-3 rounded-xl border border-[#D6AE55]/30 bg-[#080808] px-4"
              >
                <svg
                  className="shrink-0 text-[#E9BC55]"
                  width="19"
                  height="19"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-4-4" />
                </svg>
                <input
                  ref={searchInputRef}
                  type="search"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Search services, pages, solutions..."
                  aria-label="Search website"
                  className="h-12 min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-gray-500"
                />
                <button
                  type="button"
                  onClick={closeMenus}
                  aria-label="Close search"
                  className="rounded-md px-2 py-1 text-lg text-gray-400 transition hover:bg-white/10 hover:text-white"
                >
                  ×
                </button>
              </form>

              <div className="mt-3">
                {!searchQuery.trim() ? (
                  <p className="px-2 py-3 text-xs text-gray-400">
                    Try searching: SEO, Website Design, Hospital Management,
                    Google Ads...
                  </p>
                ) : searchResults.length > 0 ? (
                  <div className="max-h-[min(55vh,360px)] overflow-y-auto">
                    {searchResults.map((result) => (
                      <Link
                        key={result.path + result.title}
                        to={result.path}
                        onClick={closeMenus}
                        className="group flex items-center justify-between gap-3 rounded-xl px-3 py-3 text-left no-underline transition hover:bg-[#D6AE55]/10"
                      >
                        <span className="min-w-0">
                          <span className="block truncate text-sm font-semibold text-gray-100 group-hover:text-[#F2C45E]">
                            {result.title}
                          </span>
                          <span className="mt-1 block text-[11px] text-gray-500">
                            {result.category}
                          </span>
                        </span>
                        <span className="shrink-0 text-sm text-[#E9BC55]">
                          ↗
                        </span>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <p className="px-2 py-4 text-sm text-gray-400">
                    No matching pages found. Try another keyword.
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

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
                      onClick={(event) => {
                        if (item.name === "Academy") {
                          event.preventDefault();
                          toggleMobileSubmenu(item.name);
                        } else {
                          closeMenus();
                        }
                      }}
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

                  {/* MOBILE ACADEMY DROPDOWN: TAP TO EXPAND */}
                  {item.name === "Academy" && isExpanded && (
                    <div className="premium-nav-dropdown mb-4 w-full">
                      <AcademyMegaMenu onNavigate={closeMenus} mobile />
                    </div>
                  )}

                  {/* OTHER MOBILE SUBMENUS */}
                  {item.submenu &&
                    item.name !== "Agency" &&
                    item.name !== "Academy" &&
                    isExpanded && (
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
      <Breadcrumbs pathname={pathname} />
    </>
  );
}

export default Header;
