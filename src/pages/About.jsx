const companyValues = [
  {
    number: "01",
    title: "Our Vision",
    description:
      "To become a trusted digital growth partner for businesses by creating innovative technology and marketing solutions.",
  },
  {
    number: "02",
    title: "Our Mission",
    description:
      "To help businesses build a powerful online presence through professional websites, strategic marketing and smart technology.",
  },
  {
    number: "03",
    title: "Our Commitment",
    description:
      "To deliver creative solutions, transparent communication and dedicated support that help businesses move forward.",
  },
];

const strengths = [
  {
    number: "01",
    title: "Complete Digital Solutions",
    description:
      "Website development, SEO, Google Ads, Meta Ads and creative solutions under one roof.",
  },
  {
    number: "02",
    title: "Business-Focused Strategy",
    description:
      "Digital strategies designed around your business goals, audience and growth requirements.",
  },
  {
    number: "03",
    title: "Technology & Innovation",
    description:
      "Modern websites, applications, automation and smart business technology solutions.",
  },
  {
    number: "04",
    title: "Learning & Development",
    description:
      "Practical digital marketing and technology training, internship and career development opportunities.",
  },
];

const expertise = [
  "Website Design & Development",
  "Search Engine Optimization",
  "Google Ads & Meta Ads",
  "Social Media Marketing",
  "Shopify & eCommerce Development",
  "Mobile App Development",
  "Creative Branding & Video Editing",
  "Smart Business Software Solutions",
];

