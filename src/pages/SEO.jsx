import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Code2,
  FileText,
  Link2,
  MapPin,
  ShoppingCart,
  Globe,
  Building2,
  PenTool,
  Target,
  ClipboardCheck,
  Sparkles,
  ArrowUpRight,
  ArrowRight,
  TrendingUp,
  BarChart3,
  MousePointerClick,
  Users,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Phone,
  ChartNoAxesCombined,
  ShieldCheck,
  BriefcaseBusiness,
  GraduationCap,
  Stethoscope,
  Utensils,
  Plane,
  Laptop,
  Store,
  Rocket,
} from "lucide-react";

const whatsappLink =
  "https://wa.me/917905336924?text=" +
  encodeURIComponent(
    "Hello PR Digital, I want a free SEO audit for my website.",
  );

const services = [
  {
    icon: Code2,
    number: "01",
    title: "Technical SEO",
    description:
      "Improve your website's technical foundation with crawlability, indexing, site speed and structured technical optimization.",
    benefits: ["Site Health", "Core Web Vitals", "Indexing"],
  },
  {
    icon: FileText,
    number: "02",
    title: "On-Page SEO",
    description:
      "Optimize page content, headings, metadata, internal links and page structure for search visibility.",
    benefits: ["Meta Optimization", "Content Structure", "Internal Links"],
  },
  {
    icon: Link2,
    number: "03",
    title: "Off-Page SEO",
    description:
      "Strengthen your website authority through ethical outreach, relevant mentions and quality link acquisition.",
    benefits: ["Authority Building", "Brand Mentions", "Outreach"],
  },
  {
    icon: MapPin,
    number: "04",
    title: "Local SEO",
    description:
      "Improve your local search presence and help nearby customers discover your business online.",
    benefits: ["Google Business Profile", "Local Keywords", "Local Visibility"],
  },
  {
    icon: ShoppingCart,
    number: "05",
    title: "E-commerce SEO",
    description:
      "Optimize product pages, categories and store architecture to improve organic product discovery.",
    benefits: ["Product SEO", "Category SEO", "Store Structure"],
  },
  {
    icon: Building2,
    number: "06",
    title: "Enterprise SEO",
    description:
      "Build scalable SEO strategies for large websites with complex structures and multiple business categories.",
    benefits: ["Scalable SEO", "Site Architecture", "Reporting"],
  },
  {
    icon: Globe,
    number: "07",
    title: "International SEO",
    description:
      "Prepare your website for international audiences with country and language-specific SEO strategies.",
    benefits: ["International Targeting", "Hreflang", "Global Content"],
  },
  {
    icon: PenTool,
    number: "08",
    title: "Content SEO",
    description:
      "Create search-focused content that answers customer questions and supports your business goals.",
    benefits: ["Content Strategy", "Topic Clusters", "Content Optimization"],
  },
  {
    icon: Target,
    number: "09",
    title: "Keyword Research",
    description:
      "Identify relevant search terms based on search intent, competition and your business objectives.",
    benefits: ["Search Intent", "Keyword Mapping", "Competitor Research"],
  },
  {
    icon: ClipboardCheck,
    number: "10",
    title: "Website SEO Audit",
    description:
      "Discover SEO issues and opportunities through a structured review of your website.",
    benefits: ["SEO Audit", "Issue Identification", "Action Plan"],
  },
  {
    icon: Link2,
    number: "11",
    title: "Link Building",
    description:
      "Develop a sustainable backlink strategy focused on relevance, quality and editorial value.",
    benefits: ["Quality Backlinks", "Digital PR", "Link Analysis"],
  },
  {
    icon: Sparkles,
    number: "12",
    title: "AI SEO & Search Optimization",
    description:
      "Prepare useful, structured content for evolving search experiences and AI-assisted discovery.",
    benefits: ["Content Clarity", "Entity Optimization", "Search Experience"],
  },
];

