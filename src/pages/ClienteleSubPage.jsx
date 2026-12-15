import { useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";

const reviews = [
  {
    name: "Dr Nikhil Chugh",
    initial: "N",
    time: "1 year ago",
    review: "Very professional and creative web designer highly recommend",
  },
  {
    name: "Kajal Saini",
    initial: "K",
    time: "1 year ago",
    review:
      "As a digital marketer in Gwalior, Sparsh uses smart, data-driven strategies.",
  },
  {
    name: "Narender Saini",
    initial: "N",
    time: "1 year ago",
    review:
      "This digital marketing company in Gwalior takes a very personalized approach",
  },
  {
    name: "Arun Saini",
    initial: "A",
    time: "1 year ago",
    review:
      "For a website designer in Gwalior, Sparsh is highly skilled and easy to communicate with.",
  },
  {
    name: "Mukesh Kumar",
    initial: "M",
    time: "1 year ago",
    review:
      "As a digital marketer in Gwalior, Sparsh helped you to grow your website traffic.",
  },
];

const projects = [
  {
    slug: "karnataka-cafe",
    name: "Karnataka Cafe",
    industry: "Food & Restaurant",
    number: "01",
    logo: "/images/clients/karnataka-cafe.png",
    summary:
      "A food and restaurant brand focused on presenting its South Indian food offerings through a clear digital identity and engaging online communication.",
    challenge:
      "Present the restaurant's South Indian food range with a consistent and recognisable digital presence.",
    solution:
      "A cohesive visual communication approach across social media, creative design and brand-led content.",
    services: [
      "Social Media Marketing",
      "Creative Designing",
      "Brand Communication",
    ],
    scope: "Digital brand communication and social media presence.",
    feedback: null,
  },
  {
    slug: "parth-ias-academy",
    name: "Parth IAS Academy",
    industry: "Education & Coaching",
    number: "02",
    logo: "/images/clients/parth-ias.png",
    summary:
      "An educational and coaching brand that needs a professional digital identity to communicate its academic offerings and connect with students.",
    challenge:
      "Communicate academic offerings clearly and create a consistent identity for prospective students.",
    solution:
      "Education-focused digital creatives and clear communication designed around the academy's programmes.",
    services: [
      "Digital Marketing",
      "Creative Designing",
      "Education Promotion",
    ],
    scope: "Digital communication for an education and coaching brand.",
    feedback: null,
  },
  {
    slug: "sparsh-webtech",
    name: "Sparsh WebTech",
    industry: "Technology & Web Development",
    number: "03",
    logo: "/images/clients/sparsh-webtech.png",
    summary:
      "A technology and web development brand offering digital solutions, website development and online business services.",
    challenge:
      "Present a broad range of web and technology services through a clear, professional digital presence.",
    solution:
      "A service-led digital presentation focused on website development, SEO and business solutions.",
    services: ["Website Development", "SEO", "Digital Solutions"],
    scope: "Website and digital service communication.",
    feedback: null,
  },
  {
    slug: "taste-of-town",
    name: "Taste of Town",
    industry: "Food & Restaurant",
    number: "04",
    logo: "/images/clients/taste-of-town.png",
    summary:
      "A food brand focused on promoting its menu, food offerings and restaurant identity through digital platforms.",
    challenge:
      "Make menu items and food offerings easy to discover through engaging digital communication.",
    solution:
      "Food-focused creative communication and social media content that highlights the brand's offerings.",
    services: [
      "Social Media Marketing",
      "Food Creative Designing",
      "Digital Promotion",
    ],
    scope: "Restaurant-focused digital promotion.",
    feedback: null,
  },
  {
    slug: "maa-bhawani-green-field-solar",
    name: "Maa Bhawani Green Field Solar Energy",
    industry: "Solar & Renewable Energy",
    number: "05",
    logo: "/images/clients/maa-bhawani-solar.png",
    summary:
      "A solar energy business focused on communicating renewable energy solutions, solar panel offerings and customer awareness.",
    challenge:
      "Explain solar solutions and related benefits in a clear, approachable way for potential customers.",
    solution:
      "Information-led digital creatives and brand communication focused on solar energy awareness.",
    services: ["Digital Marketing", "Creative Designing", "Solar Awareness"],
    scope: "Digital communication for renewable energy solutions.",
    feedback: null,
  },
  {
    slug: "vinodha-estates",
    name: "Vinodha Estates",
    industry: "Real Estate",
    number: "06",
    logo: "/images/clients/vinodha-estates.png",
    summary:
      "A real estate brand focused on presenting property offerings and building a professional digital identity for prospective customers.",
    challenge:
      "Present property offerings with clear information and a professional brand presence.",
    solution:
      "Real-estate-focused digital creatives and promotional communication for property discovery.",
    services: [
      "Real Estate Marketing",
      "Digital Promotion",
      "Creative Content",
    ],
    scope: "Digital promotion for real estate offerings.",
    feedback: null,
  },
];

function GoogleIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-7 w-7 shrink-0" aria-label="Google">
      <path
        fill="#4285F4"
        d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.4 9.4 0 0 1-4.1 6.2v5.1h6.6c3.9-3.6 6.1-8.8 6.1-15Z"
      />
      <path
        fill="#34A853"
        d="M24 44c5.5 0 10.1-1.8 13.5-4.9l-6.6-5.1c-1.8 1.2-4.1 2-6.9 2-5.3 0-9.8-3.6-11.4-8.4H5.8v5.3A20 20 0 0 0 24 44Z"
      />
      <path
        fill="#FBBC05"
        d="M12.6 27.6a12 12 0 0 1 0-7.2v-5.3H5.8a20 20 0 0 0 0 17.8l6.8-5.3Z"
      />
      <path
        fill="#EA4335"
        d="M24 11.9c3 0 5.7 1 7.8 3.1l5.8-5.8C34.1 5.9 29.5 4 24 4A20 20 0 0 0 5.8 15.1l6.8 5.3c1.6-4.9 6.1-8.5 11.4-8.5Z"
      />
    </svg>
  );
}

