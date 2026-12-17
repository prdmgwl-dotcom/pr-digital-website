import { Link } from "react-router-dom";
import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  MapPin,
  Phone,
  Mail,
  Globe,
} from "lucide-react";

// ==========================================
// SOCIAL MEDIA LINKS
// ==========================================

const socialLinks = [
  {
    name: "Google",
    url: "https://www.google.com/search?sca_esv=4ba3af865432350d&rlz=1C5CHFA_enIN1107IN1108&sxsrf=ANbL-n74-xqcsDPo7s0WjFNfLf69i87-jg:1768628870714&kgmid=/g/11x5hmfv9f&q=Sparsh+Kharya+%7C+Web+Developer+%26+Website+Designer+in+Gwalior&shem=bdsle,ptotple,shrtsdl&shndl=30&source=sh/x/loc/uni/m1/1&kgs=13dfbfc2a009f88d&utm_source=bdsle,ptotple,shrtsdl,sh/x/loc/uni/m1/1",
    type: "google",
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/sparshkharya",
    type: "linkedin",
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/sparshkharya/",
    type: "instagram",
  },
  {
    name: "Facebook",
    url: "https://www.facebook.com/gahoi.sparsh/",
    type: "facebook",
  },
];

// ==========================================
// AGENCY CATEGORIES
// ==========================================

const agencyCategories = [
  {
    id: "digital",
    name: "Digital Marketing",
    items: [
      { name: "SEO Services", link: "/agency/seo-services" },
      { name: "Local SEO & Google Business", link: "/agency/local-seo" },
      {
        name: "Social Media Marketing",
        link: "/agency/social-media-marketing",
      },
      { name: "Google Ads / PPC", link: "/agency/google-ads" },
      { name: "Meta Ads & Lead Generation", link: "/agency/meta-ads" },
      { name: "Content Marketing", link: "/agency/content-marketing" },
      {
        name: "AI Marketing & Automation",
        link: "/agency/ai-marketing",
      },
    ],
  },
  {
    id: "technology",
    name: "Website & Technology",
    items: [
      { name: "Website Design", link: "/agency/website-design" },
      {
        name: "WordPress Development",
        link: "/agency/wordpress-development",
      },
      {
        name: "Shopify & eCommerce",
        link: "/agency/shopify-development",
      },
      {
        name: "Custom Website Development",
        link: "/agency/custom-website-development",
      },
      {
        name: "Mobile App Development",
        link: "/agency/mobile-app-development",
      },
      {
        name: "Website Maintenance",
        link: "/agency/website-maintenance",
      },
    ],
  },
  {
    id: "creative",
    name: "Creative & Growth",
    items: [
      {
        name: "Branding & Graphic Design",
        link: "/agency/branding-graphic-design",
      },
      {
        name: "Reels & Video Editing",
        link: "/agency/video-editing",
      },
      {
        name: "Marketing Packages",
        link: "/agency/marketing-packages",
      },
      { name: "Industries We Serve", link: "/clientele/industries" },
      { name: "Our Projects", link: "/projects" },
    ],
  },
];

// ==========================================
// OUR SOFTWARE
// ==========================================

const services = [
  { name: "School Management", link: "/agency/school-management" },
  { name: "Gym Management", link: "/agency/gym-management" },
  { name: "Hospital Management", link: "/agency/hospital-management" },
  { name: "Clinic Management", link: "/agency/clinic-management" },
  { name: "College Management", link: "/agency/college-management" },
  { name: "ERP & CRM", link: "/agency/erp-crm" },
  { name: "Customer Portals", link: "/agency/customer-portals" },
  { name: "Employee Management", link: "/agency/employee-management" },
  { name: "Inventory Management", link: "/agency/inventory-management" },
  { name: "Booking Systems", link: "/agency/booking-systems" },
  { name: "Real Estate Portals", link: "/agency/real-estate-portals" },
  { name: "Custom Software", link: "/agency/custom-software" },
];

// ==========================================
// QUICK LINKS
// ==========================================

const quickLinks = [
  { name: "Home", link: "/" },
  { name: "About Us", link: "/about" },
  { name: "Our Academy", link: "/academy" },
  { name: "Our Clientele", link: "/clientele" },
  { name: "Our Projects", link: "/projects" },
  { name: "Our Blogs", link: "/blogs" },
  { name: "Contact Us", link: "/contact" },
];