const advantages = [
  {
    icon: ChartNoAxesCombined,
    title: "Data-Driven Strategies",
    description:
      "SEO decisions guided by research, analytics and measurable business objectives.",
  },
  {
    icon: Target,
    title: "Customized Campaigns",
    description:
      "Strategies designed around your website, industry, competition and target audience.",
  },
  {
    icon: BarChart3,
    title: "Transparent Reporting",
    description:
      "Understand campaign activities, progress and important performance indicators.",
  },
  {
    icon: Users,
    title: "Experienced Professionals",
    description:
      "Work with a team focused on digital marketing, website development and SEO.",
  },
  {
    icon: ShieldCheck,
    title: "Ethical SEO Practices",
    description:
      "Sustainable optimization focused on search engine guidelines and genuine value.",
  },
  {
    icon: TrendingUp,
    title: "Long-Term Growth",
    description:
      "Build a stronger organic presence with consistent optimization and improvement.",
  },
  {
    icon: MousePointerClick,
    title: "Conversion Focus",
    description:
      "Make your website more useful for visitors and support meaningful enquiries.",
  },
  {
    icon: MessageCircle,
    title: "Dedicated Support",
    description:
      "Stay informed about your SEO work and get help when you need it.",
  },
];

const processSteps = [
  "Website Analysis",
  "Keyword Research",
  "Competitor Analysis",
  "SEO Strategy Planning",
  "On-Page Optimization",
  "Technical SEO Implementation",
  "Authority & Link Building",
  "Performance Tracking",
];

const processDescriptions = [
  "Review website structure, technical health and current search presence.",
  "Find relevant keywords based on customer needs and search intent.",
  "Understand competing websites and identify strategic opportunities.",
  "Build a prioritized SEO roadmap around business objectives.",
  "Improve page content, metadata, headings and internal links.",
  "Address technical issues that affect crawling, indexing and experience.",
  "Build relevant authority through ethical outreach and content.",
  "Review performance and refine the strategy using available data.",
];

const industries = [
  { icon: Building2, name: "Real Estate" },
  { icon: Stethoscope, name: "Healthcare" },
  { icon: GraduationCap, name: "Education" },
  { icon: ShoppingCart, name: "E-commerce" },
  { icon: Utensils, name: "Restaurants" },
  { icon: Plane, name: "Travel & Tourism" },
  { icon: Laptop, name: "IT Companies" },
  { icon: Store, name: "Local Businesses" },
  { icon: Rocket, name: "Startups" },
  { icon: BriefcaseBusiness, name: "Professional Services" },
];

const locations = [
  {
    region: "Madhya Pradesh",
    cities: [
      "Gwalior",
      "Indore",
      "Bhopal",
      "Jabalpur",
      "Ujjain",
      "Sagar",
      "Satna",
      "Rewa",
    ],
  },
  {
    region: "Other Indian Cities",
    cities: [
      "Delhi",
      "Noida",
      "Gurugram",
      "Mumbai",
      "Pune",
      "Jaipur",
      "Agra",
      "Lucknow",
      "Kanpur",
      "Chandigarh",
      "Ahmedabad",
      "Surat",
      "Bengaluru",
      "Hyderabad",
      "Chennai",
      "Kolkata",
      "Dehradun",
      "Nagpur",
    ],
  },
];

const faqs = [
  {
    question: "What are SEO services?",
    answer:
      "SEO services improve a website's visibility in organic search results through technical optimization, content improvements, keyword research and authority building.",
  },
  {
    question: "How does SEO help businesses grow?",
    answer:
      "SEO can help potential customers discover your business when they search for relevant products or services. It can support qualified website traffic, enquiries and brand visibility.",
  },
  {
    question: "How long does SEO take to show results?",
    answer:
      "SEO is a long-term process. Timelines depend on your website condition, competition, industry, content quality and optimization work. Meaningful improvements may take several months.",
  },
  {
    question: "What is Local SEO?",
    answer:
      "Local SEO helps businesses improve visibility in location-based searches through local website optimization, Google Business Profile improvements and relevant local information.",
  },
  {
    question: "Why is SEO important for small businesses?",
    answer:
      "SEO helps small businesses become discoverable when people search for related services. It can build long-term visibility and support customer acquisition.",
  },
  {
    question: "Do you provide SEO services in Gwalior?",
    answer:
      "Yes. PR Digital Marketing Agency is based in Govindpuri, Gwalior, and offers SEO and digital marketing solutions for businesses.",
  },
  {
    question: "Do you offer SEO services in other Indian cities?",
    answer:
      "We can discuss SEO requirements for businesses across India. The right strategy depends on the business, target market and service area.",
  },
  {
    question: "What is included in your SEO packages?",
    answer:
      "Depending on the selected scope, SEO work may include website audits, keyword research, on-page SEO, technical recommendations, content optimization and performance reporting.",
  },
  {
    question: "How can I get a free SEO audit?",
    answer:
      "Contact our team using the Free SEO Audit button and share your website URL. Our team can discuss your website and the next steps.",
  },
];