function ReviewCard({ review }) {
  return (
    <article className="flex min-h-[285px] snap-start flex-col rounded-2xl bg-white p-5 text-[#202124] shadow-[0_16px_45px_rgba(0,0,0,.18)] transition duration-300 hover:-translate-y-1 sm:p-6">
      <div className="flex items-center gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#1769aa] text-xl font-semibold text-white">
          {review.initial}
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-bold">{review.name}</h3>
          <p className="mt-1 text-sm text-[#777]">{review.time}</p>
        </div>
        <GoogleIcon />
      </div>
      <div
        className="mt-5 flex items-center gap-1 text-[23px] leading-none text-[#fbbc04]"
        aria-label="5 out of 5 stars"
      >
        ★★★★★ <span className="ml-2 text-base text-[#4285f4]">✿</span>
      </div>
      <p className="mt-4 flex-1 text-[16px] leading-[1.7] text-[#202124]">
        {review.review}
      </p>
      <div className="mt-5 border-t border-gray-100 pt-4 text-xs font-semibold text-[#777]">
        Google Review
      </div>
    </article>
  );
}

function TestimonialsSection() {
  const sliderRef = useRef(null);
  const slide = (direction) =>
    sliderRef.current?.scrollBy({
      left: direction * sliderRef.current.clientWidth * 0.85,
      behavior: "smooth",
    });

  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-[#173b43] via-[#24596a] to-[#28758a] px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
      <div className="mx-auto max-w-[1800px]">
        <div className="mb-10 text-center">
          <p className="text-xs font-extrabold uppercase tracking-[0.3em] text-[#fbd56b]">
            Client Testimonials
          </p>
          <h1 className="mt-4 text-3xl font-black text-white sm:text-5xl">
            WHAT OUR CLIENTS SAY
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">
            Feedback shared by people who have worked with us.
          </p>
        </div>
        <div className="relative">
          <button
            type="button"
            onClick={() => slide(-1)}
            aria-label="Previous reviews"
            className="absolute -left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-2xl text-gray-700 shadow-lg transition hover:bg-[#fbd56b] sm:-left-5"
          >
            ‹
          </button>
          <div
            ref={sliderRef}
            className="grid grid-flow-col auto-cols-[88%] gap-5 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:auto-cols-[48%] lg:auto-cols-[calc((100%-80px)/5)]"
          >
            {reviews.map((review, index) => (
              <ReviewCard key={`${review.name}-${index}`} review={review} />
            ))}
          </div>
          <button
            type="button"
            onClick={() => slide(1)}
            aria-label="Next reviews"
            className="absolute -right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-2xl text-gray-700 shadow-lg transition hover:bg-[#fbd56b] sm:-right-5"
          >
            ›
          </button>
        </div>
        <div className="mt-9 text-center">
          <Link
            to="/contact"
            className="inline-flex rounded-lg bg-white px-7 py-3 font-bold text-[#174653] shadow-lg transition hover:-translate-y-1 hover:bg-[#fbd56b]"
          >
            Work With Us ↗
          </Link>
        </div>
      </div>
    </section>
  );
}

