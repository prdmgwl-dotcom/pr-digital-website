const projects = [
  {
    number: "01",
    category: "WEBSITE DEVELOPMENT",
    title: "Business Website",
    description:
      "Modern and professional website experiences built for growing brands.",
    type: "WEBSITE",
    theme: "from-blue-950 via-slate-900 to-black",
    accent: "text-cyan-400",
    tags: ["UI/UX Design", "Responsive"],
  },
  {
    number: "02",
    category: "ECOMMERCE DEVELOPMENT",
    title: "Online Shopping Store",
    description:
      "Powerful eCommerce experiences designed to turn visitors into customers.",
    type: "eCOMMERCE",
    theme: "from-purple-950 via-slate-900 to-black",
    accent: "text-purple-400",
    tags: ["Shopify", "Online Store"],
  },
  {
    number: "03",
    category: "DIGITAL MARKETING",
    title: "Social Media Campaign",
    description:
      "Creative social media campaigns that build brand awareness and engagement.",
    type: "SOCIAL MEDIA",
    theme: "from-red-950 via-zinc-900 to-black",
    accent: "text-red-400",
    tags: ["Instagram", "Facebook"],
  },
  {
    number: "04",
    category: "PERFORMANCE MARKETING",
    title: "Lead Generation Campaign",
    description:
      "Targeted advertising strategies focused on generating business enquiries.",
    type: "AD CAMPAIGN",
    theme: "from-amber-950 via-zinc-900 to-black",
    accent: "text-yellow-400",
    tags: ["Google Ads", "Meta Ads"],
  },
  {
    number: "05",
    category: "BRANDING & CREATIVE",
    title: "Brand Identity Design",
    description:
      "Creative brand visuals that communicate identity and build recognition.",
    type: "BRANDING",
    theme: "from-pink-950 via-zinc-900 to-black",
    accent: "text-pink-400",
    tags: ["Graphics", "Creative"],
  },
  {
    number: "06",
    category: "SOFTWARE SOLUTIONS",
    title: "Business Management System",
    description:
      "Smart digital systems designed to simplify everyday business operations.",
    type: "SOFTWARE",
    theme: "from-emerald-950 via-slate-900 to-black",
    accent: "text-emerald-400",
    tags: ["ERP", "Automation"],
  },
];

function Portfolio() {
  return (
    <section className="relative overflow-hidden bg-[#0b0b0b] px-5 py-20 text-white md:py-28">
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-0 top-40 h-80 w-80 rounded-full bg-red-500/5 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-yellow-500/10 blur-[120px]" />

      <div className="relative mx-auto max-w-[1300px]">
        {/* Heading */}
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full border border-yellow-500/30 bg-yellow-400/5 px-4 py-2 text-[10px] font-bold tracking-[3px] text-yellow-400">
              OUR CREATIVE WORK
            </span>

            <h2 className="mt-6 text-4xl font-black leading-tight md:text-5xl">
              PROJECTS THAT
              <span className="text-yellow-400"> INSPIRE.</span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-gray-400 md:text-base">
              Explore our range of digital solutions, creative work and
              technology projects designed to help businesses grow.
            </p>
          </div>

          <a
            href="/projects"
            className="inline-flex w-fit items-center gap-3 rounded-md border border-yellow-500/40 px-6 py-4 text-xs font-bold text-yellow-400 transition hover:bg-yellow-400 hover:text-black"
          >
            VIEW ALL PROJECTS
            <span>↗</span>
          </a>
        </div>

        {/* Project Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <a
              key={project.number}
              href="/contact"
              className="group overflow-hidden rounded-xl border border-white/10 bg-[#111111] transition duration-300 hover:-translate-y-2 hover:border-yellow-400/50"
            >
              {/* Project Preview */}
              <div
                className={`relative flex h-64 items-center justify-center overflow-hidden bg-gradient-to-br ${project.theme} p-6`}
              >
                <div className="absolute inset-4 rounded-xl border border-white/10" />

                <div className="relative w-full max-w-[270px] rounded-xl border border-white/20 bg-black/50 p-5 shadow-2xl backdrop-blur-sm transition duration-500 group-hover:scale-105">
                  <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-3">
                    <span
                      className={`text-[10px] font-black tracking-widest ${project.accent}`}
                    >
                      PR DIGITAL
                    </span>
                    <span className="text-xs text-gray-500">↗</span>
                  </div>

                  <p className="text-[9px] tracking-[3px] text-gray-400">
                    {project.type}
                  </p>

                  <h3 className={`mt-3 text-2xl font-black ${project.accent}`}>
                    {project.title}
                  </h3>

                  <div className="mt-5 flex gap-2">
                    <span className="h-2 w-16 rounded-full bg-white/30" />
                    <span className="h-2 w-10 rounded-full bg-white/10" />
                    <span className="h-2 w-7 rounded-full bg-white/10" />
                  </div>
                </div>

                <span className="absolute right-6 top-6 text-sm font-bold text-white/50">
                  {project.number}
                </span>

                <span className="absolute bottom-5 right-6 flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-black/30 text-white transition group-hover:border-yellow-400 group-hover:bg-yellow-400 group-hover:text-black">
                  ↗
                </span>
              </div>

              {/* Project Details */}
              <div className="p-6">
                <p
                  className={`text-[10px] font-bold tracking-[2px] ${project.accent}`}
                >
                  {project.category}
                </p>

                <h3 className="mt-3 text-xl font-bold transition group-hover:text-yellow-400">
                  {project.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-400">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 px-3 py-1.5 text-[10px] text-gray-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 rounded-xl border border-yellow-500/20 bg-yellow-400/[0.05] p-8 text-center md:p-12">
          <h3 className="text-2xl font-black md:text-3xl">
            HAVE A PROJECT IN MIND?
          </h3>

          <p className="mt-4 text-sm text-gray-400">
            Let's turn your ideas into powerful digital experiences.
          </p>

          <a
            href="/contact"
            className="mt-7 inline-block rounded-md bg-yellow-400 px-8 py-4 text-xs font-black text-black transition hover:-translate-y-1 hover:bg-yellow-300"
          >
            START YOUR PROJECT ↗
          </a>
        </div>
      </div>
    </section>
  );
}

export default Portfolio;