const reveal = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

function SectionHeading({ eyebrow, title, highlight, description }) {
  return (
    <motion.div
      variants={reveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55 }}
      className="mx-auto mb-14 max-w-3xl text-center"
    >
      <p className="mb-4 text-xs font-black uppercase tracking-[0.3em] text-[#ffc900]">
        {eyebrow}
      </p>

      <h2 className="text-3xl font-black leading-tight text-white md:text-5xl">
        {title}
        <span className="block text-[#ffc900]">{highlight}</span>
      </h2>

      {description && (
        <p className="mt-5 text-sm leading-8 text-gray-400 md:text-base">
          {description}
        </p>
      )}
    </motion.div>
  );
}

/* ==========================================
   SEO DASHBOARD
========================================== */

function SeoDashboard() {
  return (
    <div className="relative mx-auto w-full max-w-[550px]">
      <div className="absolute -inset-8 rounded-full bg-yellow-400/10 blur-[90px]" />

      <motion.div
        initial={{ opacity: 0, y: 25, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="relative rounded-3xl border border-yellow-500/25 bg-[#111111]/95 p-5 shadow-2xl shadow-black/50 backdrop-blur-xl md:p-7"
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-5">
          <div>
            <p className="text-xs font-bold text-gray-400">SEO PERFORMANCE</p>
            <h3 className="mt-1 text-lg font-black text-white">
              Search Overview
            </h3>
          </div>

          <span className="rounded-full border border-green-500/20 bg-green-500/10 px-3 py-2 text-[10px] font-bold text-green-400">
            SAMPLE UI
          </span>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3">
          {[
            { label: "Organic Clicks", value: "—", icon: MousePointerClick },
            { label: "Search Impressions", value: "—", icon: Search },
            { label: "Average Position", value: "—", icon: TrendingUp },
            { label: "Conversions", value: "—", icon: Target },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="rounded-2xl border border-white/10 bg-white/[0.035] p-4"
              >
                <Icon size={18} className="text-[#ffc900]" />

                <p className="mt-4 text-xl font-black text-white">
                  {item.value}
                </p>

                <p className="mt-1 text-[10px] text-gray-400">{item.label}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.035] p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm font-bold text-white">Organic Growth</p>
            <TrendingUp size={18} className="text-[#ffc900]" />
          </div>

          <div className="mt-5 flex h-28 items-end gap-2">
            {[28, 42, 35, 58, 48, 70, 62, 82, 72, 96, 85, 100].map(
              (height, index) => (
                <motion.div
                  key={index}
                  initial={{ height: 0 }}
                  animate={{ height: `${height}%` }}
                  transition={{ duration: 0.7, delay: index * 0.045 }}
                  className="flex-1 rounded-t-sm bg-gradient-to-t from-yellow-600/30 to-[#ffc900]"
                />
              ),
            )}
          </div>

          <p className="mt-3 text-[10px] text-gray-500">
            Illustrative interface only. No live analytics data is connected.
          </p>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, -9, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute -left-5 top-12 hidden rounded-xl border border-yellow-500/30 bg-[#171717] p-4 shadow-xl md:block"
      >
        <Search size={20} className="text-[#ffc900]" />
        <p className="mt-2 text-xs font-bold text-white">Keyword Strategy</p>
        <p className="mt-1 text-[10px] text-gray-500">Search intent</p>
      </motion.div>

      <motion.div
        animate={{ y: [0, 9, 0] }}
        transition={{ duration: 4.5, repeat: Infinity }}
        className="absolute -right-4 bottom-12 hidden rounded-xl border border-yellow-500/30 bg-[#171717] p-4 shadow-xl md:block"
      >
        <ChartNoAxesCombined size={20} className="text-[#ffc900]" />
        <p className="mt-2 text-xs font-bold text-white">SEO Strategy</p>
        <p className="mt-1 text-[10px] text-gray-500">Measure & improve</p>
      </motion.div>
    </div>
  );
}

/* ==========================================
   LOCATIONS EXPLORER
========================================== */

function LocationExplorer() {
  const [expanded, setExpanded] = useState(false);
  const [activeRegion, setActiveRegion] = useState(0);
  const [activeCity, setActiveCity] = useState(0);
  const [search, setSearch] = useState("");
  const [showAll, setShowAll] = useState(false);

  const currentCities = locations[activeRegion].cities;
  const allCities = locations.flatMap((region) => region.cities);

  const filteredCities = allCities.filter((city) =>
    city.toLowerCase().includes(search.toLowerCase().trim()),
  );

  const visibleCities = showAll ? filteredCities : filteredCities.slice(0, 8);

  const nextCity = () => {
    setActiveCity((previous) => (previous + 1) % currentCities.length);
  };

  const previousCity = () => {
    setActiveCity(
      (previous) =>
        (previous - 1 + currentCities.length) % currentCities.length,
    );
  };

  return (
    <section
      id="our-locations"
      className="border-y border-white/10 bg-[#101010] px-5 py-24 md:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <p className="mb-4 text-xs font-black tracking-[0.35em] text-[#ffc900]">
            OUR LOCATIONS
          </p>

          <h2 className="text-3xl font-black text-white md:text-5xl">
            GROWING BUSINESSES
            <span className="block text-[#ffc900]">ACROSS INDIA.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-gray-400">
            Helping Businesses Grow Digitally Across India with SEO and digital
            marketing solutions.
          </p>

          <button
            type="button"
            onClick={() => setExpanded((previous) => !previous)}
            className="mt-8 inline-flex items-center gap-3 rounded-lg bg-[#ffc900] px-7 py-4 text-sm font-black text-black transition hover:bg-white"
            aria-expanded={expanded}
          >
            {expanded ? "CLOSE LOCATIONS" : "EXPLORE OUR LOCATIONS"}

            <ChevronDown
              size={18}
              className={`transition-transform ${expanded ? "rotate-180" : ""}`}
            />
          </button>
        </div>

        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4 }}
              className="overflow-hidden"
            >
              <div className="mt-12">
                <div className="mb-8 flex flex-wrap justify-center gap-3">
                  {locations.map((region, index) => (
                    <button
                      type="button"
                      key={region.region}
                      onClick={() => {
                        setActiveRegion(index);
                        setActiveCity(0);
                      }}
                      className={`rounded-full border px-5 py-3 text-xs font-bold transition ${
                        activeRegion === index
                          ? "border-[#ffc900] bg-[#ffc900] text-black"
                          : "border-white/15 text-gray-300 hover:border-[#ffc900] hover:text-[#ffc900]"
                      }`}
                    >
                      {region.region}
                    </button>
                  ))}
                </div>

                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-[#ffc900]">
                      FEATURED CITY
                    </p>

                    <h3 className="mt-2 text-xl font-black text-white">
                      {locations[activeRegion].region}
                    </h3>
                  </div>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={previousCity}
                      aria-label="Previous city"
                      className="rounded-full border border-white/20 p-3 text-white transition hover:border-[#ffc900] hover:text-[#ffc900]"
                    >
                      <ChevronLeft size={18} />
                    </button>

                    <button
                      type="button"
                      onClick={nextCity}
                      aria-label="Next city"
                      className="rounded-full border border-white/20 p-3 text-white transition hover:border-[#ffc900] hover:text-[#ffc900]"
                    >
                      <ChevronRight size={18} />
                    </button>
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${activeRegion}-${activeCity}`}
                    initial={{ opacity: 0, x: 25 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -25 }}
                    className="rounded-3xl border border-yellow-500/25 bg-gradient-to-br from-[#211b08] to-[#111111] p-7 md:p-10"
                  >
                    <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
                      <div>
                        <span className="inline-flex items-center gap-2 text-xs font-bold text-[#ffc900]">
                          <MapPin size={15} />
                          {locations[activeRegion].region}, India
                        </span>

                        <h3 className="mt-4 text-3xl font-black text-white md:text-5xl">
                          Digital Marketing Company in{" "}
                          {currentCities[activeCity]}
                        </h3>

                        <p className="mt-4 max-w-xl text-sm leading-7 text-gray-400">
                          Explore SEO, local search optimization and digital
                          marketing solutions for businesses in{" "}
                          {currentCities[activeCity]}.
                        </p>

                        <a
                          href={`/contact?city=${encodeURIComponent(
                            currentCities[activeCity],
                          )}`}
                          className="mt-7 inline-flex items-center gap-2 rounded-lg bg-[#ffc900] px-6 py-3 text-xs font-black text-black transition hover:bg-white"
                        >
                          ENQUIRE FOR THIS CITY
                          <ArrowUpRight size={16} />
                        </a>
                      </div>

                      <div className="flex h-36 w-36 shrink-0 items-center justify-center self-center rounded-full border border-yellow-500/30 bg-yellow-400/10 md:h-48 md:w-48">
                        <MapPin size={64} className="text-[#ffc900]" />
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>

                <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {currentCities.map((city, index) => (
                    <button
                      type="button"
                      key={city}
                      onClick={() => setActiveCity(index)}
                      className={`rounded-xl border p-5 text-left transition hover:-translate-y-1 ${
                        activeCity === index
                          ? "border-[#ffc900] bg-yellow-400/10"
                          : "border-white/10 bg-white/[0.03] hover:border-yellow-500/40"
                      }`}
                    >
                      <MapPin size={18} className="text-[#ffc900]" />

                      <p className="mt-3 font-bold text-white">{city}</p>

                      <p className="mt-1 text-[10px] text-gray-500">
                        SEO & Digital Marketing
                      </p>
                    </button>
                  ))}
                </div>

                <div className="mt-12 border-t border-white/10 pt-8">
                  <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                    <div>
                      <h3 className="text-xl font-black text-white">
                        Explore All Cities
                      </h3>

                      <p className="mt-1 text-xs text-gray-500">
                        Search our service locations.
                      </p>
                    </div>

                    <input
                      type="search"
                      value={search}
                      onChange={(event) => {
                        setSearch(event.target.value);
                        setShowAll(false);
                      }}
                      placeholder="Search a city..."
                      aria-label="Search service locations"
                      className="w-full rounded-lg border border-white/15 bg-[#080808] px-5 py-3 text-sm text-white outline-none transition focus:border-[#ffc900] md:max-w-xs"
                    />
                  </div>

                  <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                    {visibleCities.map((city) => (
                      <a
                        key={city}
                        href={`/contact?city=${encodeURIComponent(city)}`}
                        className="rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3 text-xs font-semibold text-gray-300 transition hover:border-yellow-500/40 hover:text-[#ffc900]"
                      >
                        {city}
                        <ArrowUpRight className="ml-1 inline" size={13} />
                      </a>
                    ))}
                  </div>

                  {filteredCities.length === 0 && (
                    <p className="mt-5 text-sm text-gray-500">
                      No matching city found.
                    </p>
                  )}

                  {filteredCities.length > 8 && (
                    <button
                      type="button"
                      onClick={() => setShowAll((previous) => !previous)}
                      className="mt-6 text-xs font-bold text-[#ffc900] hover:text-white"
                    >
                      {showAll ? "SHOW LESS" : "VIEW ALL CITIES"} →
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

/* ==========================================
   FAQ SECTION
========================================== */

function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="seo-faq" className="px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="mb-4 text-xs font-black tracking-[0.3em] text-[#ffc900]">
            FAQ
          </p>

          <h2 className="text-3xl font-black leading-tight text-white md:text-5xl">
            QUESTIONS?
            <span className="block text-[#ffc900]">WE HAVE ANSWERS.</span>
          </h2>

          <p className="mt-6 text-sm leading-8 text-gray-400">
            Have questions about SEO, website optimization or digital growth?
            Explore some common questions or contact our team.
          </p>

          <a
            href="/contact"
            className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-[#ffc900] hover:text-white"
          >
            Ask our team
            <ArrowUpRight size={17} />
          </a>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={faq.question}
              className="overflow-hidden rounded-xl border border-white/10 bg-[#111111]"
            >
              <button
                type="button"
                onClick={() =>
                  setOpenIndex((previous) => (previous === index ? -1 : index))
                }
                aria-expanded={openIndex === index}
                className="flex w-full items-center justify-between gap-5 p-5 text-left"
              >
                <span className="text-sm font-bold text-white md:text-base">
                  {faq.question}
                </span>

                <ChevronDown
                  size={18}
                  className={`shrink-0 text-[#ffc900] transition-transform ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <p className="border-t border-white/10 px-5 py-5 text-sm leading-7 text-gray-400">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ==========================================
   SEO PAGE
========================================== */

function SEO() {
  useEffect(() => {
    const pageTitle = "SEO Services in Gwalior | PR Digital Marketing Agency";

    const pageDescription =
      "Explore SEO services by PR Digital Marketing Agency in Govindpuri, Gwalior, including technical SEO, local SEO, on-page SEO, content optimization and more.";

    const canonicalUrl = "https://www.prdigitalmarketing.com/seo-services";

    document.title = pageTitle;

    const setMeta = (attribute, key, content) => {
      let element = document.head.querySelector(`meta[${attribute}="${key}"]`);

      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attribute, key);
        document.head.appendChild(element);
      }

      element.setAttribute("content", content);
    };

    setMeta("name", "description", pageDescription);
    setMeta("name", "robots", "index, follow");

    setMeta("property", "og:type", "website");
    setMeta("property", "og:title", pageTitle);
    setMeta("property", "og:description", pageDescription);
    setMeta("property", "og:url", canonicalUrl);

    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", pageTitle);
    setMeta("name", "twitter:description", pageDescription);

    let canonical = document.head.querySelector('link[rel="canonical"]');

    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }

    canonical.setAttribute("href", canonicalUrl);

    const structuredData = {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "PR Digital Marketing Agency",
      url: "https://www.prdigitalmarketing.com/",
      description: pageDescription,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Gwalior",
        addressRegion: "Madhya Pradesh",
        addressCountry: "IN",
      },
    };

    let schemaScript = document.getElementById("pr-seo-page-schema");

    if (!schemaScript) {
      schemaScript = document.createElement("script");
      schemaScript.id = "pr-seo-page-schema";
      schemaScript.type = "application/ld+json";
      document.head.appendChild(schemaScript);
    }

    schemaScript.textContent = JSON.stringify(structuredData);
  }, []);

  return (
    <main className="overflow-hidden bg-[#080808] text-white">
      {/* HERO */}
      <section className="relative border-b border-white/10 px-5 py-20 md:px-10 md:py-28">
        <div className="pointer-events-none absolute -right-40 top-0 h-[500px] w-[500px] rounded-full bg-yellow-500/10 blur-[140px]" />

        <div className="pointer-events-none absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-yellow-500/[0.06] blur-[120px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-yellow-500/30 bg-yellow-400/5 px-4 py-2 text-[10px] font-black tracking-[0.2em] text-[#ffc900]"
            >
              <Sparkles size={14} />
              PR DIGITAL / SEO SERVICES
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl font-black leading-[1.12] md:text-6xl xl:text-7xl"
            >
              GWALIOR'S TRUSTED
              <span className="block text-[#ffc900]">DIGITAL MARKETING</span>&
              SEO AGENCY.
            </motion.h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-gray-400 md:text-lg">
              Grow Your Online Presence, Dominate Search Rankings & Generate
              More Business with Result-Driven SEO Strategies.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="/contact?service=SEO%20Audit"
                className="inline-flex items-center gap-2 rounded-lg bg-[#ffc900] px-7 py-4 text-sm font-black text-black shadow-lg shadow-yellow-500/10 transition hover:-translate-y-1 hover:bg-white"
              >
                GET FREE SEO AUDIT
                <ArrowUpRight size={17} />
              </a>

              <a
                href="#seo-services"
                className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-7 py-4 text-sm font-bold text-white transition hover:border-[#ffc900] hover:text-[#ffc900]"
              >
                EXPLORE SERVICES
                <ArrowRight size={17} />
              </a>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-4 border-t border-white/10 pt-7">
              {[
                ["12+", "SEO Solutions"],
                ["360°", "Growth Approach"],
                ["India", "Service Reach"],
              ].map(([value, label]) => (
                <div key={label}>
                  <p className="text-2xl font-black text-[#ffc900] md:text-3xl">
                    {value}
                  </p>

                  <p className="mt-1 text-[10px] text-gray-500 md:text-xs">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <SeoDashboard />
        </div>
      </section>

      {/* SERVICES */}
      <section id="seo-services" className="px-5 py-24 md:px-10">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="OUR SEO EXPERTISE"
            title="COMPLETE SEO"
            highlight="SOLUTIONS FOR GROWTH."
            description="From technical foundations to content strategy and local search, explore SEO solutions designed around your business goals."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <motion.article
                  key={service.number}
                  variants={reveal}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.45,
                    delay: (index % 3) * 0.06,
                  }}
                  className="group rounded-2xl border border-white/10 bg-[#111111] p-7 transition duration-300 hover:-translate-y-2 hover:border-yellow-500/50 hover:bg-[#17150d]"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-yellow-500/30 bg-yellow-400/10 text-[#ffc900] transition group-hover:bg-[#ffc900] group-hover:text-black">
                      <Icon size={23} />
                    </div>

                    <span className="text-3xl font-black text-white/10">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="mt-7 text-xl font-black text-white transition group-hover:text-[#ffc900]">
                    {service.title}
                  </h3>

                  <p className="mt-3 min-h-[84px] text-sm leading-7 text-gray-400">
                    {service.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {service.benefits.map((benefit) => (
                      <span
                        key={benefit}
                        className="rounded-full border border-white/10 px-3 py-2 text-[10px] text-gray-400"
                      >
                        {benefit}
                      </span>
                    ))}
                  </div>

                  <a
                    href={`/contact?service=${encodeURIComponent(
                      service.title,
                    )}`}
                    className="mt-7 inline-flex items-center gap-2 text-xs font-black text-[#ffc900] transition group-hover:gap-3"
                  >
                    LEARN MORE
                    <ArrowUpRight size={15} />
                  </a>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="border-y border-white/10 bg-[#101010] px-5 py-24 md:px-10">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="WHY PR DIGITAL"
            title="SEO WITH A"
            highlight="BUSINESS-FIRST APPROACH."
            description="Search visibility matters most when it supports real business goals. Our approach combines research, optimization and continuous improvement."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {advantages.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  variants={reveal}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.04 }}
                  className="rounded-2xl border border-white/10 bg-[#080808] p-6 transition hover:border-yellow-500/40"
                >
                  <Icon size={27} className="text-[#ffc900]" />

                  <h3 className="mt-5 font-black text-white">{item.title}</h3>

                  <p className="mt-3 text-xs leading-7 text-gray-400">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="px-5 py-24 md:px-10">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="HOW WE WORK"
            title="A CLEAR PROCESS."
            highlight="A STRONGER SEARCH PRESENCE."
            description="A structured SEO workflow helps us understand your website, prioritize opportunities and improve performance over time."
          />

          <div className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, index) => (
              <motion.div
                key={step}
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="relative rounded-2xl border border-white/10 bg-[#111111] p-7"
              >
                <span className="text-4xl font-black text-[#ffc900]/30">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="my-5 h-1 w-12 rounded-full bg-[#ffc900]" />

                <h3 className="text-lg font-black text-white">{step}</h3>

                <p className="mt-3 text-xs leading-6 text-gray-500">
                  {processDescriptions[index]}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PERFORMANCE PLACEHOLDERS */}
      <section className="border-y border-white/10 bg-[#101010] px-5 py-24 md:px-10">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="SEO PERFORMANCE"
            title="MEASURE WHAT"
            highlight="MATTERS."
            description="We focus on meaningful indicators that help businesses understand their search performance. Actual results will be added only after verified campaign data is available."
          />

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {[
              ["Organic Traffic", "Traffic trends from organic search"],
              ["Keyword Visibility", "Relevant keyword performance"],
              ["Search Impressions", "How often pages appear in search"],
              ["Business Enquiries", "Qualified leads and conversions"],
            ].map(([title, description]) => (
              <div
                key={title}
                className="rounded-2xl border border-yellow-500/20 bg-[#080808] p-7"
              >
                <TrendingUp size={24} className="text-[#ffc900]" />

                <p className="mt-5 text-lg font-black text-white">{title}</p>

                <p className="mt-3 text-xs leading-6 text-gray-500">
                  {description}
                </p>

                <p className="mt-6 border-t border-white/10 pt-4 text-[10px] font-bold tracking-widest text-gray-600">
                  REAL DATA TO BE ADDED
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-white/10 bg-[#080808] p-7 md:p-10">
            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
              <div>
                <p className="text-xs font-bold tracking-widest text-[#ffc900]">
                  CASE STUDIES
                </p>

                <h3 className="mt-3 text-2xl font-black text-white">
                  REAL WORK. VERIFIED RESULTS.
                </h3>

                <p className="mt-3 max-w-2xl text-sm leading-7 text-gray-400">
                  Client case studies, before-and-after comparisons and campaign
                  outcomes will be published after actual data and permissions
                  are verified.
                </p>
              </div>

              <a
                href="/contact"
                className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-[#ffc900]"
              >
                Discuss Your Goals
                <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="px-5 py-24 md:px-10">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="INDUSTRIES WE SERVE"
            title="SEO STRATEGIES FOR"
            highlight="DIFFERENT INDUSTRIES."
            description="Every industry has a different audience, search journey and competitive environment. SEO strategies should reflect those differences."
          />

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {industries.map((industry, index) => {
              const Icon = industry.icon;

              return (
                <motion.div
                  key={industry.name}
                  variants={reveal}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.035 }}
                  className="group rounded-2xl border border-white/10 bg-[#111111] p-6 text-center transition hover:-translate-y-1 hover:border-yellow-500/40"
                >
                  <Icon
                    size={28}
                    className="mx-auto text-[#ffc900] transition group-hover:scale-110"
                  />

                  <h3 className="mt-4 text-sm font-bold text-white">
                    {industry.name}
                  </h3>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FAQSection />

      {/* LOCATIONS — AFTER FAQ, BEFORE FINAL CTA */}
      <LocationExplorer />

      {/* FINAL CTA */}
      <section className="px-5 pb-24 md:px-10">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-yellow-500/30 bg-gradient-to-br from-[#211b08] via-[#15130c] to-[#101010] px-7 py-16 text-center md:px-16 md:py-20">
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-yellow-400/10 blur-[90px]" />

          <div className="relative">
            <p className="mb-5 text-xs font-black tracking-[0.3em] text-[#ffc900]">
              LET'S GROW TOGETHER
            </p>

            <h2 className="text-3xl font-black leading-tight text-white md:text-5xl">
              READY TO GROW YOUR BUSINESS
              <span className="block text-[#ffc900]">WITH SEO?</span>
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-gray-400 md:text-base">
              Let's build a powerful search presence that brings more
              visibility, qualified traffic and business opportunities.
            </p>

            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <a
                href="/contact?service=Free%20SEO%20Audit"
                className="inline-flex items-center gap-2 rounded-lg bg-[#ffc900] px-7 py-4 text-sm font-black text-black transition hover:-translate-y-1 hover:bg-white"
              >
                GET FREE SEO AUDIT
                <ArrowUpRight size={17} />
              </a>

              <a
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-7 py-4 text-sm font-bold text-white transition hover:border-[#ffc900] hover:text-[#ffc900]"
              >
                TALK TO SEO EXPERTS
                <Phone size={16} />
              </a>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-green-500/30 bg-green-500/10 px-7 py-4 text-sm font-bold text-green-400 transition hover:bg-green-500 hover:text-black"
              >
                WHATSAPP US
                <MessageCircle size={17} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FLOATING WHATSAPP */}
      <a
        href={whatsappLink}
        target="_blank"
        rel="noreferrer"
        aria-label="Contact PR Digital on WhatsApp"
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-xl shadow-green-500/20 transition hover:scale-110"
      >
        <MessageCircle size={27} />
      </a>
    </main>
  );
}

export default SEO;
