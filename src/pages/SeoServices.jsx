import { useEffect, useState } from "react";

const phoneNumber = "+917905336924";
const whatsappLink = `https://wa.me/${phoneNumber.replace("+", "")}`;

const mainServices = [
  {
    icon: "⚙️",
    title: "Technical SEO",
    description:
      "Improve your website's technical foundation with crawlability, indexing, website speed, Core Web Vitals, structured data, XML sitemap and technical error optimization.",
  },
  {
    icon: "📄",
    title: "On-Page & Off-Page SEO",
    description:
      "Optimize website content, headings, internal links, metadata and build a strong backlink profile to improve search engine visibility and authority.",
  },
  {
    icon: "📍",
    title: "Local SEO & Google Maps SEO",
    description:
      "Improve local search visibility with Google Business Profile optimization, local keywords, business citations, reviews strategy and Google Maps SEO.",
  },
  {
    icon: "🛒",
    title: "E-commerce SEO",
    description:
      "Grow your online store through product page optimization, category SEO, product schema, keyword targeting and e-commerce technical improvements.",
  },
  {
    icon: "🤖",
    title: "AI SEO",
    description:
      "Prepare your digital presence for AI-powered search experiences with helpful content, entity optimization, topical authority and search visibility strategies.",
  },
  {
    icon: "🔎",
    title: "AEO & GEO Optimization",
    description:
      "Optimize your content to improve its chances of being discovered, understood and referenced in answer engines and generative AI search experiences.",
  },
];