function About() {
  return (
    <main className="overflow-hidden bg-[#080808] text-white">
      {/* ABOUT HERO */}
      <section className="relative px-5 py-28 md:px-10 md:py-36">
        <div className="absolute left-0 top-10 h-80 w-80 rounded-full bg-[#ffc900]/10 blur-[120px]" />
        <div className="absolute right-0 top-20 h-80 w-80 rounded-full bg-red-600/10 blur-[120px]" />

        <div className="relative mx-auto max-w-6xl text-center">
          <p className="mb-6 text-sm font-bold uppercase tracking-[0.35em] text-[#ffc900]">
            Get to Know Us
          </p>

          <h1 className="text-4xl font-black leading-tight md:text-7xl">
            WE ARE
            <span className="block text-[#ffc900]">PR DIGITAL.</span>
          </h1>

          <p className="mx-auto mt-7 max-w-3xl text-base leading-8 text-gray-400 md:text-lg">
            We help businesses build, grow and strengthen their digital presence
            through professional website development, digital marketing,
            creative solutions and smart technology.
          </p>

          <a
            href="/agency"
            className="mt-10 inline-block rounded-lg bg-[#ffc900] px-8 py-4 font-bold text-black transition hover:bg-white"
          >
            Explore Our Services ↗
          </a>
        </div>
      </section>

      {/* SPARSH VENTURES — PARENT BRAND */}

      <section className="relative isolate overflow-hidden bg-[#08090d] px-3 py-16 text-white sm:px-5 sm:py-20 md:px-10 md:py-28">
        {/* Premium Background Effects */}
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(255,201,0,0.07),transparent_55%)]" />
        <div className="pointer-events-none absolute -left-32 top-20 -z-10 h-72 w-72 rounded-full bg-[#c91d25]/15 blur-[110px]" />
        <div className="pointer-events-none absolute -right-32 bottom-10 -z-10 h-72 w-72 rounded-full bg-[#12c8f5]/15 blur-[110px]" />

        <div className="relative mx-auto max-w-7xl">
          {/* Heading */}
          <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-14 md:mb-16">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#ffc900]/25 bg-[#ffc900]/5 px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.25em] text-[#f4d36b] sm:text-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-[#ffc900]" />A Group
              of Digital Businesses
            </span>

            <h2 className="mt-5 text-3xl font-black tracking-tight sm:text-4xl md:text-6xl">
              SPARSH{" "}
              <span className="bg-gradient-to-r from-[#ffc900] to-[#e8a83e] bg-clip-text text-transparent">
                VENTURES
              </span>
            </h2>

            <p className="mt-4 text-sm leading-6 text-gray-400 sm:text-base md:text-xl">
              Building Brands. Creating Digital Growth.
            </p>

            <div className="mx-auto mt-6 h-1 w-16 rounded-full bg-gradient-to-r from-[#ffc900] to-[#e8a83e]" />
          </div>

          {/* Company Cards - Side by Side on Mobile & Desktop */}
          <div className="grid grid-cols-2 items-stretch gap-3 sm:gap-5 lg:gap-7">
            {/* PR DIGITAL */}
            <article className="group relative flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[#c91d25]/50 bg-[#101014] p-3 shadow-[0_12px_35px_rgba(201,29,37,0.10)] transition-all duration-500 hover:-translate-y-2 hover:border-[#ffc900]/60 hover:shadow-[0_20px_50px_rgba(201,29,37,0.20)] sm:rounded-3xl sm:p-5 md:p-8 lg:p-10">
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#c91d25] via-[#ffc900] to-[#c91d25]" />

              <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#c91d25]/10 blur-3xl transition duration-500 group-hover:bg-[#ffc900]/15" />

              <div className="relative flex flex-1 flex-col items-center text-center">
                {/* Logo */}
                <div className="mb-3 flex h-14 w-14 items-center justify-center overflow-hidden rounded-xl border border-[#ffc900]/20 bg-black shadow-[0_0_20px_rgba(255,201,0,0.08)] transition duration-500 group-hover:scale-105 sm:mb-5 sm:h-20 sm:w-20 sm:rounded-2xl md:h-24 md:w-24">
                  <img
                    src="/images/pr-digital-logo.webp"
                    alt="PR Digital Marketing Agency Logo"
                    className="h-full w-full object-contain p-1.5 sm:p-2"
                  />
                </div>

                <p className="text-[8px] font-extrabold uppercase leading-relaxed tracking-[0.12em] text-[#ffc900] sm:text-[10px] sm:tracking-[0.18em] md:text-xs">
                  Digital Marketing Agency & Academy
                </p>

                <h3 className="mt-2 text-sm font-black leading-tight text-white sm:mt-3 sm:text-xl md:text-3xl">
                  PR Digital Marketing
                </h3>

                {/* Google Ranking Badge */}
                <span className="mt-3 inline-flex items-center gap-1 rounded-full border border-[#ffc900]/25 bg-[#ffc900]/10 px-2 py-1 text-[8px] font-bold text-[#f4d36b] sm:mt-4 sm:gap-2 sm:px-3 sm:py-1.5 sm:text-xs">
                  <span className="text-[#ffc900]">★</span>
                  Google Ranked #1
                </span>

                <p className="mt-3 text-[9px] leading-4 text-gray-400 sm:mt-5 sm:text-xs sm:leading-6 md:text-sm">
                  Digital Marketing · SEO · Social Media · Performance Ads ·
                  Website Development
                </p>

                {/* Buttons */}
                <div className="mt-auto flex w-full flex-col gap-2 pt-5 sm:pt-7">
                  <a
                    href="https://www.prdigitalmarketing.com"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-8 items-center justify-center gap-1 rounded-lg bg-gradient-to-r from-[#c91d25] to-[#9f111b] px-2 py-2 text-[9px] font-extrabold text-white shadow-[0_5px_20px_rgba(201,29,37,0.25)] transition hover:brightness-110 sm:min-h-10 sm:gap-2 sm:rounded-xl sm:px-4 sm:text-xs md:text-sm"
                  >
                    Visit Website <span>↗</span>
                  </a>

                  <a
                    href="/agency"
                    className="inline-flex min-h-8 items-center justify-center gap-1 rounded-lg border border-[#ffc900]/30 bg-[#ffc900]/5 px-2 py-2 text-[9px] font-bold text-[#f4d36b] transition hover:bg-[#ffc900]/10 sm:min-h-10 sm:gap-2 sm:rounded-xl sm:px-4 sm:text-xs md:text-sm"
                  >
                    Explore Agency <span>↗</span>
                  </a>
                </div>
              </div>
            </article>

            {/* SPARSH WEBTECH */}
            <article className="group relative flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[#174b86]/60 bg-[#0d1119] p-3 shadow-[0_12px_35px_rgba(18,200,245,0.08)] transition-all duration-500 hover:-translate-y-2 hover:border-[#12c8f5]/70 hover:shadow-[0_20px_50px_rgba(18,200,245,0.18)] sm:rounded-3xl sm:p-5 md:p-8 lg:p-10">
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#174b86] via-[#12c8f5] to-[#174b86]" />

              <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#12c8f5]/10 blur-3xl transition duration-500 group-hover:bg-[#174b86]/20" />

              <div className="relative flex flex-1 flex-col items-center text-center">
                {/* Logo */}
                <div className="mb-3 flex h-14 w-14 items-center justify-center overflow-hidden rounded-xl border border-[#12c8f5]/20 bg-gradient-to-br from-[#eaf3ff] to-[#f5f9ff] shadow-[0_0_20px_rgba(18,200,245,0.08)] transition duration-500 group-hover:scale-105 sm:mb-5 sm:h-20 sm:w-20 sm:rounded-2xl md:h-24 md:w-24">
                  <img
                    src="/images/SPARSH-KHARYA-Digital-Marketer logo.webp"
                    alt="Sparsh WebTech Logo"
                    className="h-full w-full object-contain p-1.5 sm:p-2"
                  />
                </div>

                <p className="text-[8px] font-extrabold uppercase leading-relaxed tracking-[0.12em] text-[#12c8f5] sm:text-[10px] sm:tracking-[0.18em] md:text-xs">
                  IT & Web Design Company
                </p>

                <h3 className="mt-2 text-sm font-black leading-tight text-white sm:mt-3 sm:text-xl md:text-3xl">
                  Sparsh WebTech
                </h3>

                {/* Google Ranking Badge */}
                <span className="mt-3 inline-flex items-center gap-1 rounded-full border border-[#12c8f5]/20 bg-[#12c8f5]/10 px-2 py-1 text-[8px] font-bold text-[#8beaff] sm:mt-4 sm:gap-2 sm:px-3 sm:py-1.5 sm:text-xs">
                  <span className="text-[#12c8f5]">★</span>
                  Google Ranked #1
                </span>

                <p className="mt-3 text-[9px] leading-4 text-gray-400 sm:mt-5 sm:text-xs sm:leading-6 md:text-sm">
                  Web Design · Development · eCommerce · Shopify · IT Solutions
                </p>

                {/* Buttons */}
                <div className="mt-auto flex w-full flex-col gap-2 pt-5 sm:pt-7">
                  <a
                    href="https://sparshwebtech.com"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-8 items-center justify-center gap-1 rounded-lg bg-gradient-to-r from-[#174b86] to-[#075acb] px-2 py-2 text-[9px] font-extrabold text-white shadow-[0_5px_20px_rgba(18,200,245,0.15)] transition hover:brightness-110 sm:min-h-10 sm:gap-2 sm:rounded-xl sm:px-4 sm:text-xs md:text-sm"
                  >
                    Visit Website <span>↗</span>
                  </a>

                  <a
                    href="/contact"
                    className="inline-flex min-h-8 items-center justify-center gap-1 rounded-lg border border-[#12c8f5]/30 bg-[#12c8f5]/5 px-2 py-2 text-[9px] font-bold text-[#8beaff] transition hover:bg-[#12c8f5]/10 sm:min-h-10 sm:gap-2 sm:rounded-xl sm:px-4 sm:text-xs md:text-sm"
                  >
                    Explore WebTech <span>↗</span>
                  </a>
                </div>
              </div>
            </article>
          </div>

          {/* Footer Tagline */}
          <p className="mt-8 text-center text-[9px] font-bold uppercase tracking-[0.12em] text-gray-500 sm:mt-10 sm:text-xs sm:tracking-[0.2em] md:text-sm">
            Two Companies. One Vision. Infinite Possibilities.
          </p>
        </div>
      </section>

      {/* COMPANY INTRODUCTION */}
      <section className="bg-[#101010] px-5 py-24 md:px-10">
        <div className="mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2">
          <div>
            <p className="mb-5 text-sm font-bold uppercase tracking-[0.3em] text-[#ffc900]">
              Who We Are
            </p>

            <h2 className="text-3xl font-black leading-tight md:text-5xl">
              YOUR DIGITAL
              <span className="block text-[#ffc900]">GROWTH PARTNER.</span>
            </h2>

            <p className="mt-7 leading-8 text-gray-400">
              PR Digital Marketing Agency & Academy is focused on helping
              businesses establish a strong digital identity. We bring together
              website development, digital marketing, creative communication and
              technology solutions.
            </p>

            <p className="mt-5 leading-8 text-gray-400">
              From building professional websites to creating digital marketing
              strategies and providing practical training, our focus is on
              making digital growth more accessible for businesses and aspiring
              professionals.
            </p>

            <p className="mt-6 font-bold text-[#ffc900]">
              DIGITAL GROWTH. REAL RESULTS.
            </p>
          </div>

          <div className="rounded-3xl border border-[#ffc900]/30 bg-gradient-to-br from-[#241e09] to-[#111111] p-8 md:p-12">
            <p className="text-sm font-bold tracking-widest text-[#ffc900]">
              PR DIGITAL
            </p>

            <h3 className="mt-5 text-3xl font-black md:text-4xl">
              YOUR VISION.
              <span className="block text-[#ffc900]">OUR STRATEGY.</span>
              YOUR GROWTH.
            </h3>

            <div className="mt-9 space-y-4">
              {[
                "Digital Marketing Solutions",
                "Professional Website Development",
                "Creative & Branding Services",
                "Smart Business Technology",
                "Training & Career Development",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 border-b border-white/10 pb-4 text-sm text-gray-300"
                >
                  <span className="font-bold text-[#ffc900]">✓</span>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* VISION MISSION VALUES */}
      <section className="px-5 py-24 md:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 text-center">
            <p className="mb-5 text-sm font-bold uppercase tracking-[0.3em] text-[#ffc900]">
              What Drives Us
            </p>

            <h2 className="text-3xl font-black md:text-5xl">
              OUR PURPOSE.
              <span className="block text-[#ffc900]">OUR VALUES.</span>
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {companyValues.map((item) => (
              <div
                key={item.number}
                className="group rounded-2xl border border-white/10 bg-[#111111] p-8 transition duration-300 hover:-translate-y-2 hover:border-[#ffc900]/60 hover:bg-[#19160b]"
              >
                <span className="text-4xl font-black text-[#ffc900]">
                  {item.number}
                </span>

                <h3 className="mt-7 text-2xl font-bold transition group-hover:text-[#ffc900]">
                  {item.title}
                </h3>

                <p className="mt-5 leading-7 text-gray-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-[#101010] px-5 py-24 md:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 text-center">
            <p className="mb-5 text-sm font-bold uppercase tracking-[0.3em] text-[#ffc900]">
              Why PR Digital
            </p>

            <h2 className="text-3xl font-black md:text-5xl">
              MORE THAN AGENCY.
              <span className="block text-[#ffc900]">YOUR GROWTH PARTNER.</span>
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {strengths.map((item) => (
              <div
                key={item.number}
                className="rounded-2xl border border-white/10 bg-[#080808] p-8 transition hover:border-[#ffc900]/60 hover:bg-[#19160b]"
              >
                <div className="flex items-start gap-5">
                  <span className="text-3xl font-black text-[#ffc900]">
                    {item.number}
                  </span>

                  <div>
                    <h3 className="text-xl font-bold">{item.title}</h3>

                    <p className="mt-4 leading-7 text-gray-400">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OUR EXPERTISE */}
      <section className="px-5 py-24 md:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="mb-5 text-sm font-bold uppercase tracking-[0.3em] text-[#ffc900]">
              What We Do Best
            </p>

            <h2 className="text-3xl font-black md:text-5xl">
              OUR AREAS OF
              <span className="block text-[#ffc900]">EXPERTISE.</span>
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {expertise.map((item, index) => (
              <div
                key={item}
                className="rounded-xl border border-white/10 bg-[#111111] p-6 transition hover:border-[#ffc900]/60 hover:bg-[#19160b]"
              >
                <span className="mb-5 block text-2xl font-black text-[#ffc900]">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <h3 className="font-bold leading-6">{item}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT CTA */}
      <section className="px-5 py-24 md:px-10">
        <div className="mx-auto max-w-6xl rounded-3xl border border-[#ffc900]/30 bg-gradient-to-br from-[#241e09] to-[#101010] px-6 py-16 text-center md:px-16">
          <p className="mb-5 text-sm font-bold uppercase tracking-[0.3em] text-[#ffc900]">
            Let's Build Something Great
          </p>

          <h2 className="text-3xl font-black leading-tight md:text-5xl">
            LET'S GROW YOUR
            <span className="block text-[#ffc900]">BUSINESS TOGETHER.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-7 text-gray-400">
            Have a business idea or looking for digital growth? Let's discuss
            how PR Digital can support your next step.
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

export default About;
