import { Link, useParams } from "react-router-dom";

const successStories = [
  {
    slug: "karnataka-cafe",
    name: "Karnataka Cafe",
    industry: "Food & Restaurant",
    logo: "/images/clients/karnataka-cafe.png",
    overview:
      "A food and restaurant brand focused on presenting its South Indian food offerings through a clear digital identity and engaging online communication.",
    challenge:
      "Present the restaurant's South Indian food range with a consistent and recognisable digital presence.",
    solution:
      "A cohesive visual communication approach across social media, creative design and brand-led content.",
    feedback: null,
    services: [
      "Social Media Marketing",
      "Creative Designing",
      "Brand Communication",
    ],
  },
  {
    slug: "parth-ias-academy",
    name: "Parth IAS Academy",
    industry: "Education & Coaching",
    logo: "/images/clients/parth-ias.png",
    overview:
      "An educational and coaching brand that needs a professional digital identity to communicate its academic offerings and connect with students.",
    challenge:
      "Communicate academic offerings clearly and create a consistent identity for prospective students.",
    solution:
      "Education-focused digital creatives and clear communication designed around the academy's programmes.",
    feedback: null,
    services: [
      "Digital Marketing",
      "Creative Designing",
      "Education Promotion",
    ],
  },
  {
    slug: "sparsh-webtech",
    name: "Sparsh WebTech",
    industry: "Technology & Web Development",
    logo: "/images/clients/sparsh-webtech.png",
    overview:
      "A technology and web development brand offering digital solutions, website development and online business services.",
    challenge:
      "Present a broad range of web and technology services through a clear, professional digital presence.",
    solution:
      "A service-led digital presentation focused on website development, SEO and business solutions.",
    feedback: null,
    services: ["Website Development", "SEO", "Digital Solutions"],
  },
  {
    slug: "taste-of-town",
    name: "Taste of Town",
    industry: "Food & Restaurant",
    logo: "/images/clients/taste-of-town.png",
    overview:
      "A food brand focused on promoting its menu, food offerings and restaurant identity through digital platforms.",
    challenge:
      "Make menu items and food offerings easy to discover through engaging digital communication.",
    solution:
      "Food-focused creative communication and social media content that highlights the brand's offerings.",
    feedback: null,
    services: [
      "Social Media Marketing",
      "Food Creative Designing",
      "Digital Promotion",
    ],
  },
  {
    slug: "maa-bhawani-green-field-solar",
    name: "Maa Bhawani Green Field Solar Energy",
    industry: "Solar & Renewable Energy",
    logo: "/images/clients/maa-bhawani-solar.png",
    overview:
      "A solar energy business focused on communicating renewable energy solutions, solar panel offerings and customer awareness.",
    challenge:
      "Explain solar solutions and related benefits in a clear, approachable way for potential customers.",
    solution:
      "Information-led digital creatives and brand communication focused on solar energy awareness.",
    feedback: null,
    services: ["Digital Marketing", "Creative Designing", "Solar Awareness"],
  },
  {
    slug: "vinodha-estates",
    name: "Vinodha Estates",
    industry: "Real Estate",
    logo: "/images/clients/vinodha-estates.png",
    overview:
      "A real estate brand focused on presenting property offerings and building a professional digital identity for prospective customers.",
    challenge:
      "Present property offerings with clear information and a professional brand presence.",
    solution:
      "Real-estate-focused digital creatives and promotional communication for property discovery.",
    feedback: null,
    services: [
      "Real Estate Marketing",
      "Digital Promotion",
      "Creative Content",
    ],
  },
];