const additionalServices = [
  {
    icon: "✍️",
    title: "Content SEO & Semantic SEO",
    description:
      "Build useful, search-focused content around topics, entities, search intent and semantic relationships to strengthen topical relevance.",
  },
  {
    icon: "🎯",
    title: "Keyword Research & Strategy",
    description:
      "Discover relevant keywords using search intent, competition, business goals and keyword opportunities to build a practical SEO roadmap.",
  },
  {
    icon: "🌍",
    title: "International SEO",
    description:
      "Reach international audiences through country targeting, hreflang implementation, international website structure and localized content strategies.",
  },
  {
    icon: "🗣️",
    title: "Multilingual SEO",
    description:
      "Optimize multilingual websites with language-specific keyword research, localized content, correct URL structures and technical implementation.",
  },
  {
    icon: "🌐",
    title: "WordPress SEO",
    description:
      "Improve WordPress website performance, site structure, metadata, content optimization, indexing and technical SEO health.",
  },
  {
    icon: "🛍️",
    title: "Shopify SEO",
    description:
      "Optimize Shopify stores with product and collection SEO, metadata, structured data, site architecture and technical improvements.",
  },
  {
    icon: "🎬",
    title: "YouTube SEO & Video SEO",
    description:
      "Improve video discoverability through keyword research, titles, descriptions, thumbnails, video metadata and structured data.",
  },
  {
    icon: "🖼️",
    title: "Image SEO",
    description:
      "Optimize image file sizes, formats, alt text, filenames and image metadata to support website performance and image search visibility.",
  },
  {
    icon: "🏢",
    title: "Enterprise SEO",
    description:
      "Develop scalable SEO strategies for large websites, multiple categories, complex site structures and enterprise-level organic growth.",
  },
  {
    icon: "📊",
    title: "Programmatic SEO",
    description:
      "Plan scalable, data-driven landing page structures with unique value, quality content and technical SEO safeguards.",
  },
  {
    icon: "🛡️",
    title: "SEO Audit & Penalty Recovery",
    description:
      "Identify technical issues, content problems, backlink risks and search visibility drops, then create a structured recovery action plan.",
  },
  {
    icon: "✨",
    title: "SXO (Search Experience Optimization)",
    description:
      "Combine SEO and user experience improvements to make websites easier to navigate, understand and use after visitors arrive from search.",
  },
  {
    icon: "🧠",
    title: "LLMO (Large Language Model Optimization)",
    description:
      "Improve content clarity, entity consistency and authoritative information so large language models can better understand your brand and content.",
  },
  {
    icon: "🎙️",
    title: "Voice Search Optimization",
    description:
      "Target conversational queries and natural-language search intent with clear answers, structured content and relevant FAQs.",
  },
  {
    icon: "🤖",
    title: "AI Crawler Optimization",
    description:
      "Review website accessibility, content structure and crawler-related configurations to support appropriate discovery of your public content.",
  },
  {
    icon: "📱",
    title: "Mobile SEO",
    description:
      "Improve mobile usability, responsive layouts, mobile page speed and mobile-first indexing readiness.",
  },
  {
    icon: "📲",
    title: "App Store Optimization (ASO)",
    description:
      "Improve app store discoverability with keyword research, app descriptions, creative assets and listing optimization.",
  },
  {
    icon: "📰",
    title: "News SEO",
    description:
      "Optimize news content, article structure, publication details and relevant structured data for news search visibility.",
  },
  {
    icon: "🌟",
    title: "Google Discover Optimization",
    description:
      "Improve content quality, page experience and visual presentation to support eligibility and discovery in Google Discover.",
  },
  {
    icon: "⭐",
    title: "Reputation SEO",
    description:
      "Strengthen branded search presence through accurate business information, useful content and a responsible online reputation strategy.",
  },
  {
    icon: "🏬",
    title: "Franchise SEO",
    description:
      "Create scalable local SEO strategies for multiple franchise locations with consistent business information and location-specific relevance.",
  },
  {
    icon: "🤝",
    title: "B2B SEO",
    description:
      "Reach business decision-makers with industry-focused keyword research, service pages, educational content and lead-oriented SEO.",
  },
  {
    icon: "☁️",
    title: "SaaS SEO",
    description:
      "Grow software brand visibility through solution pages, feature pages, comparison content, product-led SEO and technical optimization.",
  },
  {
    icon: "🏥",
    title: "Healthcare SEO",
    description:
      "Improve healthcare website visibility through accurate service information, location pages, helpful content and trust-focused optimization.",
  },
  {
    icon: "🏠",
    title: "Real Estate SEO",
    description:
      "Target property buyers and sellers through location-focused keywords, property pages, project content and local search optimization.",
  },
  {
    icon: "🎓",
    title: "Education SEO",
    description:
      "Help schools, colleges, coaching institutes and educational platforms reach relevant students through search-focused content and local SEO.",
  },
  {
    icon: "⚖️",
    title: "Legal SEO",
    description:
      "Improve law firm visibility through practice-area pages, local search optimization, useful legal information and website improvements.",
  },
  {
    icon: "💼",
    title: "Finance SEO",
    description:
      "Build search visibility for finance-related businesses with clear service information, trust-focused content and technical optimization.",
  },
  {
    icon: "📈",
    title: "Lead Generation SEO",
    description:
      "Attract relevant organic visitors and improve conversion opportunities through targeted service pages, search intent and landing page optimization.",
  },
  {
    icon: "🔄",
    title: "SEO Migration",
    description:
      "Plan website migrations, URL changes, redirects, canonical tags and post-launch monitoring to reduce avoidable organic visibility losses.",
  },
  {
    icon: "📉",
    title: "SEO Analytics",
    description:
      "Measure organic traffic, keyword performance, search visibility and landing page results using relevant analytics and reporting tools.",
  },
  {
    icon: "🚀",
    title: "Conversion Rate Optimization",
    description:
      "Improve landing page clarity, calls to action, forms and user journeys to help turn more relevant website visitors into enquiries.",
  },
  {
    icon: "🔍",
    title: "Competitor SEO Analysis",
    description:
      "Study competitor keywords, content gaps, backlinks and search presence to identify practical opportunities for your website.",
  },
];

