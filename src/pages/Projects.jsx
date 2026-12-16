import { Link, useLocation } from "react-router-dom";

const projects = [
  {
    number: "01",
    category: "FOOD & RESTAURANT",
    title: "Karnataka Cafe",
    description:
      "Restaurant brand ke liye digital presence, social media creatives aur online visibility solutions.",
    services: ["Social Media", "Creative Design", "Digital Marketing"],
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=90",
    imageAlt: "Restaurant branding and cafe experience",
    type: "marketing",
  },
  {
    number: "02",
    category: "EDUCATION",
    title: "Parth IAS Academy",
    description:
      "Education brand ki online visibility aur student-focused digital marketing.",
    services: ["Digital Marketing", "SEO", "Social Media"],
    image:
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1400&q=90",
    imageAlt: "Education and academy campus",
    type: "marketing",
  },
  {
    number: "03",
    category: "REAL ESTATE",
    title: "Real Estate Projects",
    description:
      "Property promotion ke liye creative campaigns, digital branding aur lead generation solutions.",
    services: ["Meta Ads", "Lead Generation", "Creative Design"],
    image:
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1400&q=90",
    imageAlt: "Real estate property development",
    type: "marketing",
  },
  {
    number: "04",
    category: "SOLAR ENERGY",
    title: "Maa Bhawani Green Field Solar",
    description:
      "Solar energy brand ke liye digital promotion aur customer enquiry campaigns.",
    services: ["Social Media", "Meta Ads", "Branding"],
    image:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1400&q=90",
    imageAlt: "Solar panels and renewable energy",
    type: "marketing",
  },
  {
    number: "05",
    category: "WEB DEVELOPMENT",
    title: "Sparsh WebTech",
    description:
      "Website development, eCommerce solutions aur technology-focused digital presence.",
    services: ["Website Design", "Development", "SEO"],
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=90",
    imageAlt: "Website design and development workspace",
    type: "website",
  },
  {
    number: "06",
    category: "FOOD & RETAIL",
    title: "Taste of Town",
    description:
      "Food brand ke liye social media content, promotional creatives aur local visibility.",
    services: ["Social Media", "Local SEO", "Creative Design"],
    image:
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1400&q=90",
    imageAlt: "Food business and restaurant experience",
    type: "marketing",
  },
];

const ecommerceShowcase = [
  {
    number: "01",
    category: "ONLINE STORE",
    title: "eCommerce Store Experience",
    description:
      "Modern online store design, product presentation, shopping experience aur conversion-focused layouts.",
    services: ["Online Store", "Product Pages", "Responsive Design"],
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1400&q=90",
    imageAlt: "Online shopping and ecommerce experience",
    type: "showcase",
  },
  {
    number: "02",
    category: "SHOPIFY DESIGN",
    title: "Shopify Store Design",
    description:
      "Professional Shopify storefront layouts with product collections and mobile-friendly shopping.",
    services: ["Shopify", "Store Design", "Product Collections"],
    image:
      "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&w=1400&q=90",
    imageAlt: "Ecommerce shopping experience",
    type: "showcase",
  },
  {
    number: "03",
    category: "DIGITAL COMMERCE",
    title: "Online Shopping Interface",
    description:
      "Clean product discovery, intuitive navigation and a seamless digital shopping interface.",
    services: ["UI/UX", "Product Listing", "Mobile Experience"],
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1400&q=90",
    imageAlt: "Product shopping interface",
    type: "showcase",
  },
];

const pageContent = {
  "/projects": {
    eyebrow: "OUR WORK / OUR PORTFOLIO",
    title: "IDEAS INTO",
    highlight: "IMPACTFUL WORK.",
    description:
      "Explore our project showcase across digital marketing, branding, website development and business growth solutions.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1600&q=90",
    imageAlt: "Digital projects and business analytics",
    sectionTitle: "ALL PROJECTS",
    sectionDescription:
      "Creative thinking, strategic execution and digital solutions designed to support business growth.",
  },

  "/projects/website-portfolio": {
    eyebrow: "WEB DESIGN / DEVELOPMENT",
    title: "WEBSITES THAT",
    highlight: "BUILD YOUR BRAND.",
    description:
      "Explore website design, custom development and digital experiences created for modern businesses.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1600&q=90",
    imageAlt: "Website development and coding workspace",
    sectionTitle: "WEBSITE PORTFOLIO",
    sectionDescription:
      "Explore our website development and technology-focused project showcase.",
  },

  "/projects/ecommerce": {
    eyebrow: "ONLINE STORE / DIGITAL COMMERCE",
    title: "SELL SMARTER.",
    highlight: "GROW ONLINE.",
    description:
      "Discover modern eCommerce experiences, Shopify storefront concepts and online shopping solutions.",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1600&q=90",
    imageAlt: "Modern ecommerce and online shopping",
    sectionTitle: "ECOMMERCE SHOWCASE",
    sectionDescription:
      "Explore online store design, product presentation and digital commerce experiences.",
  },

  "/projects/marketing-case-studies": {
    eyebrow: "DIGITAL MARKETING / BRAND GROWTH",
    title: "BRANDS INTO",
    highlight: "GROWTH STORIES.",
    description:
      "Explore brand showcases, creative campaigns, social media marketing and digital promotional work.",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1600&q=90",
    imageAlt: "Marketing strategy and team collaboration",
    sectionTitle: "MARKETING CASE STUDIES",
    sectionDescription:
      "Explore marketing-focused brand showcases, campaign services and creative promotional work.",
  },
};

