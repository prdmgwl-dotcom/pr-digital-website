const projects = [
  {
    number: "01",
    category: "FOOD & RESTAURANT",
    title: "Karnataka Cafe",
    description:
      "Restaurant brand ke liye digital presence, social media creatives aur online visibility solutions.",
    services: ["Social Media", "Creative Design", "Digital Marketing"],
  },
  {
    number: "02",
    category: "EDUCATION",
    title: "Parth IAS Academy",
    description:
      "Education brand ki online visibility aur student-focused digital marketing.",
    services: ["Digital Marketing", "SEO", "Social Media"],
  },
  {
    number: "03",
    category: "REAL ESTATE",
    title: "Real Estate Projects",
    description:
      "Property promotion ke liye creative campaigns, digital branding aur lead generation solutions.",
    services: ["Meta Ads", "Lead Generation", "Creative Design"],
  },
  {
    number: "04",
    category: "SOLAR ENERGY",
    title: "Maa Bhawani Green Field Solar",
    description:
      "Solar energy brand ke liye digital promotion aur customer enquiry campaigns.",
    services: ["Social Media", "Meta Ads", "Branding"],
  },
  {
    number: "05",
    category: "WEB DEVELOPMENT",
    title: "Sparsh WebTech",
    description:
      "Website development, eCommerce solutions aur technology-focused digital presence.",
    services: ["Website Design", "Development", "SEO"],
  },
  {
    number: "06",
    category: "FOOD & RETAIL",
    title: "Taste of Town",
    description:
      "Food brand ke liye social media content, promotional creatives aur local visibility.",
    services: ["Social Media", "Local SEO", "Creative Design"],
  },
];

const websiteProjects = projects.filter(
  (project) => project.category === "WEB DEVELOPMENT",
);

const marketingProjects = projects.filter(
  (project) => project.category !== "WEB DEVELOPMENT",
);

function ProjectCard({ project }) {
  return (
    <article className="group rounded-2xl border border-white/10 bg-[#111111] p-7 transition duration-300 hover:-translate-y-2 hover:border-yellow-500/50">
      <div className="mb-12 flex items-center justify-between">
        <span className="text-4xl font-black text-white/15">
          {project.number}
        </span>
        <span className="rounded-full border border-yellow-500/30 px-3 py-2 text-[10px] font-bold tracking-wider text-yellow-400">
          {project.category}
        </span>
      </div>

      <div className="mb-6 h-1 w-12 rounded-full bg-yellow-400 transition-all group-hover:w-20" />

      <h3 className="text-2xl font-black">{project.title}</h3>

      <p className="mt-4 min-h-20 text-sm leading-7 text-gray-400">
        {project.description}
      </p>

      <div className="mt-7 flex flex-wrap gap-2">
        {project.services.map((service) => (
          <span
            key={service}
            className="rounded-md bg-white/5 px-3 py-2 text-[10px] font-semibold text-gray-300"
          >
            {service}
          </span>
        ))}
      </div>
    </article>
  );
}

