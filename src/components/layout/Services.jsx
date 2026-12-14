import { Link } from "react-router-dom";

const services = [
  {
    number: "01",
    icon: "⌕",
    title: "SEO & Digital Marketing",
    description:
      "Improve your Google rankings, reach your target audience and grow your business with result-driven digital marketing.",
    tags: ["SEO", "Local SEO", "Google Business"],
    link: "/agency/seo-services",
  },
  {
    number: "02",
    icon: "⌘",
    title: "Website Development",
    description:
      "Get a modern, responsive and professional website that builds trust and converts visitors into customers.",
    tags: ["Business Website", "WordPress", "Shopify"],
    link: "/agency/website-development",
  },
  {
    number: "03",
    icon: "◎",
    title: "Social Media Marketing",
    description:
      "Build a powerful social media presence with creative content, strategic campaigns and audience engagement.",
    tags: ["Instagram", "Facebook", "Content"],
    link: "/agency/social-media-marketing",
  },
  {
    number: "04",
    icon: "↗",
    title: "Google & Meta Ads",
    description:
      "Generate quality leads and reach potential customers through targeted advertising campaigns.",
    tags: ["Google Ads", "Meta Ads", "Lead Generation"],
    link: "/agency/google-ads",
  },
  {
    number: "05",
    icon: "▣",
    title: "App Development",
    description:
      "Transform your business ideas into powerful mobile applications with modern technology.",
    tags: ["Android Apps", "Business Apps", "Web Apps"],
    link: "/agency/mobile-app-development",
  },
  {
    number: "06",
    icon: "⚙",
    title: "Software Solutions",
    description:
      "Simplify daily business operations with customized software, automation and smart management systems.",
    tags: ["ERP", "CRM", "Business Automation"],
    link: "/agency/software",
  },
];

function Services() {
  return (
    <section className="relative overflow-hidden bg-[#0b0b0b] px-5 py-20 text-white md:py-28">
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-1/2 top-20 h-72 w-72 -translate-x-1/2 rounded-full bg-yellow-500/5 blur-[120px]" />

      <div className="relative mx-auto max-w-[1300px]">
        {/* Section Heading */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="inline-block rounded-full border border-yellow-500/30 bg-yellow-400/5 px-4 py-2 text-[10px] font-bold tracking-[3px] text-yellow-400">
            WHAT WE DO
          </span>

          <h2 className="mt-6 text-4xl font-black leading-tight md:text-5xl">
            OUR DIGITAL
            <span className="text-yellow-400"> SERVICES.</span>
          </h2>

          <p className="mt-5 text-sm leading-7 text-gray-400 md:text-base">
            Everything your business needs to build a powerful online presence,
            attract customers and achieve sustainable growth.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Link
              key={service.number}
              to={service.link}
              className="group relative overflow-hidden rounded-xl border border-white/10 bg-[#111111] p-7 transition duration-300 hover:-translate-y-2 hover:border-yellow-400/60 hover:bg-[#17140c]"
            >
              {/* Card Number */}
              <div className="flex items-center justify-between">
                <span className="flex h-14 w-14 items-center justify-center rounded-xl border border-yellow-500/20 bg-yellow-400/10 text-3xl text-yellow-400 transition group-hover:bg-yellow-400 group-hover:text-black">
                  {service.icon}
                </span>

                <span className="text-sm font-bold tracking-widest text-gray-600">
                  {service.number}
                </span>
              </div>

              {/* Card Content */}
              <h3 className="mt-7 text-xl font-bold transition group-hover:text-yellow-400">
                {service.title}
              </h3>

              <p className="mt-4 min-h-[84px] text-sm leading-7 text-gray-400">
                {service.description}
              </p>

              {/* Tags */}
              <div className="mt-5 flex flex-wrap gap-2">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 px-3 py-1.5 text-[10px] text-gray-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Bottom Link */}
              <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-5">
                <span className="text-xs font-bold tracking-wider text-yellow-400">
                  EXPLORE SERVICE
                </span>

                <span className="text-xl text-yellow-400 transition group-hover:translate-x-2">
                  →
                </span>
              </div>

              {/* Hover Glow */}
              <div className="pointer-events-none absolute -bottom-16 -right-16 h-32 w-32 rounded-full bg-yellow-400/10 opacity-0 blur-3xl transition group-hover:opacity-100" />
            </Link>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 flex flex-col items-center justify-between gap-5 rounded-xl border border-yellow-500/20 bg-yellow-400/[0.04] p-7 text-center md:flex-row md:text-left">
          <div>
            <h3 className="text-xl font-bold">
              Looking for a Complete Digital Growth Solution?
            </h3>

            <p className="mt-2 text-sm text-gray-400">
              Let's discuss your business goals and create the right strategy.
            </p>
          </div>

          <Link
            to="/contact"
            className="shrink-0 rounded-md bg-yellow-400 px-7 py-4 text-xs font-black text-black transition hover:bg-yellow-300"
          >
            TALK TO OUR TEAM ↗
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Services;