// PROJECT CARD
function ProjectCard({ project }) {
  return (
    <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#111111] transition-all duration-500 hover:-translate-y-2 hover:border-yellow-500/50 hover:shadow-[0_20px_60px_rgba(0,0,0,0.4)]">
      {/* FULL WIDTH PROJECT IMAGE */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#1a1a1a]">
        <img
          src={project.image}
          alt={project.imageAlt}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

        <span className="absolute left-5 top-5 rounded-full border border-yellow-400/50 bg-black/75 px-4 py-2 text-[10px] font-black tracking-wider text-yellow-400 backdrop-blur-md">
          {project.category}
        </span>

        <span className="absolute bottom-5 right-5 text-5xl font-black text-white/50">
          {project.number}
        </span>
      </div>

      {/* PROJECT DETAILS */}
      <div className="flex flex-1 flex-col p-6 sm:p-7 lg:p-8">
        <div className="mb-5 flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-yellow-400">
            Selected Project
          </span>

          <span className="h-1 w-12 rounded-full bg-yellow-400 transition-all duration-500 group-hover:w-20" />
        </div>

        <h3 className="text-xl font-black leading-tight text-white transition group-hover:text-yellow-400 sm:text-2xl">
          {project.title}
        </h3>

        <p className="mt-4 flex-1 text-sm leading-7 text-gray-400">
          {project.description}
        </p>

        {/* SERVICES */}
        <div className="mt-6 flex flex-wrap gap-2">
          {project.services.map((service) => (
            <span
              key={service}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-[10px] font-semibold text-gray-300 transition hover:border-yellow-400/40 hover:text-yellow-400"
            >
              {service}
            </span>
          ))}
        </div>

        {/* BOTTOM LINE */}
        <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-5">
          <span className="text-xs font-bold text-yellow-400">
            Explore Project
          </span>

          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-yellow-400/40 text-yellow-400 transition duration-300 group-hover:bg-yellow-400 group-hover:text-black">
            ↗
          </span>
        </div>
      </div>
    </article>
  );
}

// PROJECTS PAGE
function Projects() {
  const { pathname } = useLocation();

  const currentPage = pageContent[pathname] || pageContent["/projects"];

  const visibleProjects =
    pathname === "/projects/website-portfolio"
      ? projects.filter((project) => project.type === "website")
      : pathname === "/projects/ecommerce"
        ? ecommerceShowcase
        : pathname === "/projects/marketing-case-studies"
          ? projects.filter((project) => project.type === "marketing")
          : projects;

  const isEcommerce = pathname === "/projects/ecommerce";

  return (
    <main className="min-h-screen w-full overflow-hidden bg-[#080808] text-white">
      {/* HERO SECTION */}
      <section className="relative w-full border-b border-white/10 px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <div className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-yellow-500/10 blur-[120px]" />

        <div className="relative mx-auto grid w-full max-w-[1600px] items-center gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-24">
          {/* HERO TEXT */}
          <div className="min-w-0">
            <p className="mb-5 text-xs font-black tracking-[0.25em] text-yellow-400 sm:tracking-[0.35em]">
              {currentPage.eyebrow}
            </p>

            <h1 className="text-4xl font-black leading-tight sm:text-5xl md:text-6xl xl:text-7xl">
              {currentPage.title}
              <span className="block text-yellow-400">
                {currentPage.highlight}
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-gray-400 md:text-lg">
              {currentPage.description}
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#project-gallery"
                className="rounded-lg bg-yellow-400 px-6 py-4 text-sm font-black text-black transition hover:-translate-y-1 hover:bg-white sm:px-7"
              >
                EXPLORE PROJECTS ↘
              </a>

              <Link
                to="/contact"
                className="rounded-lg border border-white/20 px-6 py-4 text-sm font-bold transition hover:border-yellow-400 hover:text-yellow-400 sm:px-7"
              >
                START A PROJECT ↗
              </Link>
            </div>
          </div>

          {/* HERO IMAGE */}
          <div className="relative mx-auto w-full min-w-0">
            <div className="absolute -inset-3 rounded-[28px] border border-yellow-500/20" />

            <div className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl border border-yellow-500/30 bg-[#111111] shadow-2xl">
              <img
                src={currentPage.image}
                alt={currentPage.imageAlt}
                className="absolute inset-0 h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

              <div className="absolute bottom-5 left-5 right-5 rounded-xl border border-yellow-500/20 bg-black/75 p-4 backdrop-blur-md sm:bottom-7 sm:left-7 sm:right-7 sm:p-6">
                <p className="text-[10px] font-bold tracking-[0.25em] text-yellow-400">
                  PR DIGITAL
                </p>

                <h2 className="mt-2 text-lg font-black sm:text-2xl">
                  Creative. Strategic. Digital.
                </h2>

                <p className="mt-1 text-xs text-gray-300 sm:text-sm">
                  Digital solutions designed for business growth.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECT GALLERY */}
      <section
        id="project-gallery"
        className="scroll-mt-24 w-full px-4 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
      >
        <div className="mx-auto w-full max-w-[1600px]">
          {/* SECTION HEADING */}
          <div className="mb-12 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <p className="mb-3 text-xs font-bold tracking-[0.3em] text-yellow-400">
                SELECTED WORK
              </p>

              <h2 className="text-3xl font-black sm:text-4xl md:text-5xl">
                {currentPage.sectionTitle}
                <span className="text-yellow-400">.</span>
              </h2>
            </div>

            <p className="max-w-lg text-sm leading-7 text-gray-400 lg:text-right">
              {currentPage.sectionDescription}
            </p>
          </div>

          {/* ECOMMERCE NOTE */}
          {isEcommerce && (
            <div className="mb-8 rounded-2xl border border-yellow-500/20 bg-yellow-500/5 p-5 text-sm leading-7 text-gray-400 sm:p-6">
              <span className="font-bold text-yellow-400">
                Visual showcase:
              </span>{" "}
              These images illustrate eCommerce design and service capabilities.
              They are not presented as verified completed client projects.
            </div>
          )}

          {/* FULL WIDTH RESPONSIVE GRID */}
          {visibleProjects.length > 0 ? (
            <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3 xl:gap-8">
              {visibleProjects.map((project) => (
                <ProjectCard key={project.number} project={project} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-white/10 bg-[#111111] p-10 text-center">
              <h3 className="text-xl font-bold">
                Website projects coming soon
              </h3>

              <p className="mt-3 text-sm leading-7 text-gray-400">
                More website portfolio examples will be added here.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* CATEGORY NAVIGATION */}
      <section className="w-full border-y border-white/10 bg-[#101010] px-5 py-16 sm:px-8 lg:px-12">
        <div className="mx-auto w-full max-w-[1600px]">
          <p className="mb-7 text-xs font-bold tracking-[0.3em] text-yellow-400">
            EXPLORE MORE
          </p>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[
              {
                title: "All Projects",
                path: "/projects",
              },
              {
                title: "Website Portfolio",
                path: "/projects/website-portfolio",
              },
              {
                title: "eCommerce Projects",
                path: "/projects/ecommerce",
              },
              {
                title: "Marketing Case Studies",
                path: "/projects/marketing-case-studies",
              },
            ].map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`rounded-2xl border p-6 text-sm font-bold transition duration-300 hover:-translate-y-1 hover:border-yellow-400 hover:text-yellow-400 ${
                  pathname === item.path
                    ? "border-yellow-400/50 bg-yellow-400/10 text-yellow-400"
                    : "border-white/10 bg-[#080808] text-white"
                }`}
              >
                {item.title}
                <span className="float-right">↗</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="w-full px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
        <div className="mx-auto w-full max-w-[1600px] rounded-3xl border border-yellow-500/20 bg-gradient-to-br from-[#211b08] to-[#101010] px-6 py-14 text-center sm:px-12 md:py-16">
          <p className="mb-4 text-xs font-bold tracking-[0.3em] text-yellow-400">
            HAVE A PROJECT IN MIND?
          </p>

          <h2 className="text-3xl font-black sm:text-4xl md:text-5xl">
            LET'S BUILD SOMETHING
            <span className="block text-yellow-400">GREAT TOGETHER.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-gray-400">
            Let's discuss your business goals and create the right digital
            solution for your brand.
          </p>

          <Link
            to="/contact"
            className="mt-9 inline-block rounded-lg bg-yellow-400 px-8 py-4 text-sm font-black text-black transition hover:-translate-y-1 hover:bg-white"
          >
            DISCUSS YOUR PROJECT ↗
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Projects;
