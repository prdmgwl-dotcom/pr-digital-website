import AgencyServices from "../components/layout/AgencyServices";

const technologyServices = [
  {
    number: "01",
    title: "Website Design",
    description:
      "Modern, responsive and professional websites that build trust and convert visitors into customers.",
    tags: ["Responsive Design", "UI/UX", "Business Websites"],
  },
  {
    number: "02",
    title: "WordPress Development",
    description:
      "Powerful and easy-to-manage WordPress websites designed around your business needs.",
    tags: ["WordPress", "Custom Themes", "CMS"],
  },
  {
    number: "03",
    title: "Shopify & eCommerce",
    description:
      "Launch your online store with professional Shopify and eCommerce development solutions.",
    tags: ["Shopify", "Online Store", "eCommerce"],
  },
  {
    number: "04",
    title: "Custom Website Development",
    description:
      "Custom-built websites with modern functionality and scalable technology.",
    tags: ["Custom Development", "Web Applications", "Integration"],
  },
  {
    number: "05",
    title: "Mobile App Development",
    description:
      "Build user-friendly mobile applications to connect with customers anytime, anywhere.",
    tags: ["Mobile Apps", "Business Apps", "App Solutions"],
  },
  {
    number: "06",
    title: "Website Maintenance",
    description:
      "Keep your website secure, updated, fast and running smoothly.",
    tags: ["Website Updates", "Security", "Support"],
  },
];

const creativeServices = [
  {
    number: "01",
    title: "Branding & Graphic Design",
    description:
      "Create a memorable brand identity with professional graphics and creative designs.",
  },
  {
    number: "02",
    title: "Reels & Video Editing",
    description:
      "Engaging video content and reels designed to capture attention on social media.",
  },
  {
    number: "03",
    title: "Marketing Packages",
    description:
      "Integrated digital marketing solutions to support your business growth.",
  },
];

const technologySolutions = [
  "School Management System",
  "Gym Management Software",
  "Hospital Management System",
  "Clinic Management Software",
  "College Management System",
  "ERP & CRM Solutions",
  "Customer Portals",
  "Employee Management",
  "Inventory Management",
  "Online Booking Systems",
  "Real Estate Portals",
  "Custom Software Development",
];