const locations = [
  {
    state: "Madhya Pradesh",
    featured: true,
    cities: [
      "Gwalior",
      "Indore",
      "Bhopal",
      "Jabalpur",
      "Guna",
      "Shivpuri",
      "Katni",
      "Chhatarpur",
      "Tikamgarh",
      "Bhind",
      "Morena",
      "Datia",
      "Sagar",
      "Ujjain",
      "Rewa",
      "Satna",
    ],
  },
  {
    state: "Uttar Pradesh",
    featured: true,
    cities: [
      "Noida",
      "Jhansi",
      "Mauranipur",
      "Lucknow",
      "Kanpur",
      "Agra",
      "Varanasi",
      "Prayagraj",
      "Gorakhpur",
      "Meerut",
      "Ghaziabad",
      "Mathura",
      "Bareilly",
    ],
  },
  {
    state: "Delhi NCR",
    cities: [
      "Delhi",
      "New Delhi",
      "Noida",
      "Greater Noida",
      "Ghaziabad",
      "Gurugram",
      "Faridabad",
    ],
  },
  {
    state: "Rajasthan",
    cities: ["Jaipur", "Kota", "Udaipur", "Jodhpur", "Ajmer", "Alwar"],
  },
  {
    state: "Maharashtra",
    cities: ["Mumbai", "Pune", "Nagpur", "Nashik", "Thane", "Navi Mumbai"],
  },
  {
    state: "Gujarat",
    cities: ["Ahmedabad", "Surat", "Vadodara", "Rajkot", "Gandhinagar"],
  },
  {
    state: "Other Indian Cities",
    cities: [
      "Bangalore",
      "Hyderabad",
      "Chennai",
      "Kolkata",
      "Chandigarh",
      "Ludhiana",
      "Dehradun",
      "Patna",
      "Ranchi",
      "Raipur",
      "Kochi",
      "Bhubaneswar",
    ],
  },
];

const nationalKeywords = [
  "SEO Company in India",
  "Best SEO Company in India",
  "SEO Agency in India",
  "SEO Services in India",
  "Professional SEO Services",
  "Digital Marketing Agency for SEO",
  "Affordable SEO Services in India",
  "Technical SEO Services in India",
  "Local SEO Company in India",
  "AI SEO Agency in India",
  "AEO Services in India",
  "GEO Services in India",
  "SEO Consultant in India",
  "E-commerce SEO Services in India",
  "Enterprise SEO Services in India",
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-yellow-400">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-extrabold leading-tight text-white md:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-5 leading-8 text-gray-400">{description}</p>
      )}
    </div>
  );
}

function CTASection({ compact = false }) {
  return (
    <section
      id="seo-contact"
      className={`mx-auto max-w-7xl px-5 ${compact ? "py-12" : "py-20"}`}
    >
      <div className="overflow-hidden rounded-3xl border border-yellow-500/30 bg-gradient-to-br from-[#201900] via-[#111111] to-[#080808] px-6 py-12 text-center shadow-2xl shadow-yellow-500/5 md:px-14">
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-yellow-400">
          Let's Grow Your Business
        </p>
        <h2 className="mx-auto max-w-3xl text-3xl font-extrabold text-white md:text-5xl">
          Ready to Improve Your Website's Google Rankings?
        </h2>
        <p className="mx-auto mt-5 max-w-2xl leading-8 text-gray-300">
          Discuss your business goals with our team. Get a practical SEO
          consultation focused on your website, audience and growth
          opportunities.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-yellow-400 px-8 py-4 font-bold text-black transition hover:bg-yellow-300"
          >
            Get Free SEO Consultation
          </a>
          <a
            href={`tel:${phoneNumber}`}
            className="rounded-full border border-yellow-400 px-8 py-4 font-bold text-yellow-400 transition hover:bg-yellow-400 hover:text-black"
          >
            Call Our SEO Experts
          </a>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-white/30 px-8 py-4 font-bold text-white transition hover:border-yellow-400 hover:text-yellow-400"
          >
            WhatsApp Us
          </a>
        </div>
        <p className="mt-6 text-sm text-gray-400">Call: +91 7905336924</p>
      </div>
    </section>
  );
}

