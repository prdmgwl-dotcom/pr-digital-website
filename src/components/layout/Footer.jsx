const quickLinks = [
  { name: "Home", link: "/" },
  { name: "About Us", link: "/about" },
  { name: "Our Projects", link: "/projects" },
  { name: "Our Clients", link: "/clientele" },
  { name: "Our Blogs", link: "/blogs" },
  { name: "Contact Us", link: "/contact" },
];

const agencyServices = [
  "SEO Services",
  "Social Media Marketing",
  "Google & Meta Ads",
  "Website Development",
  "Shopify Development",
  "App Development",
];

const academyCourses = [
  "Digital Marketing",
  "SEO Training",
  "Website Development",
  "Google & Meta Ads",
  "Internship Programs",
  "Freelancing Training",
];

function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-yellow-500/20 bg-[#050505] px-5 pt-16 text-white">
      <div className="pointer-events-none absolute -right-40 top-0 h-80 w-80 rounded-full bg-yellow-500/5 blur-[120px]" />

      <div className="relative mx-auto max-w-[1300px]">
        {/* Footer Main Grid */}
        <div className="grid gap-12 pb-14 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand Information */}
          <div>
            <a href="/" className="mb-5 block w-full max-w-[260px]">
              <img
                src="/images/pr-digital-logo.webp"
                alt="PR Digital Marketing Agency & Academy"
                className="h-auto w-full object-contain"
              />
            </a>

            <p className="mt-6 max-w-xs text-sm leading-7 text-gray-400">
              We help businesses grow with professional website development,
              digital marketing, creative solutions and smart business
              technology.
            </p>

            <div className="mt-6">
              <p className="text-xs font-bold tracking-widest text-yellow-400">
                DIGITAL GROWTH. REAL RESULTS.
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-6 text-sm font-black tracking-widest text-white">
              QUICK LINKS
            </h3>

            <div className="space-y-3">
              {quickLinks.map((item) => (
                <a
                  key={item.name}
                  href={item.link}
                  className="flex items-center gap-2 text-sm text-gray-400 transition hover:translate-x-1 hover:text-yellow-400"
                >
                  <span className="text-yellow-400">→</span>
                  {item.name}
                </a>
              ))}
            </div>
          </div>

          {/* Agency Services */}
          <div>
            <h3 className="mb-6 text-sm font-black tracking-widest text-white">
              OUR SERVICES
            </h3>

            <div className="space-y-3">
              {agencyServices.map((service) => (
                <a
                  key={service}
                  href="/agency"
                  className="block text-sm text-gray-400 transition hover:translate-x-1 hover:text-yellow-400"
                >
                  {service}
                </a>
              ))}
            </div>
          </div>

          {/* Academy & Contact */}
          <div>
            <h3 className="mb-6 text-sm font-black tracking-widest text-white">
              PR DIGITAL ACADEMY
            </h3>

            <div className="space-y-3">
              {academyCourses.map((course) => (
                <a
                  key={course}
                  href="/academy"
                  className="block text-sm text-gray-400 transition hover:translate-x-1 hover:text-yellow-400"
                >
                  {course}
                </a>
              ))}
            </div>

            <div className="mt-7 border-t border-white/10 pt-6">
              <h4 className="mb-3 text-xs font-bold tracking-widest text-yellow-400">
                GET IN TOUCH
              </h4>

              <a
                href="mailto:info@prdigitalmarketing.com"
                className="break-all text-sm text-gray-400 transition hover:text-yellow-400"
              >
                info@prdigitalmarketing.com
              </a>

              <p className="mt-3 text-sm leading-6 text-gray-400">
                <span className="text-yellow-400">⌖</span> Govindpuri, Gwalior,
                Madhya Pradesh, India
              </p>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-7 text-center md:flex-row md:text-left">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} PR Digital Marketing Agency. All Rights
            Reserved.
          </p>

          <div className="flex flex-wrap justify-center gap-5 text-xs text-gray-400">
            <a
              href="/privacy-policy"
              className="transition hover:text-yellow-400"
            >
              Privacy Policy
            </a>

            <a
              href="/terms-and-conditions"
              className="transition hover:text-yellow-400"
            >
              Terms & Conditions
            </a>
          </div>

          <p className="text-xs font-semibold text-yellow-400">
            MADE FOR DIGITAL GROWTH ↗
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