function Projects() {
  return (
    <main className="overflow-hidden bg-[#080808] text-white">
      {/* HERO */}
      <section className="relative border-b border-white/10 px-5 py-24 md:py-32">
        <div className="absolute -right-32 top-0 h-96 w-96 rounded-full bg-yellow-500/10 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl">
          <p className="mb-5 text-xs font-black tracking-[0.35em] text-yellow-400">
            OUR WORK / OUR PORTFOLIO
          </p>

          <h1 className="max-w-5xl text-4xl font-black leading-tight md:text-7xl">
            IDEAS INTO
            <span className="block text-yellow-400">IMPACTFUL WORK.</span>
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-8 text-gray-400 md:text-lg">
            Explore our project showcase across digital marketing, branding,
            website development and business growth solutions.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#all-projects"
              className="rounded-md bg-yellow-400 px-7 py-4 text-sm font-black text-black transition hover:bg-white"
            >
              EXPLORE PROJECTS ↘
            </a>
            <a
              href="/contact"
              className="rounded-md border border-white/20 px-7 py-4 text-sm font-bold transition hover:border-yellow-400 hover:text-yellow-400"
            >
              START A PROJECT ↗
            </a>
          </div>
        </div>
      </section>

      {/* ALL PROJECTS */}
      <section id="all-projects" className="scroll-mt-28 px-5 py-20 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="mb-3 text-xs font-bold tracking-[0.3em] text-yellow-400">
                SELECTED WORK
              </p>
              <h2 className="text-3xl font-black md:text-5xl">ALL PROJECTS</h2>
            </div>
            <p className="max-w-sm text-sm leading-7 text-gray-400">
              Creative thinking, strategic execution and digital solutions
              designed to support business growth.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard key={project.number} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* WEBSITE PORTFOLIO */}
      <section
        id="website-portfolio"
        className="scroll-mt-28 bg-[#101010] px-5 py-20 md:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <p className="mb-3 text-xs font-bold tracking-[0.3em] text-yellow-400">
            WEB DESIGN & DEVELOPMENT
          </p>

          <h2 className="text-3xl font-black md:text-5xl">
            WEBSITE PORTFOLIO.
          </h2>

          <p className="mt-5 max-w-2xl leading-7 text-gray-400">
            Explore our website development and technology-focused project
            showcase.
          </p>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {websiteProjects.map((project) => (
              <ProjectCard key={project.number} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* ECOMMERCE PROJECTS */}
      <section
        id="ecommerce-projects"
        className="scroll-mt-28 px-5 py-20 md:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <p className="mb-3 text-xs font-bold tracking-[0.3em] text-yellow-400">
            ONLINE STORE SOLUTIONS
          </p>

          <h2 className="text-3xl font-black md:text-5xl">
            ECOMMERCE PROJECTS.
          </h2>

          <p className="mt-5 max-w-2xl leading-7 text-gray-400">
            eCommerce website design, online store development and digital
            solutions for businesses looking to sell online.
          </p>

          <div className="mt-12 rounded-2xl border border-dashed border-yellow-500/30 bg-[#111111] p-10 text-center">
            <span className="text-4xl text-yellow-400">◇</span>
            <h3 className="mt-4 text-xl font-bold">
              eCommerce Portfolio Showcase
            </h3>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-gray-400">
              eCommerce project screenshots, store links and verified work
              samples can be added here.
            </p>
          </div>
        </div>
      </section>

      {/* MARKETING CASE STUDIES */}
      <section
        id="marketing-case-studies"
        className="scroll-mt-28 bg-[#101010] px-5 py-20 md:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <p className="mb-3 text-xs font-bold tracking-[0.3em] text-yellow-400">
            DIGITAL MARKETING & BRAND GROWTH
          </p>

          <h2 className="text-3xl font-black md:text-5xl">
            MARKETING CASE STUDIES.
          </h2>

          <p className="mt-5 max-w-2xl leading-7 text-gray-400">
            Explore marketing-focused brand showcases, campaign services and
            creative promotional work.
          </p>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {marketingProjects.map((project) => (
              <ProjectCard key={project.number} project={project} />
            ))}
          </div>

          <p className="mt-8 text-xs leading-6 text-gray-500">
            Note: These are project showcase entries, not verified performance
            case studies. Actual campaign data, results and client-approved work
            samples should be added before publishing performance claims.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 py-24">
        <div className="mx-auto max-w-7xl rounded-3xl border border-yellow-500/20 bg-gradient-to-br from-[#211b08] to-[#101010] px-7 py-16 text-center md:px-16">
          <p className="mb-4 text-xs font-bold tracking-[0.3em] text-yellow-400">
            HAVE A PROJECT IN MIND?
          </p>

          <h2 className="text-3xl font-black md:text-5xl">
            LET'S BUILD SOMETHING
            <span className="block text-yellow-400">GREAT TOGETHER.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-gray-400">
            Let's discuss your business goals and create the right digital
            solution for your brand.
          </p>

          <a
            href="/contact"
            className="mt-9 inline-block rounded-md bg-yellow-400 px-8 py-4 text-sm font-black text-black transition hover:bg-white"
          >
            DISCUSS YOUR PROJECT ↗
          </a>
        </div>
      </section>
    </main>
  );
}

export default Projects;