function ServiceCard({ service, index }) {
  return (
    <article className="group rounded-2xl border border-white/10 bg-[#111111] p-6 transition duration-300 hover:-translate-y-1 hover:border-yellow-400/60 hover:bg-[#171717]">
      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl border border-yellow-400/20 bg-yellow-400/10 text-3xl">
        {service.icon}
      </div>
      <p className="mb-2 text-xs font-bold uppercase tracking-widest text-yellow-400">
        SEO SERVICE {String(index + 1).padStart(2, "0")}
      </p>
      <h3 className="mb-3 text-xl font-bold text-white">{service.title}</h3>
      <p className="mb-5 text-sm leading-7 text-gray-400">
        {service.description}
      </p>
      <a
        href="#seo-contact"
        className="inline-flex items-center gap-2 text-sm font-bold text-yellow-400 transition group-hover:gap-3"
      >
        Explore Service <span aria-hidden="true">→</span>
      </a>
    </article>
  );
}

function LocationAccordion({ item, isOpen, onToggle }) {
  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-[#111111]">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between gap-4 p-5 text-left transition hover:bg-white/5"
      >
        <span className="flex items-center gap-3">
          <span className="text-xl">📍</span>
          <span className="font-bold text-white">{item.state}</span>
          {item.featured && (
            <span className="rounded-full bg-yellow-400/10 px-3 py-1 text-xs font-bold text-yellow-400">
              Featured
            </span>
          )}
        </span>
        <span className="text-xl text-yellow-400">{isOpen ? "−" : "+"}</span>
      </button>

      {isOpen && (
        <div className="border-t border-white/10 px-5 py-5">
          <div className="flex flex-wrap gap-2">
            {item.cities.map((city) => (
              <span
                key={`${item.state}-${city}`}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-300 transition hover:border-yellow-400/50 hover:text-yellow-400"
              >
                {city}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function SeoServicesPage() {
  const [showAll, setShowAll] = useState(false);
  const [openLocations, setOpenLocations] = useState([
    "Madhya Pradesh",
    "Uttar Pradesh",
  ]);

  useEffect(() => {
    document.title =
      "SEO Services Company in India | Technical, Local & AI SEO - PR Digital";

    let description = document.querySelector('meta[name="description"]');

    if (!description) {
      description = document.createElement("meta");
      description.name = "description";
      document.head.appendChild(description);
    }

    description.content =
      "Explore professional SEO services by PR Digital Marketing Agency & Academy. Technical SEO, Local SEO, Google Maps SEO, E-commerce SEO, AI SEO, AEO and GEO services across India.";
  }, []);

  const toggleLocation = (state) => {
    setOpenLocations((current) =>
      current.includes(state)
        ? current.filter((item) => item !== state)
        : [...current, state],
    );
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#080808] text-white">
      {/* HERO SECTION */}
      <section className="relative px-5 pb-20 pt-24 md:pb-28 md:pt-32">
        <div className="pointer-events-none absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-yellow-500/10 blur-[130px]" />

        <div className="relative mx-auto max-w-5xl text-center">
          <div className="mb-7 inline-flex rounded-full border border-yellow-400/30 bg-yellow-400/10 px-5 py-2 text-sm font-semibold text-yellow-400">
            PR DIGITAL MARKETING AGENCY & ACADEMY
          </div>

          <h1 className="text-4xl font-black leading-tight text-white md:text-6xl lg:text-7xl">
            Professional SEO Services to
            <span className="block text-yellow-400">
              Grow Your Business Online
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-3xl text-base leading-8 text-gray-300 md:text-lg">
            Improve your online visibility with strategic SEO solutions. From
            Technical SEO and Local SEO to E-commerce SEO, AI SEO, AEO and GEO
            optimization, we help businesses build a stronger organic search
            presence.
          </p>

          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-yellow-400 px-8 py-4 font-bold text-black transition hover:bg-yellow-300"
            >
              Get Free SEO Consultation
            </a>
            <a
              href={`tel:${phoneNumber}`}
              className="rounded-full border border-yellow-400 px-8 py-4 font-bold text-yellow-400 transition hover:bg-yellow-400 hover:text-black"
            >
              Call Our SEO Experts
            </a>
          </div>

          <p className="mt-6 text-sm text-gray-400">
            Serving businesses across India | Based in Gwalior, Madhya Pradesh
          </p>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="border-y border-white/10 bg-[#0e0e0e] px-5 py-16">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 md:items-center">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-yellow-400">
              Search Engine Optimization
            </p>
            <h2 className="text-3xl font-extrabold leading-tight md:text-4xl">
              Build Long-Term Organic Growth with the Right SEO Strategy
            </h2>
          </div>
          <div className="leading-8 text-gray-400">
            <p>
              Search engine optimization is more than adding keywords to website
              pages. It involves understanding your audience, improving website
              performance, creating useful content and making your business
              easier to discover online.
            </p>
            <p className="mt-4">
              PR Digital Marketing Agency & Academy offers SEO solutions
              designed around your business objectives, industry, target
              locations and competition.
            </p>
          </div>
        </div>
      </section>

      {/* MAIN SIX SERVICES */}
      <section className="mx-auto max-w-7xl px-5 py-20">
        <SectionHeading
          eyebrow="Our SEO Expertise"
          title="Our Main SEO Services"
          description="Explore our core SEO solutions to improve website visibility, search relevance and organic growth opportunities."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {mainServices.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </div>

        {/* LOAD MORE */}
        <div className="mt-12 text-center">
          <button
            type="button"
            onClick={() => setShowAll((current) => !current)}
            aria-expanded={showAll}
            className="rounded-full border-2 border-yellow-400 px-9 py-4 text-sm font-extrabold tracking-widest text-yellow-400 transition hover:bg-yellow-400 hover:text-black"
          >
            {showAll ? "SHOW LESS SEO SERVICES ↑" : "LOAD MORE SEO SERVICES ↓"}
          </button>
          <p className="mt-4 text-sm text-gray-500">
            {showAll
              ? "You are viewing all our SEO services."
              : "Explore 33 additional specialized SEO solutions."}
          </p>
        </div>

        {showAll && (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {additionalServices.map((service, index) => (
              <ServiceCard
                key={service.title}
                service={service}
                index={index + mainServices.length}
              />
            ))}
          </div>
        )}
      </section>

      {/* CTA AFTER MAIN SERVICES */}
      <CTASection compact />

      {/* AI SEO / AEO / GEO */}
      <section className="border-y border-white/10 bg-[#101010] px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="The Future of Search"
            title="AI SEO, AEO & GEO Optimization"
            description="Search experiences are evolving. Make your website content clear, useful and structured for both traditional search engines and emerging AI-powered discovery experiences."
          />

          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                icon: "🤖",
                title: "AI SEO",
                text: "Develop helpful, well-structured content and strengthen your website's topical relevance for evolving search experiences.",
              },
              {
                icon: "💬",
                title: "AEO",
                text: "Answer Engine Optimization focuses on clear answers, useful FAQs and structured information that address user questions.",
              },
              {
                icon: "🌐",
                title: "GEO",
                text: "Generative Engine Optimization focuses on making brand information and content understandable and useful in generative AI search experiences.",
              },
            ].map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-white/10 bg-[#080808] p-8 text-center transition hover:border-yellow-400/50"
              >
                <div className="mb-5 text-4xl">{item.icon}</div>
                <h3 className="mb-3 text-2xl font-bold text-yellow-400">
                  {item.title}
                </h3>
                <p className="leading-7 text-gray-400">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA AFTER AI SECTION */}
      <CTASection compact />

      {/* INDIA LOCATIONS */}
      <section className="bg-[#0e0e0e] px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Our Service Locations"
            title="SEO Company & SEO Services Across India"
            description="PR Digital Marketing provides professional SEO services to businesses across India. Whether you are a startup, local business, established company or e-commerce brand, our SEO strategies are designed to improve online visibility, attract relevant customers and support sustainable growth. From Madhya Pradesh and Uttar Pradesh to major business hubs across India, we offer Technical SEO, Local SEO, AI SEO, AEO, GEO and organic growth solutions. Our team works remotely across India, with a focus on relevant local markets and business requirements."
          />

          <div className="mx-auto max-w-4xl space-y-4">
            {locations.map((item) => (
              <LocationAccordion
                key={item.state}
                item={item}
                isOpen={openLocations.includes(item.state)}
                onToggle={() => toggleLocation(item.state)}
              />
            ))}
          </div>

          <div className="mx-auto mt-14 max-w-5xl">
            <h3 className="mb-6 text-center text-2xl font-bold text-white">
              SEO Services for Businesses Across India
            </h3>
            <div className="flex flex-wrap justify-center gap-3">
              {nationalKeywords.map((keyword) => (
                <span
                  key={keyword}
                  className="rounded-full border border-yellow-400/20 bg-yellow-400/5 px-4 py-2 text-sm text-gray-300"
                >
                  {keyword}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SEO PROCESS */}
      <section className="border-y border-white/10 bg-[#101010] px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="How We Work"
            title="Our SEO Process"
            description="A clear, practical workflow focused on improving your website's search visibility and attracting relevant visitors."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              [
                "01",
                "SEO Audit",
                "Review website health, indexing, content, performance and current search visibility.",
              ],
              [
                "02",
                "Keyword Research",
                "Identify relevant keywords based on search intent, competition and business goals.",
              ],
              [
                "03",
                "Strategy & Planning",
                "Create a prioritized roadmap for technical, on-page, local and content SEO.",
              ],
              [
                "04",
                "Implementation",
                "Apply agreed website improvements, content updates and local SEO optimizations.",
              ],
              [
                "05",
                "Monitoring",
                "Track organic performance, keyword visibility, technical health and important landing pages.",
              ],
              [
                "06",
                "Continuous Improvement",
                "Use performance insights to refine the strategy and identify new opportunities.",
              ],
            ].map(([number, title, description]) => (
              <article
                key={number}
                className="rounded-2xl border border-white/10 bg-[#080808] p-7 transition hover:border-yellow-400/50"
              >
                <p className="mb-4 text-sm font-black tracking-[0.2em] text-yellow-400">
                  {number}
                </p>
                <h3 className="mb-3 text-xl font-bold text-white">{title}</h3>
                <p className="text-sm leading-7 text-gray-400">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SEO FAQ */}
      <section className="mx-auto max-w-5xl px-5 py-20">
        <SectionHeading
          eyebrow="Frequently Asked Questions"
          title="SEO Services – FAQs"
          description="Answers to common questions about SEO services, timelines and the way we work."
        />
        <div className="space-y-3">
          {[
            [
              "What are SEO services?",
              "SEO services improve a website's visibility in organic search through technical improvements, useful content, keyword strategy, on-page optimization and relevant authority building.",
            ],
            [
              "How long does SEO take to show results?",
              "SEO timelines vary by website condition, competition, industry and the work required. Meaningful progress usually takes consistent effort over several months; rankings cannot be guaranteed.",
            ],
            [
              "Do you provide Local SEO in Gwalior?",
              "Yes. Local SEO support can include Google Business Profile optimization, local keyword research, location-focused website content and guidance on business citations and reviews.",
            ],
            [
              "Can you work with Shopify and WordPress websites?",
              "Yes. SEO work can be planned for platforms such as Shopify and WordPress, including site structure, metadata, content, product or service pages and technical improvements.",
            ],
            [
              "Do you guarantee first-page Google rankings?",
              "No ethical SEO provider can guarantee a specific Google ranking. We focus on sound SEO practices, measurable improvements and transparent reporting.",
            ],
            [
              "How can I get an SEO consultation?",
              "Contact PR Digital Marketing Agency through the consultation or WhatsApp buttons on this page to discuss your website, target locations and business goals.",
            ],
          ].map(([question, answer]) => (
            <details
              key={question}
              className="group rounded-xl border border-white/10 bg-[#111111] p-5 open:border-yellow-400/40"
            >
              <summary className="cursor-pointer list-none pr-8 font-bold text-white marker:hidden">
                <span className="flex items-center justify-between gap-4">
                  {question}
                  <span className="text-xl text-yellow-400 transition group-open:rotate-45">
                    +
                  </span>
                </span>
              </summary>
              <p className="mt-4 border-t border-white/10 pt-4 text-sm leading-7 text-gray-400">
                {answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="mx-auto max-w-7xl px-5 py-20">
        <SectionHeading
          eyebrow="Why Work With Us"
          title="A Practical SEO Approach for Your Business"
          description="Our focus is on building a relevant, technically sound and user-friendly online presence through planned SEO activities."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            [
              "🎯",
              "Business-Focused Strategy",
              "SEO planning based on your industry, audience and business objectives.",
            ],
            [
              "🔧",
              "Technical Improvements",
              "Focus on website structure, crawling, indexing and performance.",
            ],
            [
              "📍",
              "Local Market Focus",
              "Location-oriented SEO strategies for relevant customers and markets.",
            ],
            [
              "📊",
              "Performance Tracking",
              "Monitor important SEO metrics and identify opportunities for improvement.",
            ],
          ].map(([icon, title, text]) => (
            <div
              key={title}
              className="rounded-2xl border border-white/10 bg-[#111111] p-6"
            >
              <div className="mb-4 text-3xl">{icon}</div>
              <h3 className="mb-3 font-bold text-white">{title}</h3>
              <p className="text-sm leading-7 text-gray-400">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-5 pb-10 pt-10">
        <div className="mx-auto max-w-5xl text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-yellow-400">
            Start Growing Organically
          </p>
          <h2 className="text-3xl font-black leading-tight md:text-5xl">
            Looking for the Best SEO Company for Your Business?
          </h2>
          <p className="mx-auto mt-6 max-w-3xl leading-8 text-gray-400">
            Improve your search visibility, attract relevant organic traffic,
            strengthen your Google Maps presence and prepare your business for
            evolving AI search experiences. Let's discuss an SEO strategy
            aligned with your business goals.
          </p>
        </div>
      </section>

      <CTASection />

      {/* BUSINESS INFORMATION */}
      <section className="border-t border-white/10 bg-[#050505] px-5 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 text-center md:flex-row md:text-left">
          <div>
            <h3 className="text-lg font-extrabold text-white">
              PR Digital Marketing Agency & Academy
            </h3>
            <p className="mt-2 text-sm text-gray-400">
              Head Office – Govindpuri, Gwalior, Madhya Pradesh, India
            </p>
            <p className="mt-1 text-sm text-gray-400">
              Professional Digital Marketing & SEO Services Across India
            </p>
          </div>
          <div className="flex flex-col gap-2 text-sm">
            <a
              href="https://prdigitalmarketing.com"
              target="_blank"
              rel="noreferrer"
              className="text-yellow-400 hover:text-yellow-300"
            >
              www.prdigitalmarketing.com
            </a>
            <a
              href={`tel:${phoneNumber}`}
              className="text-gray-300 hover:text-yellow-400"
            >
              +91 7905336924
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