const academyCourses = [
  "Digital Marketing",
  "SEO Training",
  "Website Development",
  "Google & Meta Ads",
  "Internship Programs",
  "Freelancing Training",
];

// ==========================================
// FOOTER COMPONENT
// ==========================================

function Footer() {
  // Digital Marketing default open
  const [openAgency, setOpenAgency] = useState("digital");

  // Only one accordion open at a time
  const toggleAgency = (id) => {
    setOpenAgency((current) => (current === id ? null : id));
  };

  const socialIcon = (type) => {
    switch (type) {
      case "google":
        return (
          <svg viewBox="0 0 48 48" className="h-5 w-5" aria-hidden="true">
            <path
              fill="#4285F4"
              d="M43.6 24.5c0-1.5-.1-3-.4-4.5H24v8.5h11a9.4 9.4 0 0 1-4.1 6.2v5.2h6.7c3.9-3.6 6-8.9 6-15.4z"
            />
            <path
              fill="#34A853"
              d="M24 44c5.6 0 10.3-1.9 13.7-5.1L31 33.7c-1.9 1.3-4.3 2.1-7 2.1-5.4 0-10-3.7-11.6-8.6H5.5v5.4A20 20 0 0 0 24 44z"
            />
            <path
              fill="#FBBC05"
              d="M12.4 27.2a12 12 0 0 1 0-6.4v-5.4H5.5a20 20 0 0 0 0 17.2l6.9-5.4z"
            />
            <path
              fill="#EA4335"
              d="M24 12c3 0 5.7 1 7.8 3.1l5.8-5.8C34.1 5.9 29.5 4 24 4A20 20 0 0 0 5.5 15.4l6.9 5.4C14 15.7 18.6 12 24 12z"
            />
          </svg>
        );

      case "linkedin":
        return (
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
            <path
              fill="#0A66C2"
              d="M20.45 2H3.55C2.69 2 2 2.68 2 3.53v16.94C2 21.32 2.69 22 3.55 22h16.9c.86 0 1.55-.68 1.55-1.53V3.53C22 2.68 21.31 2 20.45 2zM8 19H5V9h3v10zM6.5 7.7a1.75 1.75 0 1 1 0-3.5 1.75 1.75 0 0 1 0 3.5zM19 19h-3v-4.87c0-1.16-.02-2.65-1.62-2.65-1.62 0-1.87 1.27-1.87 2.57V19h-3V9h2.88v1.37h.04a3.16 3.16 0 0 1 2.84-1.56c3.04 0 3.73 2 3.73 4.6V19z"
            />
          </svg>
        );

      case "instagram":
        return (
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
            <defs>
              <linearGradient
                id="instagramGradient"
                x1="0"
                y1="1"
                x2="1"
                y2="0"
              >
                <stop offset="0%" stopColor="#FEDA75" />
                <stop offset="30%" stopColor="#FA7E1E" />
                <stop offset="60%" stopColor="#D62976" />
                <stop offset="100%" stopColor="#4F5BD5" />
              </linearGradient>
            </defs>
            <path
              fill="url(#instagramGradient)"
              d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zm5 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm5.5-3a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5z"
            />
          </svg>
        );

      case "facebook":
        return (
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
            <path
              fill="#1877F2"
              d="M24 12a12 12 0 1 0-13.88 11.86v-8.4H7.08V12h3.04V9.35c0-3 1.79-4.66 4.52-4.66 1.31 0 2.68.23 2.68.23v2.95h-1.51c-1.49 0-1.95.92-1.95 1.87V12h3.32l-.53 3.46h-2.79v8.4A12 12 0 0 0 24 12z"
            />
          </svg>
        );

      default:
        return <Globe size={19} />;
    }
  };
  return (
    <footer className="relative isolate overflow-hidden border-t border-[#D6AE61]/25 bg-[#080808] text-white">
      {/* BACKGROUND DECORATION */}

      <div className="pointer-events-none absolute -left-40 top-20 -z-10 h-80 w-80 rounded-full bg-[#C69A45]/10 blur-[110px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-96 w-96 rounded-full bg-[#C69A45]/10 blur-[120px]" />

      <div className="relative mx-auto max-w-[1450px] px-5 pt-14 sm:px-8 lg:px-10 lg:pt-20">
        {/* ================================== */}
        {/* TOP BRAND SECTION */}
        {/* ================================== */}

        <div className="mb-12 flex flex-col justify-between gap-7 border-b border-white/10 pb-10 md:flex-row md:items-center">
          <div className="w-full md:max-w-lg">
            <Link to="/" className="inline-block w-full max-w-[220px]">
              <img
                src="/images/pr-digital-logo.webp"
                alt="PR Digital Marketing Agency & Academy"
                className="h-auto w-full object-contain"
              />
            </Link>

            <p className="mt-5 max-w-lg text-sm leading-7 text-[#A5A5A5]">
              Helping businesses grow through digital marketing, professional
              website development, creative solutions and smart business
              technology.
            </p>
          </div>

          <div className="md:text-right">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#E7C36E]">
              Digital Growth. Real Results.
            </p>

            <h3 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
              Let's Build Something
              <span className="text-[#E7C36E]"> Great.</span>
            </h3>

            <Link
              to="/contact"
              className="mt-5 inline-flex items-center gap-3 rounded-lg bg-gradient-to-r from-[#D6AE61] to-[#B88732] px-6 py-3.5 text-sm font-bold text-[#211B10] no-underline shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-[0_8px_25px_rgba(214,174,97,0.25)]"
            >
              Get a Proposal
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>

        {/* ================================== */}
        {/* MAIN FOOTER GRID */}
        {/* ================================== */}

        <div className="grid grid-cols-1 gap-12 pb-14 sm:grid-cols-2 lg:grid-cols-[1.15fr_1fr_1fr_0.8fr] lg:gap-10">
          {/* 01 - COMPANY & OFFICES */}

          <div className="min-w-0">
            <h3 className="mb-7 text-sm font-black tracking-[0.16em] text-[#E7C36E]">
              COMPANY & OFFICES
            </h3>

            <div className="space-y-5">
              {/* HIGHLIGHTED GWALIOR HEAD OFFICE */}

              <div className="group relative overflow-hidden rounded-xl border border-[#D6AE61]/35 bg-gradient-to-br from-[#1C180F] via-[#111111] to-[#090909] p-4 shadow-[0_0_25px_rgba(214,174,97,0.06)] transition-all duration-300 hover:border-[#D6AE61]/70 hover:shadow-[0_0_30px_rgba(214,174,97,0.12)]">
                <div className="pointer-events-none absolute right-0 top-0 h-20 w-20 rounded-full bg-[#D6AE61]/10 blur-2xl" />

                <div className="relative flex gap-3">
                  <MapPin className="mt-1 shrink-0 text-[#E7C36E]" size={21} />

                  <div className="min-w-0">
                    <div className="mb-2 flex flex-wrap items-center gap-2">
                      <h4 className="text-sm font-extrabold text-white">
                        Gwalior (Head Office)
                      </h4>

                      <span className="rounded-full border border-[#D6AE61]/30 bg-[#D6AE61]/10 px-2 py-1 text-[9px] font-black uppercase tracking-wider text-[#E7C36E]">
                        Head Office
                      </span>
                    </div>

                    <p className="text-[13px] leading-6 text-[#D1D1D1]">
                      PRDM Agency B-54, Govindpuri, Near Gajanan Apartment,
                      Gwalior, M.P. 474011
                    </p>
                  </div>
                </div>
              </div>

              {/* MAURANIPUR OFFICE */}

              <div className="flex gap-3 rounded-lg p-1">
                <MapPin className="mt-1 shrink-0 text-[#E7C36E]" size={19} />

                <div className="min-w-0">
                  <h4 className="text-sm font-bold text-white">
                    Mauranipur Office
                  </h4>

                  <p className="mt-2 text-sm leading-7 text-[#A5A5A5]">
                    Alyai, Near Diwan Ju Temple, Mauranipur, Jhansi, U.P. 284204
                  </p>
                </div>
              </div>

              {/* NOIDA OFFICE */}

              <div className="flex gap-3 rounded-lg p-1">
                <MapPin className="mt-1 shrink-0 text-[#E7C36E]" size={19} />

                <div className="min-w-0">
                  <h4 className="text-sm font-bold text-white">Noida Office</h4>

                  <p className="mt-2 text-sm leading-7 text-[#A5A5A5]">
                    A1, Sector 63, Electronic City, Noida, U.P. 201301
                  </p>
                </div>
              </div>
            </div>

            {/* CONTACT NUMBERS */}

            <div className="mt-8 border-t border-white/10 pt-6">
              <h4 className="mb-5 text-xs font-black tracking-[0.16em] text-[#E7C36E]">
                CONTACT NUMBERS
              </h4>

              <div className="space-y-4">
                <a
                  href="tel:+917905336924"
                  className="flex items-center gap-3 text-sm text-[#D1D1D1] no-underline transition hover:text-[#E7C36E]"
                >
                  <Phone size={17} className="shrink-0 text-[#E7C36E]" />

                  <span>
                    <span className="block text-xs text-[#777777]">
                      Director
                    </span>
                    +91 79053 36924
                  </span>
                </a>

                <a
                  href="tel:+917415567377"
                  className="flex items-center gap-3 text-sm text-[#D1D1D1] no-underline transition hover:text-[#E7C36E]"
                >
                  <Phone size={17} className="shrink-0 text-[#E7C36E]" />

                  <span>
                    <span className="block text-xs text-[#777777]">
                      Technical
                    </span>
                    +91 74155 67377
                  </span>
                </a>

                <a
                  href="tel:+919826260238"
                  className="flex items-center gap-3 text-sm text-[#D1D1D1] no-underline transition hover:text-[#E7C36E]"
                >
                  <Phone size={17} className="shrink-0 text-[#E7C36E]" />

                  <span>
                    <span className="block text-xs text-[#777777]">Sales</span>
                    +91 98262 60238
                  </span>
                </a>
              </div>

              <a
                href="mailto:info@prdigitalmarketing.com"
                className="mt-5 flex items-start gap-3 break-all text-sm text-[#D1D1D1] no-underline transition hover:text-[#E7C36E]"
              >
                <Mail size={17} className="mt-0.5 shrink-0 text-[#E7C36E]" />
                info@prdigitalmarketing.com
              </a>
            </div>

            {/* SOCIAL MEDIA */}

            <div className="mt-8 border-t border-white/10 pt-6">
              <h4 className="mb-5 text-xs font-black tracking-[0.16em] text-[#E7C36E]">
                FOLLOW US
              </h4>

              <div className="flex flex-wrap items-center gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    title={social.name}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-[#151515] shadow-sm transition duration-300 hover:-translate-y-1 hover:scale-110 hover:border-[#C69A45] hover:bg-[#1E1A11] hover:shadow-[0_0_15px_rgba(214,174,97,0.12)]"
                  >
                    {socialIcon(social.type)}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* 02 - OUR AGENCY */}

          <div className="min-w-0">
            <h3 className="mb-7 text-sm font-black tracking-[0.16em] text-[#E7C36E]">
              OUR AGENCY
            </h3>

            <div className="space-y-3">
              {agencyCategories.map((category) => {
                const isOpen = openAgency === category.id;

                return (
                  <div
                    key={category.id}
                    className="overflow-hidden rounded-xl border border-white/10 bg-[#111111] transition duration-300 hover:border-[#C69A45]/50"
                  >
                    <button
                      type="button"
                      onClick={() => toggleAgency(category.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-3 px-4 py-4 text-left"
                    >
                      <span
                        className={`text-sm font-bold transition ${
                          isOpen
                            ? "text-[#E7C36E]"
                            : "text-[#E5E5E5] hover:text-[#E7C36E]"
                        }`}
                      >
                        {category.name}
                      </span>

                      <ChevronDown
                        size={17}
                        className={`shrink-0 text-[#E7C36E] transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="border-t border-white/10 bg-[#0C0C0C] px-4 py-4">
                        <div className="space-y-3">
                          {category.items.map((item) => (
                            <Link
                              key={item.name}
                              to={item.link}
                              className="group flex items-start gap-2 text-sm leading-6 text-[#A5A5A5] no-underline transition duration-200 hover:translate-x-1 hover:text-[#E7C36E]"
                            >
                              <ArrowRight
                                size={13}
                                className="mt-1.5 shrink-0 text-[#E7C36E] transition group-hover:translate-x-1"
                              />
                              {item.name}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* 03 - OUR SOFTWARE */}

          <div className="min-w-0">
            <h3 className="mb-7 text-sm font-black tracking-[0.16em] text-[#E7C36E]">
              OUR SOFTWARE
            </h3>

            <div className="space-y-4">
              {services.map((service, index) => (
                <Link
                  key={service.name}
                  to={service.link}
                  className="group flex items-start gap-3 text-sm leading-6 text-[#A5A5A5] no-underline transition duration-300 hover:translate-x-1 hover:text-[#E7C36E]"
                >
                  <span className="shrink-0 text-xs font-bold text-[#E7C36E]">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span>{service.name}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* 04 - EXPLORE & ACADEMY */}

          <div className="min-w-0">
            <h3 className="mb-7 text-sm font-black tracking-[0.16em] text-[#E7C36E]">
              EXPLORE
            </h3>

            <div className="space-y-4">
              {quickLinks.map((item) => (
                <Link
                  key={item.name}
                  to={item.link}
                  className="group flex items-center gap-2 text-sm text-[#A5A5A5] no-underline transition duration-300 hover:translate-x-1 hover:text-[#E7C36E]"
                >
                  <ArrowRight
                    size={14}
                    className="shrink-0 text-[#E7C36E] transition-transform duration-300 group-hover:translate-x-1"
                  />
                  {item.name}
                </Link>
              ))}
            </div>

            {/* PR DIGITAL ACADEMY */}

            <div className="mt-9 border-t border-white/10 pt-6">
              <h4 className="mb-5 text-xs font-black tracking-[0.16em] text-[#E7C36E]">
                PR DIGITAL ACADEMY
              </h4>

              <div className="space-y-4">
                {academyCourses.map((course) => (
                  <Link
                    key={course}
                    to="/academy"
                    className="block text-sm text-[#A5A5A5] no-underline transition hover:translate-x-1 hover:text-[#E7C36E]"
                  >
                    {course}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ================================== */}
        {/* BOTTOM CTA */}
        {/* ================================== */}

        <div className="mb-10 flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#C69A45]/40 bg-gradient-to-r from-[#17140D] via-[#252015] to-[#17140D] p-6 shadow-[0_10px_35px_rgba(0,0,0,0.25)] sm:flex-row sm:items-center sm:p-8">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-[#E3BD70]">
              Let's Grow Together
            </p>

            <h3 className="mt-3 text-xl font-bold text-white sm:text-2xl">
              Ready to grow your business?
            </h3>

            <p className="mt-2 text-sm leading-6 text-[#BDB8AD]">
              Let's create your next digital success story.
            </p>
          </div>

          <Link
            to="/contact"
            className="inline-flex shrink-0 items-center gap-3 rounded-lg bg-gradient-to-r from-[#E3BD70] to-[#B98A36] px-6 py-4 text-sm font-black text-[#211B10] no-underline shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-[0_8px_25px_rgba(214,174,97,0.25)]"
          >
            Talk to Our Team
            <ArrowUpRight size={17} />
          </Link>
        </div>

        {/* ================================== */}
        {/* COPYRIGHT */}
        {/* ================================== */}

        <div className="flex flex-col items-center justify-between gap-5 border-t border-white/10 py-7 text-center md:flex-row md:text-left">
          <p className="text-xs leading-6 text-[#777777]">
            © {new Date().getFullYear()} PR Digital Marketing Agency & Academy.
            All Rights Reserved.
          </p>

          <div className="flex flex-wrap justify-center gap-x-6 gap-y-3">
            <Link
              to="/privacy-policy"
              className="text-xs text-[#A5A5A5] no-underline transition hover:text-[#E7C36E]"
            >
              Privacy Policy
            </Link>

            <Link
              to="/terms-and-conditions"
              className="text-xs text-[#A5A5A5] no-underline transition hover:text-[#E7C36E]"
            >
              Terms & Conditions
            </Link>
          </div>

          <p className="text-xs font-bold tracking-wider text-[#E7C36E]">
            MADE FOR DIGITAL GROWTH ↗
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
