const reasons = [
  {
    number: "01",
    icon: "✦",
    title: "Experienced Digital Team",
    description:
      "A creative team of digital marketers, designers and developers focused on delivering quality work.",
  },
  {
    number: "02",
    icon: "↗",
    title: "Result-Driven Strategies",
    description:
      "We focus on meaningful results, better online visibility, quality leads and business growth.",
  },
  {
    number: "03",
    icon: "◈",
    title: "All-in-One Solutions",
    description:
      "From website development to SEO, Google Ads and social media marketing, everything under one roof.",
  },
  {
    number: "04",
    icon: "₹",
    title: "Affordable Pricing",
    description:
      "Professional digital services and customized solutions designed for businesses of different sizes.",
  },
  {
    number: "05",
    icon: "◎",
    title: "Dedicated Client Support",
    description:
      "We believe in clear communication, reliable support and building long-term client relationships.",
  },
  {
    number: "06",
    icon: "⚡",
    title: "Business Growth Focus",
    description:
      "Every strategy is planned to strengthen your brand, reach more customers and create new opportunities.",
  },
];

function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden bg-[#080808] px-5 py-20 text-white md:py-28">
      {/* Background Effects */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-red-600/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-yellow-500/10 blur-[120px]" />

      <div className="relative mx-auto max-w-[1300px]">
        {/* Section Heading */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <span className="inline-block rounded-full border border-yellow-500/30 bg-yellow-400/5 px-4 py-2 text-[10px] font-bold tracking-[3px] text-yellow-400">
            THE PR DIGITAL ADVANTAGE
          </span>

          <h2 className="mt-6 text-4xl font-black leading-tight md:text-5xl">
            WHY CHOOSE
            <span className="text-yellow-400"> PR DIGITAL?</span>
          </h2>

          <p className="mt-5 text-sm leading-7 text-gray-400 md:text-base">
            Your business deserves the right digital partner. We combine
            creativity, technology and smart strategies to help your brand move
            forward.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason) => (
            <div
              key={reason.number}
              className="group relative overflow-hidden rounded-xl border border-white/10 bg-[#111111] p-7 transition duration-300 hover:-translate-y-2 hover:border-yellow-400/50 hover:bg-[#17140c]"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-14 w-14 items-center justify-center rounded-xl border border-yellow-500/20 bg-yellow-400/10 text-3xl text-yellow-400 transition duration-300 group-hover:bg-yellow-400 group-hover:text-black">
                  {reason.icon}
                </span>

                <span className="text-sm font-bold tracking-widest text-gray-600">
                  {reason.number}
                </span>
              </div>

              <h3 className="mt-7 text-xl font-bold transition group-hover:text-yellow-400">
                {reason.title}
              </h3>

              <p className="mt-4 text-sm leading-7 text-gray-400">
                {reason.description}
              </p>

              <div className="mt-7 flex items-center gap-2 text-xs font-bold tracking-wider text-yellow-400">
                <span>WHY PR DIGITAL</span>
                <span className="transition group-hover:translate-x-2">→</span>
              </div>

              <div className="pointer-events-none absolute -bottom-16 -right-16 h-32 w-32 rounded-full bg-yellow-400/10 opacity-0 blur-3xl transition group-hover:opacity-100" />
            </div>
          ))}
        </div>

        {/* Bottom Highlight */}
        <div className="mt-12 rounded-xl border border-yellow-500/20 bg-gradient-to-r from-yellow-400/[0.08] to-red-500/[0.05] p-8 text-center md:p-12">
          <h3 className="text-2xl font-black md:text-3xl">
            YOUR VISION. OUR STRATEGY.
            <span className="text-yellow-400"> YOUR GROWTH.</span>
          </h3>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-400">
            Let's build a stronger digital presence and take your business to
            the next level.
          </p>

          <a
            href="/contact"
            className="mt-7 inline-block rounded-md bg-yellow-400 px-8 py-4 text-xs font-black text-black transition hover:-translate-y-1 hover:bg-yellow-300"
          >
            LET'S WORK TOGETHER ↗
          </a>
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
