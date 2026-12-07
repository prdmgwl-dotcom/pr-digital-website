const testimonials = [
  {
    name: "Your Client Name",
    role: "Business Owner",
    initials: "YC",
    review:
      "PR Digital Marketing Agency helped us improve our online presence with professional digital solutions and creative strategies.",
  },
  {
    name: "Your Client Name",
    role: "Business Owner",
    initials: "YC",
    review:
      "The team understood our business requirements and delivered a professional website with a smooth user experience.",
  },
  {
    name: "Your Client Name",
    role: "Business Owner",
    initials: "YC",
    review:
      "Great communication, creative work and dedicated support. A professional team to work with for digital growth.",
  },
];

function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-[#080808] px-5 py-20 text-white md:py-28">
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-0 top-20 h-72 w-72 rounded-full bg-yellow-500/10 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-72 w-72 rounded-full bg-red-500/5 blur-[120px]" />

      <div className="relative mx-auto max-w-[1300px]">
        {/* Section Heading */}
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <span className="inline-block rounded-full border border-yellow-500/30 bg-yellow-400/5 px-4 py-2 text-[10px] font-bold tracking-[3px] text-yellow-400">
            CLIENT FEEDBACK
          </span>

          <h2 className="mt-6 text-4xl font-black leading-tight md:text-5xl">
            WHAT OUR CLIENTS
            <span className="text-yellow-400"> SAY.</span>
          </h2>

          <p className="mt-5 text-sm leading-7 text-gray-400 md:text-base">
            Building strong relationships through creative work, professional
            service and dedicated support.
          </p>
        </div>

        {/* Testimonial Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((client, index) => (
            <div
              key={index}
              className="group rounded-xl border border-white/10 bg-[#111111] p-7 transition duration-300 hover:-translate-y-2 hover:border-yellow-400/50 hover:bg-[#17140c]"
            >
              {/* Stars */}
              <div className="flex items-center justify-between">
                <div className="flex gap-1 text-xl text-yellow-400">
                  {"★★★★★".split("").map((star, i) => (
                    <span key={i}>{star}</span>
                  ))}
                </div>

                <span className="text-4xl font-black text-yellow-400/20">
                  “
                </span>
              </div>

              {/* Review */}
              <p className="mt-6 min-h-[130px] text-sm leading-8 text-gray-300">
                {client.review}
              </p>

              {/* Client Details */}
              <div className="mt-7 flex items-center gap-4 border-t border-white/10 pt-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-yellow-500/30 bg-yellow-400/10 font-bold text-yellow-400">
                  {client.initials}
                </div>

                <div>
                  <h3 className="font-bold text-white">{client.name}</h3>

                  <p className="mt-1 text-xs text-gray-500">{client.role}</p>
                </div>

                <span className="ml-auto text-xl text-yellow-400">✦</span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 rounded-xl border border-yellow-500/20 bg-yellow-400/[0.05] p-8 text-center md:p-10">
          <h3 className="text-2xl font-black">READY TO GROW YOUR BUSINESS?</h3>

          <p className="mt-4 text-sm text-gray-400">
            Let's create something remarkable together.
          </p>

          <a
            href="/contact"
            className="mt-7 inline-block rounded-md bg-yellow-400 px-8 py-4 text-xs font-black text-black transition hover:-translate-y-1 hover:bg-yellow-300"
          >
            START YOUR JOURNEY ↗
          </a>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
