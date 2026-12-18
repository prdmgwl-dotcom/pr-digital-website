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
      <section className="relative overflow-hidden bg-[#dfe1e6] px-5 py-20 text-[#111111] md:px-10 md:py-28">
        <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#ffc900]/12 blur-[100px]" />
        <div className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-[#123d70]/12 blur-[100px]" />

        <div className="relative mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-3xl text-center md:mb-16">
            <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.32em] text-[#9b7830] sm:text-sm">
              A Group of Digital Businesses
            </p>
            <h2 className="text-3xl font-black tracking-tight sm:text-4xl md:text-6xl">
              SPARSH <span className="text-[#b88a24]">VENTURES</span>
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-gray-600 md:text-xl md:leading-8">
              Building Brands. Creating Digital Growth.
            </p>
            <div className="mx-auto mt-6 h-1.5 w-20 rounded-full bg-gradient-to-r from-[#b88a24] to-[#f4d36b]" />
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* PR DIGITAL */}
            <article className="group relative overflow-hidden rounded-[2rem] border border-white bg-white p-6 shadow-[0_18px_55px_rgba(20,20,20,0.08)] transition duration-500 hover:-translate-y-2 hover:shadow-[0_28px_70px_rgba(20,20,20,0.14)] sm:p-9 md:p-10">
              <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#c91d25] via-[#ffc900] to-[#c91d25]" />
              <div className="flex flex-col items-center text-center">
                <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-[#fff5e8] to-[#fffaf3] ring-1 ring-[#f0dfc8] shadow-sm transition duration-500 group-hover:scale-105 sm:h-28 sm:w-28">
                  <span className="text-4xl font-black tracking-tight text-[#c51f27] sm:text-5xl">
                    <span className="text-[#e8b923]">P</span>R
                  </span>
                </div>
                <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#a27c2b]">
                  Digital Marketing Agency & Academy
                </p>
                <h3 className="mt-3 text-2xl font-black tracking-tight sm:text-3xl">
                  PR Digital Marketing
                </h3>
                <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-1.5 text-sm font-bold text-emerald-700 ring-1 ring-emerald-100">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  Google Ranked #1
                </span>
                <p className="mt-5 max-w-xl text-sm leading-7 text-gray-600 sm:text-base">
                  Digital Marketing · SEO · Social Media · Performance Ads ·
                  Website Development
                </p>
                <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:flex-row">
                  <a
                    href="https://www.prdigitalmarketing.com"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center rounded-xl bg-[#c51f27] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-red-900/10 transition hover:bg-[#a91820] focus:outline-none focus:ring-2 focus:ring-[#c51f27] focus:ring-offset-2"
                  >
                    Visit Website <span className="ml-2">↗</span>
                  </a>
                  <a
                    href="/agency"
                    className="inline-flex items-center justify-center rounded-xl border border-[#e8d9bd] bg-[#fffaf0] px-6 py-3.5 text-sm font-bold text-[#6e5017] transition hover:border-[#c49a3b] hover:bg-[#fff2d3]"
                  >
                    Explore Agency <span className="ml-2">↗</span>
                  </a>
                </div>
              </div>
            </article>

            {/* SPARSH WEBTECH */}
            <article className="group relative overflow-hidden rounded-[2rem] border border-white bg-white p-6 shadow-[0_18px_55px_rgba(20,20,20,0.08)] transition duration-500 hover:-translate-y-2 hover:shadow-[0_28px_70px_rgba(20,20,20,0.14)] sm:p-9 md:p-10">
              <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#123d70] via-[#12c8f5] to-[#123d70]" />
              <div className="flex flex-col items-center text-center">
                <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-[#eaf3ff] to-[#f5f9ff] ring-1 ring-[#d8e7fa] shadow-sm transition duration-500 group-hover:scale-105 sm:h-28 sm:w-28">
                  <span className="text-4xl font-black tracking-tight text-[#174b86] sm:text-5xl">
                    SW
                  </span>
                </div>
                <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#27659b]">
                  IT & Web Design Company
                </p>
                <h3 className="mt-3 text-2xl font-black tracking-tight sm:text-3xl">
                  Sparsh WebTech
                </h3>
                <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-1.5 text-sm font-bold text-emerald-700 ring-1 ring-emerald-100">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  Google Ranked #1
                </span>
                <p className="mt-5 max-w-xl text-sm leading-7 text-gray-600 sm:text-base">
                  Web Design · Development · eCommerce · Shopify · IT Solutions
                </p>
                <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:flex-row">
                  <a
                    href="https://sparshwebtech.com"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center rounded-xl bg-[#174b86] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-900/10 transition hover:bg-[#123d70] focus:outline-none focus:ring-2 focus:ring-[#174b86] focus:ring-offset-2"
                  >
                    Visit Website <span className="ml-2">↗</span>
                  </a>
                  <a
                    href="/contact"
                    className="inline-flex items-center justify-center rounded-xl border border-[#d5e5f5] bg-[#f3f8ff] px-6 py-3.5 text-sm font-bold text-[#174b86] transition hover:border-[#12c8f5] hover:bg-[#e8f5ff]"
                  >
                    Explore WebTech <span className="ml-2">↗</span>
                  </a>
                </div>
              </div>
            </article>
          </div>

          <p className="mt-10 text-center text-xs font-semibold uppercase tracking-[0.16em] text-gray-500 sm:text-sm">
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
