const services = [
  {
    number: "01",
    title: "SEO Services",
    description:
      "Improve Google rankings, attract organic traffic and grow your online visibility.",
    tags: ["On-Page SEO", "Off-Page SEO", "Technical SEO"],
  },
  {
    number: "02",
    title: "Local SEO & Google Business",
    description:
      "Reach nearby customers and improve your business visibility in local Google searches.",
    tags: ["Google Business", "Local Rankings", "Maps SEO"],
  },
  {
    number: "03",
    title: "Social Media Marketing",
    description:
      "Build a strong social presence with creative content and strategic campaigns.",
    tags: ["Instagram", "Facebook", "Social Strategy"],
  },
  {
    number: "04",
    title: "Google Ads / PPC",
    description:
      "Reach high-intent customers with targeted Google advertising campaigns.",
    tags: ["Search Ads", "Display Ads", "Lead Generation"],
  },
  {
    number: "05",
    title: "Meta Ads & Lead Generation",
    description:
      "Generate quality business enquiries through Facebook and Instagram ads.",
    tags: ["Facebook Ads", "Instagram Ads", "Leads"],
  },
  {
    number: "06",
    title: "Content Marketing",
    description:
      "Connect with your audience through useful, engaging and strategic content.",
    tags: ["Blog Content", "Creative Posts", "Copywriting"],
  },
  {
    number: "07",
    title: "AI Marketing & Automation",
    description:
      "Use smart AI-powered workflows to improve marketing efficiency and business growth.",
    tags: ["AI Solutions", "Automation", "Smart Workflows"],
  },
];

function AgencyServices() {
  return (
    <section className="bg-[#080808] px-5 py-24 text-white md:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 text-center">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.3em] text-[#ffc900]">
            What We Do
          </p>

          <h2 className="text-3xl font-black leading-tight md:text-5xl">
            DIGITAL MARKETING
            <span className="block text-[#ffc900]">THAT DRIVES GROWTH.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-gray-400">
            Powerful digital strategies to help your business attract customers,
            build trust and grow online.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.number}
              className="group rounded-2xl border border-white/10 bg-[#111111] p-7 transition duration-300 hover:-translate-y-2 hover:border-[#ffc900]/60 hover:bg-[#17150d]"
            >
              <div className="mb-7 flex items-center justify-between">
                <span className="text-3xl font-black text-[#ffc900]">
                  {service.number}
                </span>
                <span className="text-2xl text-[#ffc900]">↗</span>
              </div>

              <h3 className="mb-4 text-xl font-bold">{service.title}</h3>

              <p className="min-h-20 text-sm leading-7 text-gray-400">
                {service.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 px-3 py-2 text-xs text-gray-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-7 h-px w-full bg-white/10 transition group-hover:bg-[#ffc900]/50" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AgencyServices;