function ClientGrid() {
  return (
    <section className="bg-[#080808] px-5 py-16 text-white sm:px-8">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-5 lg:grid-cols-3">
        {projects.map((client) => (
          <Link
            key={client.slug}
            to={`/clientele/success-stories/${client.slug}`}
            className="group flex min-h-48 flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#151515] p-6 text-center transition hover:-translate-y-1 hover:border-[#d9b75c]/60"
          >
            <img
              src={client.logo}
              alt={`${client.name} logo`}
              className="h-20 max-w-full object-contain"
            />
            <h2 className="mt-4 text-sm font-bold">{client.name}</h2>
            <span className="mt-2 text-xs font-semibold text-[#d9b75c]">
              View Case Study ↗
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

function IndustryGrid() {
  const industries = [
    "Food & Restaurants",
    "Education & Coaching",
    "Real Estate",
    "Solar & Renewable Energy",
    "Retail & eCommerce",
    "Professional Services",
    "Healthcare",
    "Technology & Software",
  ];
  return (
    <section className="bg-[#080808] px-5 py-16 text-white sm:px-8">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {industries.map((industry, index) => (
          <article
            key={industry}
            className="rounded-2xl border border-white/10 bg-[#151515] p-7 transition hover:border-[#d9b75c]/50"
          >
            <p className="text-2xl font-black text-[#e9c66c]">
              {String(index + 1).padStart(2, "0")}
            </p>
            <h2 className="mt-4 font-bold">{industry}</h2>
          </article>
        ))}
      </div>
    </section>
  );
}

function SuccessStories() {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const categories = [
    "All",
    ...new Set(projects.map((project) => project.industry)),
  ];
  const filteredProjects = useMemo(
    () =>
      projects.filter(
        (project) =>
          (filter === "All" || project.industry === filter) &&
          `${project.name} ${project.industry} ${project.services.join(" ")}`
            .toLowerCase()
            .includes(search.toLowerCase()),
      ),
    [filter, search],
  );

  return (
    <main className="min-h-screen bg-[#080808] text-white">
      <section className="relative overflow-hidden border-b border-[#c9a85a]/20 bg-[radial-gradient(ellipse_at_75%_0%,rgba(191,153,71,.19),transparent_42%),linear-gradient(135deg,#191811,#090909_65%)] px-5 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-bold uppercase tracking-[.32em] text-[#d9b75c]">
            PR Digital Marketing Agency · Our Work
          </p>
          <h1 className="mt-5 max-w-4xl text-4xl font-black leading-[1.08] sm:text-6xl">
            GROWTH STORIES.
            <br />
            <span className="text-[#d9b75c]">BUILT WITH PURPOSE.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-sm leading-7 text-white/60 sm:text-base">
            Explore selected brands and the digital services delivered across
            different industries. Open any project to explore its case-study
            overview.
          </p>
          <div className="mt-9 flex flex-wrap gap-3 text-xs font-semibold text-white/75">
            <span className="rounded-full border border-white/15 bg-white/5 px-4 py-2">
              06 Featured Brands
            </span>
            <span className="rounded-full border border-white/15 bg-white/5 px-4 py-2">
              Multiple Industries
            </span>
            <span className="rounded-full border border-white/15 bg-white/5 px-4 py-2">
              Strategy · Creative · Digital
            </span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-20">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[.3em] text-[#d9b75c]">
              Selected work
            </p>
            <h2 className="mt-3 text-3xl font-black sm:text-4xl">
              Brands. Projects. Digital Experiences.
            </h2>
            <p className="mt-3 text-sm text-white/50">
              Select a category or search to find a project.
            </p>
          </div>
          <label className="w-full lg:max-w-xs">
            <span className="sr-only">Search projects</span>
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search projects..."
              className="w-full rounded-xl border border-white/15 bg-[#14130f] px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/35 focus:border-[#d9b75c]/70"
            />
          </label>
        </div>

        <div className="mt-7 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`shrink-0 rounded-full border px-4 py-2 text-xs font-semibold transition ${filter === category ? "border-[#d9b75c] bg-[#d9b75c] text-[#111]" : "border-white/15 bg-white/[.03] text-white/65 hover:border-[#d9b75c]/60 hover:text-white"}`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="mt-9 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {filteredProjects.map((project) => (
            <Link
              key={project.slug}
              to={`/clientele/success-stories/${project.slug}`}
              className="group relative flex min-h-[430px] flex-col overflow-hidden rounded-[22px] border border-white/10 bg-gradient-to-br from-[#242219] via-[#171711] to-[#10100e] transition duration-500 hover:-translate-y-2 hover:border-[#d9b75c]/60 hover:shadow-[0_24px_70px_rgba(0,0,0,.42)]"
            >
              <div className="relative flex h-48 items-center justify-center overflow-hidden border-b border-white/10 bg-[radial-gradient(ellipse_at_center,rgba(214,184,112,.13),transparent_65%),#171713] p-8">
                <div
                  className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100"
                  style={{
                    background:
                      "linear-gradient(120deg,transparent,rgba(217,183,92,.08),transparent)",
                  }}
                />
                <img
                  src={project.logo}
                  alt={`${project.name} logo`}
                  className="relative z-10 max-h-24 max-w-[75%] object-contain transition duration-500 group-hover:scale-105"
                />
                <span className="absolute right-5 top-5 text-xs font-bold tracking-widest text-[#d9b75c]/65">
                  {project.number}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[9px] font-extrabold uppercase tracking-[.2em] text-[#d9b75c]">
                    {project.industry}
                  </span>
                  <span className="h-px flex-1 bg-white/10" />
                </div>
                <h3 className="mt-4 text-xl font-bold text-white transition group-hover:text-[#e8ca76]">
                  {project.name}
                </h3>
                <p className="mt-3 line-clamp-3 text-sm leading-7 text-white/55">
                  {project.summary}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.services.slice(0, 2).map((service) => (
                    <span
                      key={service}
                      className="rounded-full border border-[#d9b75c]/25 bg-[#d9b75c]/[.07] px-3 py-1.5 text-[10px] text-[#e5ca7a]"
                    >
                      {service}
                    </span>
                  ))}
                </div>
                <div className="mt-auto flex items-center justify-between border-t border-white/10 pt-5">
                  <span className="text-xs font-bold text-[#e8ca76]">
                    Explore Case Study
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#d9b75c]/40 text-[#e8ca76] transition group-hover:rotate-45 group-hover:bg-[#d9b75c] group-hover:text-black">
                    ↗
                  </span>
                </div>
              </div>
            </Link>
          ))}
          {filteredProjects.length === 0 && (
            <div className="col-span-full rounded-2xl border border-white/10 p-12 text-center text-white/60">
              No projects match your search. Try another keyword or category.
            </div>
          )}
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#11110e] px-5 py-16 text-center">
        <p className="text-xs font-bold uppercase tracking-[.3em] text-[#d9b75c]">
          Have a project in mind?
        </p>
        <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-black sm:text-4xl">
          LET'S BUILD YOUR NEXT SUCCESS STORY.
        </h2>
        <Link
          to="/contact"
          className="mt-8 inline-flex rounded-lg bg-gradient-to-r from-[#f0d889] to-[#bd963d] px-7 py-4 text-sm font-extrabold text-black transition hover:-translate-y-1"
        >
          Discuss Your Project ↗
        </Link>
      </section>
    </main>
  );
}

export default function ClienteleSubPage({ type = "clients" }) {
  return (
    <main className="min-h-[60vh]">
      {type === "clients" && <ClientGrid />}
      {type === "industries" && <IndustryGrid />}
      {type === "testimonials" && <TestimonialsSection />}
      {type === "success" && <SuccessStories />}
      <div className="bg-[#080808] px-5 py-8 text-center">
        <Link
          to="/clientele"
          className="inline-flex rounded-lg border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:border-[#e9c66c] hover:text-[#e9c66c]"
        >
          ← Back to Clientele Overview
        </Link>
      </div>
    </main>
  );
}
