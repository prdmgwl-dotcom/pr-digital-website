import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Mail, MapPin } from "lucide-react";

const quickLinks = [
  { name: "Home", link: "/" },
  { name: "About Us", link: "/about" },
  { name: "Our Projects", link: "/projects" },
  { name: "Our Clients", link: "/clientele" },
  { name: "Our Blogs", link: "/blogs" },
  { name: "Contact Us", link: "/contact" },
];

const agencyServices = [
  { name: "SEO Services", link: "/seo-services" },
  { name: "Social Media Marketing", link: "/agency/social-media-marketing" },
  { name: "Google & Meta Ads", link: "/agency/google-ads" },
  { name: "Website Development", link: "/agency/website-design" },
  { name: "Shopify Development", link: "/agency/shopify-ecommerce" },
  { name: "App Development", link: "/agency/mobile-app-development" },
];

const academyCourses = [
  { name: "Digital Marketing", link: "/academy" },
  { name: "SEO Training", link: "/academy" },
  { name: "Website Development", link: "/academy" },
  { name: "Google & Meta Ads", link: "/academy" },
  { name: "Internship Programs", link: "/academy" },
  { name: "Freelancing Training", link: "/academy" },
];

function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[#E7DDC9] bg-[#F8F7F3] text-[#25231F]">
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#D8BC82]/10 blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-[#D8BC82]/10 blur-[110px]" />

      <div className="relative mx-auto max-w-[1300px] px-5 pt-16 sm:px-8 lg:px-10 lg:pt-20">
        <div className="grid grid-cols-1 gap-12 pb-14 sm:grid-cols-2 lg:grid-cols-[1.2fr_0.8fr_1fr_1fr] lg:gap-10">
          {/* BRAND */}
          <div>
            <Link to="/" className="mb-5 inline-block w-full max-w-[245px]">
              <img
                src="/images/pr-digital-logo.webp"
                alt="PR Digital Marketing Agency & Academy"
                className="h-auto w-full object-contain"
              />
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-8 text-[#777168]">
              We help businesses grow with professional website development,
              digital marketing, creative solutions and smart business
              technology.
            </p>

            <p className="mt-6 text-xs font-black tracking-[0.18em] text-[#AE873F]">
              DIGITAL GROWTH. REAL RESULTS.
            </p>

            {/* SOCIAL LINKS */}
            <div className="mt-7 flex items-center gap-3">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#DED5C5] bg-white text-xs font-black text-[#37332B] no-underline transition hover:border-[#B58A43] hover:bg-[#B58A43] hover:text-white"
              >
                IG
              </a>

              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#DED5C5] bg-white text-sm font-black text-[#37332B] no-underline transition hover:border-[#B58A43] hover:bg-[#B58A43] hover:text-white"
              >
                f
              </a>

              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#DED5C5] bg-white text-xs font-black text-[#37332B] no-underline transition hover:border-[#B58A43] hover:bg-[#B58A43] hover:text-white"
              >
                in
              </a>
            </div>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="mb-7 text-sm font-black tracking-[0.12em] text-[#25231F]">
              QUICK LINKS
            </h3>

            <div className="space-y-4">
              {quickLinks.map((item) => (
                <Link
                  key={item.name}
                  to={item.link}
                  className="group flex items-center gap-2 text-sm text-[#777168] no-underline transition-all duration-300 hover:translate-x-1 hover:text-[#AE873F]"
                >
                  <ArrowRight
                    size={14}
                    className="shrink-0 text-[#B58A43] transition-transform duration-300 group-hover:translate-x-1"
                  />
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          {/* SERVICES */}
          <div>
            <h3 className="mb-7 text-sm font-black tracking-[0.12em] text-[#25231F]">
              OUR SERVICES
            </h3>

            <div className="space-y-4">
              {agencyServices.map((service) => (
                <Link
                  key={service.name}
                  to={service.link}
                  className="block text-sm text-[#777168] no-underline transition-all duration-300 hover:translate-x-1 hover:text-[#AE873F]"
                >
                  {service.name}
                </Link>
              ))}
            </div>
          </div>

          {/* ACADEMY & CONTACT */}
          <div>
            <h3 className="mb-7 text-sm font-black tracking-[0.12em] text-[#25231F]">
              PR DIGITAL ACADEMY
            </h3>

            <div className="space-y-4">
              {academyCourses.map((course) => (
                <Link
                  key={course.name}
                  to={course.link}
                  className="block text-sm text-[#777168] no-underline transition-all duration-300 hover:translate-x-1 hover:text-[#AE873F]"
                >
                  {course.name}
                </Link>
              ))}
            </div>

            <div className="mt-8 border-t border-[#E3DACA] pt-6">
              <h4 className="mb-5 text-xs font-black tracking-[0.16em] text-[#AE873F]">
                GET IN TOUCH
              </h4>

              <a
                href="mailto:info@prdigitalmarketing.com"
                className="flex items-start gap-3 text-sm text-[#777168] no-underline transition hover:text-[#AE873F]"
              >
                <Mail size={17} className="mt-0.5 shrink-0 text-[#B58A43]" />
                <span className="break-all">info@prdigitalmarketing.com</span>
              </a>

              <div className="mt-4 flex items-start gap-3 text-sm leading-7 text-[#777168]">
                <MapPin size={17} className="mt-1 shrink-0 text-[#B58A43]" />
                <span>Govindpuri, Gwalior, Madhya Pradesh, India</span>
              </div>
            </div>
          </div>
        </div>

        {/* PREMIUM CTA */}
        <div className="mb-12 flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#E6DCC9] bg-white p-6 shadow-[0_10px_35px_rgba(60,45,20,0.05)] sm:flex-row sm:items-center sm:p-9">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.18em] text-[#AE873F]">
              Let's Build Something Great
            </p>

            <h3 className="mt-3 text-xl font-black text-[#25231F] sm:text-2xl">
              Ready to grow your business?
            </h3>

            <p className="mt-2 text-sm leading-6 text-[#777168]">
              Let's create your next digital success story.
            </p>
          </div>

          <Link
            to="/contact"
            className="inline-flex shrink-0 items-center gap-3 rounded-lg bg-[#B58A43] px-6 py-4 text-sm font-bold text-white no-underline shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-[#94702F] hover:shadow-lg"
          >
            Get a Proposal
            <ArrowUpRight size={17} />
          </Link>
        </div>

        {/* BOTTOM FOOTER */}
        <div className="flex flex-col items-center justify-between gap-5 border-t border-[#E3DACA] py-7 text-center md:flex-row md:text-left">
          <p className="text-xs leading-6 text-[#898276]">
            © {new Date().getFullYear()} PR Digital Marketing Agency. All Rights
            Reserved.
          </p>

          <div className="flex flex-wrap justify-center gap-x-6 gap-y-3">
            <Link
              to="/privacy-policy"
              className="text-xs text-[#777168] no-underline transition hover:text-[#AE873F]"
            >
              Privacy Policy
            </Link>

            <Link
              to="/terms-and-conditions"
              className="text-xs text-[#777168] no-underline transition hover:text-[#AE873F]"
            >
              Terms & Conditions
            </Link>
          </div>

          <p className="text-xs font-black tracking-wider text-[#AE873F]">
            MADE FOR DIGITAL GROWTH ↗
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