function Agency() {
  return (
    <main className="overflow-hidden bg-[#080808] text-white">
      {/* AGENCY HERO */}
      <section className="relative px-5 py-24 md:px-10 md:py-32">
        <div className="absolute left-0 top-0 h-80 w-80 rounded-full bg-[#ffc900]/10 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl text-center">
          <p className="mb-6 text-sm font-bold uppercase tracking-[0.35em] text-[#ffc900]">
            PR Digital Marketing Agency & Academy
          </p>

          <h1 className="text-4xl font-black leading-tight md:text-7xl">
            COMPLETE DIGITAL
            <span className="block text-[#ffc900]">GROWTH SOLUTIONS.</span>
          </h1>

          <p className="mx-auto mt-7 max-w-3xl text-base leading-8 text-gray-400 md:text-lg">
            From digital marketing and website development to creative solutions
            and business automation, we help brands build a powerful digital
            presence.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href="/contact"
              className="rounded-lg bg-[#ffc900] px-8 py-4 font-bold text-black transition hover:bg-white"
            >
              Get Free Consultation ↗
            </a>

            <a
              href="#digital-marketing"
              className="rounded-lg border border-white/20 px-8 py-4 font-bold transition hover:border-[#ffc900] hover:text-[#ffc900]"
            >
              Explore Our Services ↓
            </a>
          </div>
        </div>
      </section>

      {/* DIGITAL MARKETING */}
      <div id="digital-marketing">
        <AgencyServices />
      </div>

      {/* WEBSITE & TECHNOLOGY */}
      <section
        id="website-technology"
        className="scroll-mt-28 px-5 py-24 md:px-10"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 text-center">
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.3em] text-[#ffc900]">
              Website & Technology
            </p>

            <h2 className="text-3xl font-black md:text-5xl">
              BUILD YOUR DIGITAL
              <span className="block text-[#ffc900]">FOUNDATION.</span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-7 text-gray-400">
              Professional websites and technology solutions designed to make
              your business smarter, stronger and future-ready.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {technologyServices.map((service) => (
              <div
                key={service.number}
                className="group rounded-2xl border border-white/10 bg-[#111111] p-7 transition duration-300 hover:-translate-y-2 hover:border-[#ffc900]/60 hover:bg-[#17150d]"
              >
                <div className="mb-7 flex items-center justify-between">
                  <span className="text-3xl font-black text-[#ffc900]">
                    {service.number}
                  </span>
                  <span className="text-2xl text-[#ffc900]">↗</span>
                </div>

                <h3 className="mb-4 text-xl font-bold transition group-hover:text-[#ffc900]">
                  {service.title}
                </h3>

                <p className="min-h-20 text-sm leading-7 text-gray-400">
                  {service.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 px-3 py-2 text-xs text-gray-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CREATIVE & BRAND SOLUTIONS */}
      <section
        id="creative-growth"
        className="scroll-mt-28 bg-[#101010] px-5 py-24 md:px-10"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 text-center">
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.3em] text-[#ffc900]">
              Creative & Growth
            </p>

            <h2 className="text-3xl font-black md:text-5xl">
              CREATIVE IDEAS.
              <span className="block text-[#ffc900]">POWERFUL BRANDS.</span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-7 text-gray-400">
              Creative branding, engaging videos and marketing solutions that
              help your business stand out.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {creativeServices.map((service) => (
              <div
                key={service.number}
                className="group rounded-2xl border border-white/10 bg-[#080808] p-8 transition duration-300 hover:-translate-y-2 hover:border-[#ffc900]/60 hover:bg-[#19160b]"
              >
                <div className="mb-7 flex items-center justify-between">
                  <span className="text-3xl font-black text-[#ffc900]">
                    {service.number}
                  </span>
                  <span className="text-2xl text-[#ffc900]">↗</span>
                </div>

                <h3 className="mb-4 text-xl font-bold transition group-hover:text-[#ffc900]">
                  {service.title}
                </h3>

                <p className="text-sm leading-7 text-gray-400">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SMART BUSINESS TECHNOLOGY */}
      <section
        id="smart-business-technology"
        className="scroll-mt-28 px-5 py-24 md:px-10"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 text-center">
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.3em] text-[#ffc900]">
              Smart Business Technology
            </p>

            <h2 className="text-3xl font-black md:text-5xl">
              SMARTER SYSTEMS.
              <span className="block text-[#ffc900]">BETTER BUSINESS.</span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-7 text-gray-400">
              Simplify your daily operations with technology solutions designed
              around your business requirements.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {technologySolutions.map((solution, index) => (
              <div
                key={solution}
                className="rounded-xl border border-white/10 bg-[#111111] p-6 transition hover:border-[#ffc900]/60 hover:bg-[#19160b]"
              >
                <span className="mb-4 block text-xl font-black text-[#ffc900]">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <h3 className="font-bold">{solution}</h3>

                <p className="mt-3 text-sm text-gray-500">
                  Smart technology for growing businesses.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-5 py-24 md:px-10">
        <div className="mx-auto max-w-6xl rounded-3xl border border-[#ffc900]/30 bg-gradient-to-br from-[#201b08] to-[#101010] px-6 py-16 text-center md:px-16">
          <p className="mb-5 text-sm font-bold uppercase tracking-[0.3em] text-[#ffc900]">
            Let's Grow Together
          </p>

          <h2 className="text-3xl font-black leading-tight md:text-5xl">
            READY TO GROW YOUR
            <span className="block text-[#ffc900]">BUSINESS ONLINE?</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-7 text-gray-400">
            Let's discuss your business goals and create a digital growth
            strategy that works for you.
          </p>

          <a
            href="/contact"
            className="mt-9 inline-block rounded-lg bg-[#ffc900] px-9 py-4 font-bold text-black transition hover:bg-white"
          >
            Talk to Our Team ↗
          </a>
        </div>
      </section>
    </main>
  );
}

export default Agency;
