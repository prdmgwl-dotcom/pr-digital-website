function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#080808] px-5 py-20 text-white md:py-28">
      {/* Background Glow */}
      <div className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-yellow-500/10 blur-[120px]" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-red-600/10 blur-[120px]" />

      <div className="relative mx-auto grid max-w-[1300px] items-center gap-16 lg:grid-cols-2">
        {/* Left Content */}
        <div>
          <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-yellow-500/30 bg-yellow-400/5 px-4 py-2">
            <span className="h-2 w-2 rounded-full bg-yellow-400" />
            <span className="text-[10px] font-bold tracking-[3px] text-yellow-400">
              YOUR DIGITAL GROWTH PARTNER
            </span>
          </div>

          <h1 className="text-5xl font-black leading-[1.08] tracking-tight md:text-7xl">
            WE BUILD
            <br />
            <span className="text-yellow-400">BRANDS</span>
            <br />
            THAT <span className="text-red-500">GROW.</span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-gray-400 md:text-lg">
            Your business deserves more than just an online presence. We create
            powerful websites and result-driven digital marketing strategies
            that turn your vision into growth.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="/contact"
              className="rounded-md bg-yellow-400 px-7 py-4 text-sm font-black text-black shadow-lg shadow-yellow-500/10 transition hover:-translate-y-1 hover:bg-yellow-300"
            >
              GET FREE CONSULTATION ↗
            </a>

            <a
              href="/agency"
              className="rounded-md border border-white/20 px-7 py-4 text-sm font-bold text-white transition hover:-translate-y-1 hover:border-yellow-400 hover:text-yellow-400"
            >
              EXPLORE SERVICES →
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-xs font-medium text-gray-300">
            <span>✓ Website Development</span>
            <span>✓ SEO & Marketing</span>
            <span>✓ Business Growth</span>
          </div>
        </div>

        {/* Right Visual */}
        <div className="relative mx-auto w-full max-w-[550px]">
          <div className="absolute inset-8 rounded-full bg-yellow-400/10 blur-[90px]" />

          <div className="relative rounded-2xl border border-yellow-500/30 bg-gradient-to-br from-[#1b1b1b] via-[#101010] to-[#200b0b] p-5 shadow-2xl shadow-black/60 md:p-8">
            <div className="mb-8 flex items-center justify-between border-b border-white/10 pb-5">
              <div>
                <p className="text-xs font-black tracking-widest text-yellow-400">
                  PR DIGITAL
                </p>
                <p className="mt-1 text-[10px] text-gray-500">
                  DIGITAL GROWTH DASHBOARD
                </p>
              </div>

              <span className="rounded-full border border-green-500/30 bg-green-500/10 px-3 py-1 text-[10px] text-green-400">
                ● GROWING
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-xl border border-white/10 bg-white/[0.04] p-5">
                <p className="text-xs text-gray-400">Digital Presence</p>
                <p className="mt-3 text-3xl font-black text-yellow-400">360°</p>
                <p className="mt-2 text-[10px] text-gray-500">
                  Complete Online Growth
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/[0.04] p-5">
                <p className="text-xs text-gray-400">Our Solutions</p>
                <p className="mt-3 text-3xl font-black text-red-500">ALL</p>
                <p className="mt-2 text-[10px] text-gray-500">Under One Roof</p>
              </div>
            </div>

            <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.04] p-5">
              <div className="mb-5 flex items-center justify-between">
                <p className="text-sm font-bold text-white">
                  Everything Your Business Needs
                </p>
                <span className="text-yellow-400">✦</span>
              </div>

              {[
                "Website Design & Development",
                "SEO & Google Marketing",
                "Meta Ads & Lead Generation",
                "Creative & Brand Solutions",
              ].map((service, index) => (
                <div
                  key={service}
                  className="mb-3 flex items-center gap-3 rounded-lg border border-white/5 bg-black/30 p-3"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-md bg-yellow-400/10 text-xs font-bold text-yellow-400">
                    0{index + 1}
                  </span>
                  <span className="text-xs text-gray-300">{service}</span>
                  <span className="ml-auto text-yellow-400">↗</span>
                </div>
              ))}
            </div>

            <div className="mt-5 flex items-center justify-between rounded-lg bg-yellow-400 p-4">
              <div>
                <p className="text-xs font-black text-black">
                  LET'S GROW YOUR BUSINESS
                </p>
                <p className="mt-1 text-[10px] text-black/70">
                  Your Vision. Our Strategy. Your Growth.
                </p>
              </div>
              <span className="text-2xl font-black text-black">↗</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
