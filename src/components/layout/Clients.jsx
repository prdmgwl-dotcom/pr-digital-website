const clients = [
  { name: "KARNATAKA CAFE", category: "FOOD & BEVERAGE" },
  { name: "PARTH IAS", category: "EDUCATION" },
  { name: "SPARSH WEBTECH", category: "TECHNOLOGY" },
  { name: "TASTE OF TOWN", category: "RESTAURANT" },
  { name: "MAA BHAWANI SOLAR", category: "SOLAR ENERGY" },
  { name: "VINODHA ESTATES", category: "REAL ESTATE" },
];

function Clients() {
  return (
    <section className="relative overflow-hidden bg-[#080808] px-5 py-20 text-white md:py-24">
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-yellow-500/10 blur-[120px]" />

      <div className="relative mx-auto max-w-[1300px]">
        {/* Heading */}
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <span className="inline-block rounded-full border border-yellow-500/30 bg-yellow-400/5 px-4 py-2 text-[10px] font-bold tracking-[3px] text-yellow-400">
            OUR CLIENTELE
          </span>

          <h2 className="mt-6 text-4xl font-black leading-tight md:text-5xl">
            BRANDS THAT
            <span className="text-yellow-400"> TRUST US.</span>
          </h2>

          <p className="mt-5 text-sm leading-7 text-gray-400 md:text-base">
            We work with businesses across different industries, helping them
            build their digital presence and grow their brands.
          </p>
        </div>

        {/* Client Grid */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {clients.map((client, index) => (
            <div
              key={client.name}
              className="group flex min-h-36 flex-col items-center justify-center rounded-xl border border-white/10 bg-[#111111] p-5 text-center transition duration-300 hover:-translate-y-2 hover:border-yellow-400/50 hover:bg-[#17140c]"
            >
              <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-yellow-500/30 bg-yellow-400/10 text-lg font-black text-yellow-400 transition group-hover:bg-yellow-400 group-hover:text-black">
                {String(index + 1).padStart(2, "0")}
              </span>

              <h3 className="text-xs font-black tracking-wide text-gray-200 transition group-hover:text-yellow-400">
                {client.name}
              </h3>

              <p className="mt-2 text-[9px] font-semibold tracking-widest text-gray-500">
                {client.category}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Highlight */}
        <div className="mt-12 border-t border-white/10 pt-8 text-center">
          <p className="text-sm font-bold text-gray-300">
            YOUR BUSINESS COULD BE OUR NEXT SUCCESS STORY.
          </p>

          <a
            href="/contact"
            className="mt-6 inline-block rounded-md bg-yellow-400 px-8 py-4 text-xs font-black text-black transition hover:-translate-y-1 hover:bg-yellow-300"
          >
            BECOME OUR CLIENT ↗
          </a>
        </div>
      </div>
    </section>
  );
}

export default Clients;