export default function SuccessStoryDetail() {
  const { slug } = useParams();
  const project = successStories.find((item) => item.slug === slug);

  if (!project) {
    return (
      <section className="flex min-h-[65vh] flex-col items-center justify-center bg-[#080808] px-5 text-center text-white">
        <p className="text-xs font-bold uppercase tracking-[.3em] text-[#d9b75c]">
          Case study
        </p>
        <h1 className="mt-4 text-3xl font-black">Project Not Found</h1>
        <Link
          to="/clientele/success-stories"
          className="mt-6 text-sm font-bold text-[#e8ca76]"
        >
          ← Back to Success Stories
        </Link>
      </section>
    );
  }

  return (
    <main className="min-h-screen bg-[#090908] text-white">
      <section className="relative overflow-hidden border-b border-[#b99a50]/20 bg-[radial-gradient(ellipse_at_75%_0%,rgba(191,153,71,.2),transparent_42%),linear-gradient(135deg,#29251a,#171610_55%,#090908)] px-5 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-center gap-2 text-xs text-white/45">
            <Link to="/" className="hover:text-[#e8ca76]">
              Home
            </Link>
            <span>/</span>
            <Link
              to="/clientele/success-stories"
              className="hover:text-[#e8ca76]"
            >
              Success Stories
            </Link>
            <span>/</span>
            <span className="text-[#e8ca76]">{project.name}</span>
          </div>
          <p className="mt-12 text-xs font-bold uppercase tracking-[.3em] text-[#d9b75c]">
            {project.industry} · PROJECT CASE STUDY
          </p>
          <h1 className="mt-5 max-w-4xl text-4xl font-black leading-tight sm:text-6xl">
            {project.name}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-white/60">
            {project.overview}
          </p>
          <div className="mt-10 flex min-h-36 max-w-xs items-center justify-center rounded-2xl border border-[#b99a50]/25 bg-[#171713] p-8">
            <img
              src={project.logo}
              alt={`${project.name} logo`}
              className="max-h-24 max-w-full object-contain"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-[1.5fr_1fr] md:py-24">
        <div className="space-y-14">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.25em] text-[#d9b75c]">
              01 — Project Overview
            </p>
            <h2 className="mt-4 text-2xl font-bold">About This Project</h2>
            <p className="mt-4 leading-8 text-white/60">{project.overview}</p>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[.25em] text-[#d9b75c]">
              02 — The Challenge
            </p>
            <h2 className="mt-4 text-2xl font-bold">
              Understanding the Requirement
            </h2>
            <p className="mt-4 leading-8 text-white/60">{project.challenge}</p>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[.25em] text-[#d9b75c]">
              03 — Our Approach
            </p>
            <h2 className="mt-4 text-2xl font-bold">Strategy & Execution</h2>
            <p className="mt-4 leading-8 text-white/60">{project.solution}</p>
          </div>
          <div className="rounded-2xl border border-[#b99a50]/20 bg-gradient-to-br from-[#211e15] to-[#11110e] p-7 sm:p-9">
            <p className="text-xs font-bold uppercase tracking-[.25em] text-[#d9b75c]">
              Client Experience
            </p>
            <h2 className="mt-3 text-2xl font-bold">
              Feedback & Collaboration
            </h2>
            {project.feedback ? (
              <p className="mt-4 leading-8 text-white/65">
                “{project.feedback}”
              </p>
            ) : (
              <p className="mt-4 leading-8 text-white/55">
                A project-specific testimonial has not been added yet. We only
                publish verified client feedback, rather than inventing a quote.
              </p>
            )}
            <Link
              to="/clientele/testimonials"
              className="mt-5 inline-flex text-sm font-bold text-[#e8ca76] hover:text-white"
            >
              Explore client testimonials ↗
            </Link>
          </div>
        </div>

        <aside className="h-fit rounded-2xl border border-[#b99a50]/25 bg-gradient-to-br from-[#242117] to-[#11100d] p-7">
          <p className="text-xs font-bold uppercase tracking-[.2em] text-[#d9b75c]">
            Project Details
          </p>
          <div className="mt-7 border-b border-white/10 pb-5">
            <p className="text-xs text-white/40">Client</p>
            <p className="mt-2 font-bold">{project.name}</p>
          </div>
          <div className="border-b border-white/10 py-5">
            <p className="text-xs text-white/40">Industry</p>
            <p className="mt-2 font-bold">{project.industry}</p>
          </div>
          <div className="border-b border-white/10 py-5">
            <p className="text-xs text-white/40">Services</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.services.map((service) => (
                <span
                  key={service}
                  className="rounded-full border border-[#b99a50]/30 bg-[#b99a50]/10 px-3 py-2 text-xs text-[#e5ca7a]"
                >
                  {service}
                </span>
              ))}
            </div>
          </div>
          <div className="py-5">
            <p className="text-xs text-white/40">Author</p>
            <p className="mt-2 font-bold text-white">
              PR Digital Marketing Agency
            </p>
          </div>
          <Link
            to="/contact"
            className="mt-3 flex w-full justify-center rounded-lg bg-gradient-to-r from-[#e8ca76] to-[#bd963d] px-5 py-4 text-sm font-extrabold text-black transition hover:-translate-y-1"
          >
            Start Your Project ↗
          </Link>
        </aside>
      </section>

      <section className="border-t border-white/10 bg-[#11110e] px-5 py-14">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.25em] text-[#d9b75c]">
              Keep exploring
            </p>
            <h2 className="mt-2 text-2xl font-black">
              More work. More possibilities.
            </h2>
          </div>
          <Link
            to="/clientele/success-stories"
            className="rounded-lg border border-[#d9b75c]/40 px-6 py-3 text-sm font-bold text-[#e8ca76] transition hover:bg-[#d9b75c] hover:text-black"
          >
            ← All Success Stories
          </Link>
        </div>
      </section>
    </main>
  );
}
