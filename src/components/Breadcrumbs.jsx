import { Link, useLocation } from "react-router-dom";

const routeNames = {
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

const formatLabel = (value) =>
  value.replace(/-/g, " ").replace(/\b\w/g, (char) => char.toUpperCase());

export default function Breadcrumbs() {
  const { pathname } = useLocation();

  if (pathname === "/") return null;

  const segments = pathname.split("/").filter(Boolean);

  const items = segments.map((segment, index) => {
    const path = "/" + segments.slice(0, index + 1).join("/");

    let label = routeNames[segment] || formatLabel(segment);

    if (segments[0] === "blog" && index === 0) {
      label = "Blogs";
    }

    return {
      label,
      path,
      isLast: index === segments.length - 1,
    };
  });

  const currentTitle = items[items.length - 1]?.label || "Page";

  return (
    <section className="relative isolate overflow-hidden border-b border-[#d6ad43]/25 bg-[#0c0c0b]">
      {/* Background glow */}
      <div className="pointer-events-none absolute -left-24 top-0 h-64 w-64 rounded-full bg-[#d6ad43]/10 blur-[100px]" />

      <div className="pointer-events-none absolute -right-24 bottom-0 h-64 w-64 rounded-full bg-[#d6ad43]/10 blur-[100px]" />

      <div className="relative mx-auto flex min-h-[190px] max-w-7xl flex-col items-center justify-center px-5 py-10 text-center sm:min-h-[220px] sm:py-14">
        {/* Small label */}
        <p className="mb-4 text-[9px] font-extrabold uppercase tracking-[0.35em] text-[#d6ad43] sm:text-[11px]">
          PR DIGITAL MARKETING AGENCY & ACADEMY
        </p>

        {/* Page title */}
        <h1 className="max-w-4xl break-words text-3xl font-black leading-tight text-white sm:text-4xl md:text-5xl">
          {currentTitle}
          <span className="text-[#e9c66c]">.</span>
        </h1>

        {/* Gold accent */}
        <div className="mt-5 h-[3px] w-14 rounded-full bg-gradient-to-r from-[#a77b25] via-[#ffe08a] to-[#a77b25]" />

        {/* Breadcrumb navigation */}
        <nav aria-label="Breadcrumb" className="mt-5 max-w-full">
          <ol className="flex flex-wrap items-center justify-center gap-x-2 gap-y-2 text-[11px] font-medium sm:text-xs">
            <li>
              <Link
                to="/"
                aria-label="Home"
                className="inline-flex items-center gap-2 text-gray-400 transition hover:text-[#e9c66c]"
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
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="shrink-0 text-[#d6ad43]"
                >
                  <path d="m9 18 6-6-6-6" />
                </svg>

                {item.isLast ? (
                  <span
                    aria-current="page"
                    className="max-w-[200px] truncate font-bold text-[#e9c66c] sm:max-w-[350px]"
                  >
                    {item.label}
                  </span>
                ) : (
                  <Link
                    to={item.path}
                    className="text-gray-400 transition hover:text-[#e9c66c]"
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
