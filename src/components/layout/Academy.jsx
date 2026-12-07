const programs = [
  {
    number: "01",
    icon: "◈",
    title: "Digital Marketing Course",
    description:
      "Learn digital marketing fundamentals, campaign planning, audience targeting and online business growth.",
    tags: ["Digital Marketing", "Strategy"],
  },
  {
    number: "02",
    icon: "⌕",
    title: "SEO Training",
    description:
      "Understand keyword research, on-page SEO, technical SEO and local search optimization.",
    tags: ["SEO", "Google Ranking"],
  },
  {
    number: "03",
    icon: "⌘",
    title: "Website Development",
    description:
      "Learn how to build professional, responsive websites using modern web technologies.",
    tags: ["Web Design", "Development"],
  },
  {
    number: "04",
    icon: "↗",
    title: "Google & Meta Ads",
    description:
      "Learn advertising campaign setup, targeting, budget planning and performance analysis.",
    tags: ["Google Ads", "Meta Ads"],
  },
  {
    number: "05",
    icon: "▣",
    title: "Internship Programs",
    description:
      "Gain practical exposure by working on real-world digital marketing and development tasks.",
    tags: ["Practical Work", "Experience"],
  },
  {
    number: "06",
    icon: "⚡",
    title: "Freelancing & Job Assistance",
    description:
      "Build professional skills, create your portfolio and understand opportunities in the digital industry.",
    tags: ["Freelancing", "Career Guidance"],
  },
];

function Academy() {
  return (
    <section className="relative overflow-hidden bg-[#0b0b0b] px-5 py-20 text-white md:py-28">
      {/* Background Glow */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-yellow-500/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-red-500/10 blur-[120px]" />

      <div className="relative mx-auto max-w-[1300px]">
        {/* Heading */}
        <div className="mb-14 grid items-center gap-8 lg:grid-cols-2">
          <div>
            <span className="inline-block rounded-full border border-yellow-500/30 bg-yellow-400/5 px-4 py-2 text-[10px] font-bold tracking-[3px] text-yellow-400">
              PR DIGITAL ACADEMY
            </span>

            <h2 className="mt-6 text-4xl font-black leading-tight md:text-5xl">
              LEARN TODAY.
              <br />
              <span className="text-yellow-400">LEAD TOMORROW.</span>
            </h2>
          </div>

          <p className="max-w-xl text-sm leading-8 text-gray-400 lg:justify-self-end md:text-base">
            Build practical digital skills with structured learning, hands-on
            projects and career-focused training programs. Take your first step
            towards a future in the digital industry.
          </p>
        </div>

        {/* Program Cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {programs.map((program) => (
            <div
              key={program.number}
              className="group rounded-xl border border-white/10 bg-[#111111] p-7 transition duration-300 hover:-translate-y-2 hover:border-yellow-400/50 hover:bg-[#17140c]"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-14 w-14 items-center justify-center rounded-xl border border-yellow-500/20 bg-yellow-400/10 text-3xl text-yellow-400 transition group-hover:bg-yellow-400 group-hover:text-black">
                  {program.icon}
                </span>

                <span className="text-sm font-bold tracking-widest text-gray-600">
                  {program.number}
                </span>
              </div>

              <h3 className="mt-7 text-xl font-bold transition group-hover:text-yellow-400">
                {program.title}
              </h3>

              <p className="mt-4 min-h-[100px] text-sm leading-7 text-gray-400">
                {program.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {program.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 px-3 py-1.5 text-[10px] text-gray-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-5">
                <span className="text-xs font-bold tracking-wider text-yellow-400">
                  EXPLORE PROGRAM
                </span>

                <span className="text-xl text-yellow-400 transition group-hover:translate-x-2">
                  →
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Academy CTA */}
        <div className="mt-12 rounded-xl border border-yellow-500/20 bg-gradient-to-r from-yellow-400/[0.08] to-red-500/[0.05] p-8 text-center md:p-12">
          <p className="text-xs font-bold tracking-[3px] text-yellow-400">
            YOUR CAREER. YOUR FUTURE.
          </p>

          <h3 className="mt-4 text-2xl font-black md:text-3xl">
            TURN YOUR SKILLS INTO OPPORTUNITIES.
          </h3>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-400">
            Start learning practical digital skills and take the next step
            towards your professional journey.
          </p>

          <a
            href="/contact"
            className="mt-7 inline-block rounded-md bg-yellow-400 px-8 py-4 text-xs font-black text-black transition hover:-translate-y-1 hover:bg-yellow-300"
          >
            ENQUIRE ABOUT COURSES ↗
          </a>
        </div>
      </div>
    </section>
  );
}

export default Academy;
