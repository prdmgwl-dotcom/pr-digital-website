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
// OUR 12 SERVICES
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
  const [openAgency, setOpenAgency] = useState(null);

  const toggleAgency = (id) => {
    setOpenAgency((current) => (current === id ? null : id));
  };

  const socialIcon = (type) => {
    switch (type) {
      case "google":
        return <span className="text-xl font-black text-[#4285F4]">G</span>;

      case "linkedin":
        return <span className="text-sm font-black text-[#0A66C2]">in</span>;

      case "instagram":
        return <span className="text-2xl font-bold text-[#E4405F]">◎</span>;

      case "facebook":
        return <span className="text-xl font-black text-[#1877F2]">f</span>;

      default:
        return <Globe size={19} />;
    }
  };

  return (
    <footer className="relative overflow-hidden border-t border-[#DED8CA] bg-[#F5F3ED] text-[#292720]">
      {/* BACKGROUND DECORATION */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-[#C69A45]/10 blur-[110px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#C69A45]/10 blur-[120px]" />

      <div className="relative mx-auto max-w-[1450px] px-5 pt-14 sm:px-8 lg:px-10 lg:pt-20">
        {/* ================================== */}
        {/* TOP BRAND SECTION */}
        {/* ================================== */}

        <div className="mb-12 flex flex-col justify-between gap-7 border-b border-[#DED8CA] pb-10 md:flex-row md:items-center">
          <div>
            <Link to="/" className="inline-block w-full max-w-[220px]">
              <img
                src="/images/pr-digital-logo.webp"
                alt="PR Digital Marketing Agency & Academy"
                className="h-auto w-full object-contain"
              />
            </Link>

            <p className="mt-5 max-w-lg text-sm leading-7 text-[#5B554B]">
              Helping businesses grow through digital marketing, professional
              website development, creative solutions and smart business
              technology.
            </p>
          </div>

          <div className="md:text-right">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#946B25]">
              Digital Growth. Real Results.
            </p>

            <h3 className="mt-3 text-2xl font-bold text-[#292720] sm:text-3xl">
              Let's Build Something
              <span className="text-[#946B25]"> Great.</span>
            </h3>

            <Link
              to="/contact"
              className="mt-5 inline-flex items-center gap-3 rounded-lg bg-gradient-to-r from-[#D6AE61] to-[#B88732] px-6 py-3.5 text-sm font-bold text-[#211B10] no-underline shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-lg"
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

          <div>
            <h3 className="mb-7 text-sm font-black tracking-[0.16em] text-[#946B25]">
              COMPANY & OFFICES
            </h3>

            <div className="space-y-6">
              <div className="flex gap-3">
                <MapPin className="mt-1 shrink-0 text-[#946B25]" size={19} />

                <div>
                  <h4 className="text-sm font-bold text-[#292720]">
                    Gwalior (Head Office)
                  </h4>

                  <p className="mt-2 text-sm leading-7 text-[#5B554B]">
                    PRDM Agency B-54, Govindpuri, Near Gajanan Apartment,
                    Gwalior, M.P. 474011
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <MapPin className="mt-1 shrink-0 text-[#946B25]" size={19} />

                <div>
                  <h4 className="text-sm font-bold text-[#292720]">
                    Mauranipur Office
                  </h4>

                  <p className="mt-2 text-sm leading-7 text-[#5B554B]">
                    Alyai, Near Diwan Ju Temple, Mauranipur, Jhansi, U.P. 284204
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <MapPin className="mt-1 shrink-0 text-[#946B25]" size={19} />

                <div>
                  <h4 className="text-sm font-bold text-[#292720]">
                    Noida Office
                  </h4>

                  <p className="mt-2 text-sm leading-7 text-[#5B554B]">
                    A1, Sector 63, Electronic City, Noida, U.P. 201301
                  </p>
                </div>
              </div>
            </div>

            {/* CONTACT NUMBERS */}

            <div className="mt-8 border-t border-[#DED8CA] pt-6">
              <h4 className="mb-5 text-xs font-black tracking-[0.16em] text-[#946B25]">
                CONTACT NUMBERS
              </h4>

              <div className="space-y-4">
                <a
                  href="tel:+917905336924"
                  className="flex items-center gap-3 text-sm text-[#5B554B] no-underline transition hover:text-[#946B25]"
                >
                  <Phone size={17} className="shrink-0 text-[#946B25]" />
                  <span>
                    <span className="block text-xs text-[#746C60]">
                      Director
                    </span>
                    +91 79053 36924
                  </span>
                </a>

                <a
                  href="tel:+917415567377"
                  className="flex items-center gap-3 text-sm text-[#5B554B] no-underline transition hover:text-[#946B25]"
                >
                  <Phone size={17} className="shrink-0 text-[#946B25]" />
                  <span>
                    <span className="block text-xs text-[#746C60]">
                      Technical
                    </span>
                    +91 74155 67377
                  </span>
                </a>

                <a
                  href="tel:+919826260238"
                  className="flex items-center gap-3 text-sm text-[#5B554B] no-underline transition hover:text-[#946B25]"
                >
                  <Phone size={17} className="shrink-0 text-[#946B25]" />
                  <span>
                    <span className="block text-xs text-[#746C60]">Sales</span>
                    +91 98262 60238
                  </span>
                </a>
              </div>

              <a
                href="mailto:info@prdigitalmarketing.com"
                className="mt-5 flex items-center gap-3 break-all text-sm text-[#5B554B] no-underline transition hover:text-[#946B25]"
              >
                <Mail size={17} className="shrink-0 text-[#946B25]" />
                info@prdigitalmarketing.com
              </a>
            </div>

            {/* SOCIAL MEDIA */}

            <div className="mt-8 border-t border-[#DED8CA] pt-6">
              <h4 className="mb-5 text-xs font-black tracking-[0.16em] text-[#946B25]">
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
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E4DED1] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:scale-110 hover:border-[#C69A45] hover:shadow-md"
                  >
                    {socialIcon(social.type)}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* 02 - OUR AGENCY */}

          <div>
            <h3 className="mb-7 text-sm font-black tracking-[0.16em] text-[#946B25]">
              OUR AGENCY
            </h3>

            <div className="space-y-3">
              {agencyCategories.map((category) => {
                const isOpen = openAgency === category.id;

                return (
                  <div
                    key={category.id}
                    className="overflow-hidden rounded-xl border border-[#DED8CA] bg-white transition duration-300 hover:border-[#C69A45]/70"
                  >
                    <button
                      type="button"
                      onClick={() => toggleAgency(category.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-3 px-4 py-4 text-left"
                    >
                      <span className="text-sm font-bold text-[#292720] transition hover:text-[#946B25]">
                        {category.name}
                      </span>

                      <ChevronDown
                        size={17}
                        className={`shrink-0 text-[#946B25] transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="border-t border-[#E7E1D5] px-4 py-4">
                        <div className="space-y-3">
                          {category.items.map((item) => (
                            <Link
                              key={item.name}
                              to={item.link}
                              className="group flex items-start gap-2 text-sm leading-6 text-[#5B554B] no-underline transition duration-200 hover:translate-x-1 hover:text-[#946B25]"
                            >
                              <ArrowRight
                                size={13}
                                className="mt-1.5 shrink-0 text-[#946B25] transition group-hover:translate-x-1"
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

          {/* 03 - OUR SERVICES */}

          <div>
            <h3 className="mb-7 text-sm font-black tracking-[0.16em] text-[#946B25]">
              OUR SERVICES
            </h3>

            <div className="space-y-4">
              {services.map((service, index) => (
                <Link
                  key={service.name}
                  to={service.link}
                  className="group flex items-start gap-3 text-sm leading-6 text-[#5B554B] no-underline transition duration-300 hover:translate-x-1 hover:text-[#946B25]"
                >
                  <span className="shrink-0 text-xs font-bold text-[#946B25]">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span>{service.name}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* 04 - EXPLORE & ACADEMY */}

          <div>
            <h3 className="mb-7 text-sm font-black tracking-[0.16em] text-[#946B25]">
              EXPLORE
            </h3>

            <div className="space-y-4">
              {quickLinks.map((item) => (
                <Link
                  key={item.name}
                  to={item.link}
                  className="group flex items-center gap-2 text-sm text-[#5B554B] no-underline transition duration-300 hover:translate-x-1 hover:text-[#946B25]"
                >
                  <ArrowRight
                    size={14}
                    className="shrink-0 text-[#946B25] transition-transform duration-300 group-hover:translate-x-1"
                  />
                  {item.name}
                </Link>
              ))}
            </div>

            <div className="mt-9 border-t border-[#DED8CA] pt-6">
              <h4 className="mb-5 text-xs font-black tracking-[0.16em] text-[#946B25]">
                PR DIGITAL ACADEMY
              </h4>

              <div className="space-y-4">
                {academyCourses.map((course) => (
                  <Link
                    key={course}
                    to="/academy"
                    className="block text-sm text-[#5B554B] no-underline transition hover:translate-x-1 hover:text-[#946B25]"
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

        <div className="mb-10 flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#C69A45]/40 bg-gradient-to-r from-[#292720] via-[#353024] to-[#292720] p-6 shadow-lg sm:flex-row sm:items-center sm:p-8">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-[#E3BD70]">
              Let's Grow Together
            </p>

            <h3 className="mt-3 text-xl font-bold text-white sm:text-2xl">
              Ready to grow your business?
            </h3>

            <p className="mt-2 text-sm leading-6 text-[#E2DED4]">
              Let's create your next digital success story.
            </p>
          </div>

          <Link
            to="/contact"
            className="inline-flex shrink-0 items-center gap-3 rounded-lg bg-gradient-to-r from-[#E3BD70] to-[#B98A36] px-6 py-4 text-sm font-black text-[#211B10] no-underline shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            Talk to Our Team
            <ArrowUpRight size={17} />
          </Link>
        </div>

        {/* ================================== */}
        {/* COPYRIGHT */}
        {/* ================================== */}

        <div className="flex flex-col items-center justify-between gap-5 border-t border-[#DED8CA] py-7 text-center md:flex-row md:text-left">
          <p className="text-xs leading-6 text-[#5B554B]">
            © {new Date().getFullYear()} PR Digital Marketing Agency & Academy.
            All Rights Reserved.
          </p>

          <div className="flex flex-wrap justify-center gap-x-6 gap-y-3">
            <Link
              to="/privacy-policy"
              className="text-xs text-[#5B554B] no-underline transition hover:text-[#946B25]"
            >
              Privacy Policy
            </Link>

            <Link
              to="/terms-and-conditions"
              className="text-xs text-[#5B554B] no-underline transition hover:text-[#946B25]"
            >
              Terms & Conditions
            </Link>
          </div>

          <p className="text-xs font-bold tracking-wider text-[#946B25]">
            MADE FOR DIGITAL GROWTH ↗
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
