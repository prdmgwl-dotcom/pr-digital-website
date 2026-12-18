import { Link, useParams } from "react-router-dom";
import { useMemo, useState } from "react";

/* =========================================
   CLIENT LOGOS
========================================= */

const clients = [
  {
    name: "Karnataka Cafe",
    logo: "/images/clients/karnataka-cafe.png",
    category: "Food & Beverage",
    industry: "Food & Beverage",
    city: "Gwalior",
    color: "#e65b24",
  },
  {
    name: "Parth IAS Academy",
    logo: "/images/clients/parth-ias.png",
    category: "Education",
    industry: "Education & Coaching",
    city: "Gwalior",
    color: "#d5a324",
  },
  {
    name: "Sparsh WebTech",
    logo: "/images/clients/sparsh-webtech.png",
    category: "Technology",
    industry: "Technology & Web Development",
    city: "Gwalior",
    color: "#12C8F5",
  },
  {
    name: "Taste of Town",
    logo: "/images/clients/taste-of-town.png",
    category: "Food & Beverage",
    industry: "Restaurant",
    city: "Damoh",
    color: "#dc6535",
  },
  {
    name: "Maa Bhawani Green Field Solar Energy",
    logo: "/images/clients/maa-bhawani-solar.png",
    category: "Others",
    industry: "Solar & Renewable Energy",
    city: "Gwalior",
    color: "#23965a",
  },
  {
    name: "Vinodha Estates",
    logo: "/images/clients/vinodha-estates.png",
    category: "Real Estate",
    industry: "Real Estate",
    city: "Gwalior",
    color: "#c5a35a",
  },
  {
    name: "Gro Media Agency",
    category: "Technology",
    industry: "Digital Media",
    city: "Gwalior",
    color: "#ffc900",
  },
  {
    name: "Gravitas Edge Consulting",
    category: "Professional Services",
    industry: "Consulting",
    city: "Hyderabad",
    color: "#ffc900",
  },
  {
    name: "Praction Networks",
    category: "Technology",
    industry: "Networking",
    city: "Noida",
    color: "#ffc900",
  },
  {
    name: "Bit Fiber",
    category: "Technology",
    industry: "Technology",
    city: "Noida",
    color: "#ffc900",
  },
  {
    name: "Pluss",
    category: "Healthcare",
    industry: "Healthcare",
    city: "Noida",
    color: "#ffc900",
  },
  {
    name: "Qurvii",
    category: "Others",
    industry: "Business Partner",
    city: "Noida",
    color: "#ffc900",
  },
  {
    name: "Rarra",
    category: "Retail & Lifestyle",
    industry: "Brand Partner",
    city: "",
    color: "#ffc900",
  },
  {
    name: "Avnikk",
    category: "Retail & Lifestyle",
    industry: "Brand Partner",
    city: "",
    color: "#ffc900",
  },
  {
    name: "Go Boujee Lifestyle",
    category: "Retail & Lifestyle",
    industry: "Lifestyle",
    city: "Mumbai",
    color: "#ffc900",
  },
  {
    name: "Adrak Cha",
    category: "Food & Beverage",
    industry: "Food & Beverage",
    city: "Gwalior",
    color: "#ffc900",
  },
  {
    name: "Royal Pet Mart",
    category: "Retail & Lifestyle",
    industry: "Pet Care",
    city: "Gwalior",
    color: "#ffc900",
  },
  {
    name: "KLM Hospital",
    category: "Healthcare",
    industry: "Hospital",
    city: "Gwalior",
    color: "#ffc900",
  },
  {
    name: "KLM Spine Clinic",
    category: "Healthcare",
    industry: "Clinic",
    city: "Gwalior",
    color: "#ffc900",
  },
  {
    name: "KLM Eye Clinic",
    category: "Healthcare",
    industry: "Clinic",
    city: "Gwalior",
    color: "#ffc900",
  },
  {
    name: "LN Hospital",
    category: "Healthcare",
    industry: "Hospital",
    city: "Gwalior",
    color: "#ffc900",
  },
  {
    name: "Dr. Devaliya Clinic",
    category: "Healthcare",
    industry: "Clinic",
    city: "Gwalior",
    color: "#ffc900",
  },
  {
    name: "WFCC – Dr. Yogita Verma",
    category: "Healthcare",
    industry: "Healthcare",
    city: "Gwalior",
    color: "#ffc900",
  },
  {
    name: "K2 Farms",
    category: "Others",
    industry: "Agriculture",
    city: "Gwalior",
    color: "#ffc900",
  },
  {
    name: "Udderly Fresh Dairy",
    category: "Food & Beverage",
    industry: "Dairy",
    city: "Tekanpur",
    color: "#ffc900",
  },
  {
    name: "Shiv Siddh Park",
    category: "Real Estate",
    industry: "Real Estate",
    city: "Gwalior",
    color: "#ffc900",
  },
  {
    name: "Krishnani Developers",
    category: "Real Estate",
    industry: "Real Estate",
    city: "Guna",
    color: "#ffc900",
  },
  {
    name: "Shri Krishnani Sea View",
    category: "Real Estate",
    industry: "Real Estate",
    city: "Gokarna, Karnataka",
    color: "#ffc900",
  },
  {
    name: "Shanti Heritage",
    category: "Real Estate",
    industry: "Real Estate",
    city: "Guna",
    color: "#ffc900",
  },
  {
    name: "Shri Ramacharya Wellness",
    category: "Healthcare",
    industry: "Wellness",
    city: "Mauranipur",
    color: "#ffc900",
  },
  {
    name: "PrintDeer 360",
    category: "Retail & Lifestyle",
    industry: "Corporate Gifting",
    city: "Gwalior",
    color: "#ffc900",
  },
  {
    name: "Urban Ortho",
    category: "Healthcare",
    industry: "Orthopedics",
    city: "Bhopal",
    color: "#ffc900",
  },
  {
    name: "Shri Ram Dental Depot",
    category: "Healthcare",
    industry: "Dental Supplies",
    city: "Gwalior",
    color: "#ffc900",
  },
  {
    name: "Ved Trade Academy",
    category: "Education",
    industry: "Training",
    city: "Gwalior",
    color: "#ffc900",
  },
  {
    name: "Future Line Trading Institute",
    category: "Education",
    industry: "Training",
    city: "Gwalior",
    color: "#ffc900",
  },
  {
    name: "Zint",
    category: "Retail & Lifestyle",
    industry: "Brand Partner",
    city: "Gwalior",
    color: "#ffc900",
  },
  {
    name: "Apresbath Products",
    category: "Retail & Lifestyle",
    industry: "Bathroom Products",
    city: "Gwalior",
    color: "#ffc900",
  },
  {
    name: "Green Ways Infra",
    category: "Real Estate",
    industry: "Infrastructure",
    city: "Malanpur, Gwalior",
    color: "#ffc900",
  },
  {
    name: "Healing Solutions",
    category: "Healthcare",
    industry: "Healthcare",
    city: "Gwalior",
    color: "#ffc900",
  },
  {
    name: "Recruite Belief",
    category: "Professional Services",
    industry: "Recruitment",
    city: "",
    color: "#ffc900",
  },
  {
    name: "Dunhill",
    category: "Others",
    industry: "Brand Partner",
    city: "",
    color: "#ffc900",
  },
  {
    name: "SanskritiSetu",
    category: "Education",
    industry: "Education",
    city: "",
    color: "#ffc900",
  },
  {
    name: "Ashi Sales",
    category: "Retail & Lifestyle",
    industry: "Sales & Distribution",
    city: "",
    color: "#ffc900",
  },
  {
    name: "KH2 Digital",
    category: "Technology",
    industry: "Digital Services",
    city: "Indore",
    color: "#ffc900",
  },
  {
    name: "Dim Dense",
    category: "Others",
    industry: "Brand Partner",
    city: "Moradabad",
    color: "#ffc900",
  },
  {
    name: "Indicore",
    category: "Technology",
    industry: "Business",
    city: "Gwalior",
    color: "#ffc900",
  },
  {
    name: "Ayansi Arts",
    category: "Retail & Lifestyle",
    industry: "Arts & Creative",
    city: "Gwalior",
    color: "#ffc900",
  },
  {
    name: "Prime Arc",
    category: "Professional Services",
    industry: "Business",
    city: "Chandigarh",
    color: "#ffc900",
  },
  {
    name: "Elite Canada",
    category: "Professional Services",
    industry: "Brand Partner",
    city: "",
    color: "#ffc900",
  },
  {
    name: "Home Cleaning",
    category: "Professional Services",
    industry: "Home Services",
    city: "Shivpuri",
    color: "#ffc900",
  },
  {
    name: "Vedixam",
    category: "Education",
    industry: "Education",
    city: "Delhi",
    color: "#ffc900",
  },
  {
    name: "Very Essential",
    category: "Retail & Lifestyle",
    industry: "Retail",
    city: "Indore",
    color: "#ffc900",
  },
  {
    name: "Think For Travel",
    category: "Professional Services",
    industry: "Travel",
    city: "Indore",
    color: "#ffc900",
  },
  {
    name: "Mannu Walia Auto Repair",
    category: "Professional Services",
    industry: "Automobile",
    city: "Gwalior",
    color: "#ffc900",
  },
  {
    name: "Kaam Wale Expert",
    category: "Professional Services",
    industry: "Home Services",
    city: "Gwalior",
    color: "#ffc900",
  },
  {
    name: "Sankat Mochan Physiotherapy",
    category: "Healthcare",
    industry: "Physiotherapy",
    city: "Gwalior",
    color: "#ffc900",
  },
  {
    name: "Trinity",
    category: "Others",
    industry: "Brand Partner",
    city: "Gwalior",
    color: "#ffc900",
  },
  {
    name: "Junaid Traders",
    category: "Retail & Lifestyle",
    industry: "Trading",
    city: "Hardoi",
    color: "#ffc900",
  },
  {
    name: "Shri Ramjanki Sanitary Wares",
    category: "Retail & Lifestyle",
    industry: "Sanitary Wares",
    city: "Bhind",
    color: "#ffc900",
  },
];

/* =========================================
   INDUSTRIES
========================================= */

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

/* =========================================
   SUCCESS STORIES DATA
   Add verified results when available.
========================================= */

const successStories = [
  {
    slug: "karnataka-cafe",
    name: "Karnataka Cafe",
    logo: "/images/clients/karnataka-cafe.png",
    industry: "Food & Restaurant",
    overview:
      "A food and restaurant brand focused on presenting its South Indian food offerings through a clear digital identity and engaging online communication.",
    feedback:
      "The project focuses on creative presentation, consistent brand communication and making the restaurant's digital presence more engaging.",
    challenge:
      "Presenting the restaurant's food offerings and brand identity consistently across digital platforms.",
    solution:
      "A coordinated digital approach using creative content, social media communication and online brand presentation.",
    services: [
      "Social Media Marketing",
      "Creative Designing",
      "Brand Promotion",
      "Digital Marketing",
    ],
  },
  {
    slug: "parth-ias",
    name: "Parth IAS Academy",
    logo: "/images/clients/parth-ias.png",
    industry: "Education & Coaching",
    overview:
      "An educational and coaching brand that needs a professional digital identity to communicate its academic offerings and connect with students.",
    feedback:
      "The project focuses on clear educational communication, professional creatives and a consistent digital brand presence.",
    challenge:
      "Communicating educational information in an organised, engaging and easy-to-understand format.",
    solution:
      "A structured digital communication approach with educational creatives, brand presentation and promotional content.",
    services: [
      "Digital Marketing",
      "Creative Designing",
      "Social Media Marketing",
      "Brand Promotion",
    ],
  },
  {
    slug: "sparsh-webtech",
    name: "Sparsh WebTech",
    logo: "/images/clients/sparsh-webtech.png",
    industry: "Technology & Web Development",
    overview:
      "A technology and web development brand offering digital solutions, website development and online business services.",
    feedback:
      "The project highlights the importance of a professional online identity, clear service presentation and consistent digital communication.",
    challenge:
      "Presenting technical services in a professional way that is easy for potential customers to understand.",
    solution:
      "A digital-first brand presentation with website-focused communication, service promotion and creative marketing.",
    services: ["Website Development", "SEO", "Digital Marketing", "Branding"],
  },
  {
    slug: "taste-of-town",
    name: "Taste of Town",
    logo: "/images/clients/taste-of-town.png",
    industry: "Food & Restaurant",
    overview:
      "A food brand focused on promoting its menu, food offerings and restaurant identity through digital platforms.",
    feedback:
      "The project is centred on attractive food presentation, consistent promotional communication and a recognisable online presence.",
    challenge:
      "Making food products and restaurant offerings visually engaging for audiences across digital platforms.",
    solution:
      "Creative food promotions, social media content and a consistent digital brand communication strategy.",
    services: [
      "Social Media Marketing",
      "Food Creative Designing",
      "Digital Promotion",
      "Brand Awareness",
    ],
  },
  {
    slug: "maa-bhawani-solar",
    name: "Maa Bhawani Green Field Solar Energy",
    logo: "/images/clients/maa-bhawani-solar.png",
    industry: "Solar & Renewable Energy",
    overview:
      "A solar energy business focused on communicating renewable energy solutions, solar panel offerings and customer awareness.",
    feedback:
      "The project focuses on presenting solar energy solutions through informative creatives and clear digital communication.",
    challenge:
      "Explaining solar energy solutions, product benefits and customer information in an accessible format.",
    solution:
      "Informative promotional creatives, solar-focused digital content and consistent brand communication.",
    services: [
      "Digital Marketing",
      "Creative Designing",
      "Lead Generation",
      "Brand Promotion",
    ],
  },
  {
    slug: "vinodha-estates",
    name: "Vinodha Estates",
    logo: "/images/clients/vinodha-estates.png",
    industry: "Real Estate",
    overview:
      "A real estate brand focused on presenting property offerings and building a professional digital identity for prospective customers.",
    feedback:
      "The project highlights property presentation, visual communication and a consistent digital presence for the real estate brand.",
    challenge:
      "Presenting property information and real estate offerings in a clear and visually appealing manner.",
    solution:
      "Real estate promotional creatives, digital brand communication and property-focused marketing content.",
    services: [
      "Real Estate Marketing",
      "Digital Promotion",
      "Creative Designing",
      "Brand Awareness",
    ],
  },
];

/* =========================================
   CLIENT TESTIMONIALS
   Based on the review text shared by user.
========================================= */

const testimonials = [
  {
    name: "Dr Nikhil Chugh",
    time: "1 year ago",
    feedback: "Very professional and creative web designer highly recommend",
    initial: "N",
  },
  {
    name: "Kajal Saini",
    time: "1 year ago",
    feedback:
      "As a digital marketer in Gwalior, Sparsh uses smart, data-driven strategies.",
    initial: "K",
  },
  {
    name: "Narender Saini",
    time: "1 year ago",
    feedback:
      "This digital marketing company in Gwalior takes a very personalized approach",
    initial: "N",
  },
  {
    name: "Arun Saini",
    time: "1 year ago",
    feedback:
      "For a website designer in Gwalior, Sparsh is highly skilled and easy to communicate with.",
    initial: "A",
  },
  {
    name: "Mukesh Kumar",
    time: "1 year ago",
    feedback:
      "As a digital marketer in Gwalior, Sparsh helped you to grow your website traffic.",
    initial: "M",
  },
];

/* =========================================
   PAGE CONTENT
========================================= */

const pageContent = {
  clients: {
    eyebrow: "Our Clientele",
    title: "BRANDS WE WORK WITH.",
    description:
      "Meet the businesses and brands featured in our client showcase.",
  },

  industries: {
    eyebrow: "Industries We Serve",
    title: "DIFFERENT INDUSTRIES. ONE DIGITAL PARTNER.",
    description:
      "Digital marketing, web development and creative technology for businesses across multiple sectors.",
  },

  testimonials: {
    eyebrow: "Client Testimonials",
    title: "TRUST BUILDS. RELATIONSHIPS GROW.",
    description:
      "Explore feedback shared by customers about their digital experiences.",
  },

  success: {
    eyebrow: "Success Stories",
    title: "IDEAS INTO IMPACT. GROWTH INTO SUCCESS.",
    description:
      "Explore the brands, projects and digital experiences featured in our project portfolio.",
  },
};

/* =========================================
   COMMON PAGE INTRO
========================================= */

// function PageIntro({ content }) {
//   return (
//     // <section className="relative overflow-hidden border-b border-[#c6a45c]/20 bg-gradient-to-br from-[#242117] via-[#11110e] to-[#080808] px-5 py-20 text-center sm:py-24 md:px-10 md:py-28">
//     //   <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-[#ffc900]/10 blur-[110px]" />

//     //   <div className="relative mx-auto max-w-4xl">
//     //     <p className="mb-5 text-xs font-extrabold uppercase tracking-[0.3em] text-[#d9b75c] sm:text-sm">
//     //       {content.eyebrow}
//     //     </p>

//     //     <h1 className="text-3xl font-black leading-tight text-white sm:text-4xl md:text-6xl">
//     //       {content.title}
//     //     </h1>

//     //     <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base sm:leading-8">
//     //       {content.description}
//     //     </p>

//     //     {/* <Link
//     //       to="/contact"
//     //       className="mt-8 inline-flex min-h-12 items-center justify-center rounded-lg bg-gradient-to-r from-[#e8ca76] to-[#bd963d] px-7 py-3 text-sm font-extrabold text-black shadow-lg transition hover:-translate-y-1"
//     //     >
//     //       Work With Us ↗
//     //     </Link> */}
//     //   </div>
//     // </section>
//   );
// }

/* =========================================
   CLIENT GRID
========================================= */

function ClientGrid() {
  const [activeCategory, setActiveCategory] = useState("All Clients");
  const [currentPage, setCurrentPage] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const pageSize = 6;

  const categories = useMemo(
    () => ["All Clients", ...new Set(clients.map((client) => client.category))],
    [],
  );

  const filteredClients = useMemo(
    () =>
      activeCategory === "All Clients"
        ? clients
        : clients.filter((client) => client.category === activeCategory),
    [activeCategory],
  );

  const totalPages = Math.ceil(filteredClients.length / pageSize);
  const visibleClients = showAll
    ? filteredClients
    : filteredClients.slice(
        currentPage * pageSize,
        (currentPage + 1) * pageSize,
      );

  const selectCategory = (category) => {
    setActiveCategory(category);
    setCurrentPage(0);
    setShowAll(false);
  };

  const goToPage = (page) => {
    setCurrentPage(Math.max(0, Math.min(page, totalPages - 1)));
  };

  return (
    <div className="w-full">
      {/* CLIENT LOGO DIRECTORY HEADER */}
      <div className="mb-8 flex flex-col gap-5 lg:mb-10 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="text-[10px] font-extrabold uppercase tracking-[0.28em] text-[#d9b75c] sm:text-xs">
            OUR TRUSTED NETWORK
          </p>
          <h2 className="mt-3 text-2xl font-black text-white sm:text-3xl md:text-4xl">
            Brands & Businesses
            <span className="text-[#e8ca76]">.</span>
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-7 text-gray-400">
            Explore our client community by industry. Select a category to view
            the brands, or display the complete logo collection together.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setActiveCategory("All Clients");
            setCurrentPage(0);
            setShowAll((previous) => !previous);
          }}
          aria-pressed={showAll}
          className={`inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-full border px-5 py-3 text-xs font-extrabold transition duration-300 lg:self-auto ${
            showAll
              ? "border-[#e8ca76] bg-[#e8ca76] text-[#111] shadow-[0_8px_25px_rgba(232,202,118,0.15)]"
              : "border-[#c6a45c]/45 bg-[#c6a45c]/[0.07] text-[#e8ca76] hover:border-[#e8ca76] hover:bg-[#c6a45c]/15"
          }`}
        >
          {showAll ? "Show Paginated View" : "View All Logos"}
          <span aria-hidden="true">↗</span>
        </button>
      </div>

      {/* INDUSTRY FILTERS */}
      <div className="mb-7 flex flex-wrap gap-2 sm:mb-9">
        {categories.map((category) => {
          const selected = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => selectCategory(category)}
              aria-pressed={selected}
              className={`rounded-full border px-4 py-2.5 text-[11px] font-bold transition duration-200 sm:px-5 sm:text-xs ${
                selected
                  ? "border-[#e8ca76] bg-gradient-to-r from-[#e8ca76] to-[#bd963d] text-black shadow-md"
                  : "border-white/10 bg-white/[0.035] text-gray-300 hover:border-[#c6a45c]/60 hover:text-[#e8ca76]"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* LOGO GRID — SIX PER PAGE */}
      <div
        aria-live="polite"
        className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 sm:gap-5 lg:grid-cols-3"
      >
        {visibleClients.map((client) => (
          <article
            key={client.name}
            title={client.name}
            className="group flex min-h-[132px] items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br from-[#1b1b1b] to-[#111] p-4 shadow-[0_10px_30px_rgba(0,0,0,0.18)] transition duration-300 hover:-translate-y-1 hover:border-[#d9b75c]/55 hover:shadow-[0_14px_35px_rgba(198,164,92,0.09)] sm:min-h-[170px] sm:rounded-3xl sm:p-6"
          >
            <div className="flex h-[86px] w-full items-center justify-center overflow-hidden rounded-xl border border-black/5 bg-[#f4f1e9] p-3 transition duration-300 group-hover:bg-white sm:h-[112px] sm:rounded-2xl sm:p-5">
              {client.logo ? (
                <img
                  src={client.logo}
                  alt={`${client.name} logo`}
                  title={client.name}
                  loading="lazy"
                  className="max-h-full max-w-[92%] object-contain transition duration-300 group-hover:scale-105"
                />
              ) : (
                <div
                  className="flex h-full w-full items-center justify-center px-2 text-center"
                  aria-label={`${client.name} brand name`}
                  title={client.name}
                >
                  <span className="break-words text-sm font-black leading-tight text-[#171717] sm:text-base">
                    {client.name}
                  </span>
                </div>
              )}
            </div>
          </article>
        ))}
      </div>

      {visibleClients.length === 0 && (
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-12 text-center text-sm text-gray-400">
          No logos are available in this category yet.
        </div>
      )}

      {/* PAGINATION CONTROLS */}
      {!showAll && totalPages > 1 && (
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-xs text-gray-500">
            Showing{" "}
            <span className="font-bold text-gray-300">
              {currentPage * pageSize + 1}–
              {Math.min((currentPage + 1) * pageSize, filteredClients.length)}
            </span>{" "}
            of{" "}
            <span className="font-bold text-gray-300">
              {filteredClients.length}
            </span>{" "}
            logos
          </p>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage === 0}
              aria-label="Previous logos"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#c6a45c]/35 text-lg text-[#e8ca76] transition hover:bg-[#e8ca76] hover:text-black disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-[#e8ca76]"
            >
              ←
            </button>

            <span className="min-w-20 text-center text-xs font-bold text-gray-400">
              {currentPage + 1} / {totalPages}
            </span>

            <button
              type="button"
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage >= totalPages - 1}
              aria-label="Next logos"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#c6a45c]/35 text-lg text-[#e8ca76] transition hover:bg-[#e8ca76] hover:text-black disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-[#e8ca76]"
            >
              →
            </button>
          </div>
        </div>
      )}

      {showAll && (
        <p className="mt-6 text-center text-xs text-gray-500">
          Showing all {filteredClients.length} client logos
        </p>
      )}
    </div>
  );
}

/* =========================================
   INDUSTRY GRID
========================================= */

function IndustryGrid() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {industries.map((industry, index) => (
        <article
          key={industry}
          className="group rounded-2xl border border-[#c6a45c]/20 bg-gradient-to-br from-[#29251c] to-[#11100d] p-7 transition hover:-translate-y-1 hover:border-[#d9b75c]/70"
        >
          <span className="mb-5 block text-3xl font-black text-[#d9b75c]">
            {String(index + 1).padStart(2, "0")}
          </span>

          <h2 className="text-base font-bold text-white sm:text-lg">
            {industry}
          </h2>

          <div className="mt-5 h-px w-10 bg-[#d9b75c]/60 transition-all group-hover:w-16" />
        </article>
      ))}
    </div>
  );
}

/* =========================================
   TESTIMONIALS GRID
========================================= */

function TestimonialsGrid() {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
      {testimonials.map((review) => (
        <article
          key={review.name}
          className="rounded-2xl border border-[#c6a45c]/20 bg-gradient-to-br from-[#29251c] via-[#191811] to-[#11100d] p-7 shadow-lg transition duration-300 hover:-translate-y-1 hover:border-[#d9b75c]/60"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#e8ca76] to-[#bd963d] text-lg font-black text-black">
                {review.initial}
              </div>

              <div>
                <h3 className="font-bold text-white">{review.name}</h3>

                <p className="mt-1 text-xs text-gray-500">{review.time}</p>
              </div>
            </div>

            <span className="text-2xl font-black text-[#d9b75c]">G</span>
          </div>

          <div className="mt-5 flex items-center gap-1 text-xl text-[#f5bd32]">
            {"★★★★★"}
          </div>

          <p className="mt-5 text-sm leading-7 text-gray-300">
            {review.feedback}
          </p>

          <div className="mt-6 border-t border-white/10 pt-4">
            <span className="text-xs font-semibold text-[#d9b75c]">
              Client Feedback
            </span>
          </div>
        </article>
      ))}
    </div>
  );
}

/* =========================================
   SUCCESS STORY CARDS
   Entire card is clickable.
========================================= */

function SuccessStories() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {successStories.map((project, index) => (
        <Link
          key={project.slug}
          to={`/clientele/success-stories/${project.slug}`}
          className="group block overflow-hidden rounded-2xl border border-[#c6a45c]/25 bg-gradient-to-br from-[#29251c] via-[#191811] to-[#10100e] shadow-xl transition duration-300 hover:-translate-y-2 hover:border-[#d9b75c]/70 hover:shadow-[#c6a45c]/10"
        >
          {/* LOGO AREA */}

          <div className="flex h-44 items-center justify-center border-b border-[#c6a45c]/15 bg-gradient-to-br from-[#eee9dd] to-[#d9d0bc] p-8">
            <img
              src={project.logo}
              alt={`${project.name} logo`}
              loading="lazy"
              className="max-h-full max-w-[80%] object-contain transition duration-500 group-hover:scale-110"
            />
          </div>

          {/* CARD CONTENT */}

          <div className="p-6">
            <div className="flex items-center justify-between gap-3">
              <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#d9b75c]">
                {project.industry}
              </span>

              <span className="text-xs font-bold text-gray-500">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>

            <h2 className="mt-4 text-xl font-black text-white transition group-hover:text-[#e8ca76]">
              {project.name}
            </h2>

            <p className="mt-3 line-clamp-3 text-sm leading-7 text-gray-400">
              {project.overview}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.services.slice(0, 2).map((service) => (
                <span
                  key={service}
                  className="rounded-full border border-[#c6a45c]/25 bg-[#c6a45c]/10 px-3 py-2 text-[10px] font-semibold text-[#e5ca7a]"
                >
                  {service}
                </span>
              ))}
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
              <span className="text-xs font-bold text-[#d9b75c]">
                Explore Case Study
              </span>

              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#c6a45c]/40 text-[#d9b75c] transition group-hover:bg-[#d9b75c] group-hover:text-black">
                ↗
              </span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}

/* =========================================
   SUCCESS STORY DETAIL PAGE
========================================= */

function SuccessStoryDetail() {
  const { slug } = useParams();

  const project = successStories.find((item) => item.slug === slug);

  if (!project) {
    return (
      <main className="flex min-h-[65vh] flex-col items-center justify-center bg-[#090909] px-5 text-center text-white">
        <p className="text-sm font-bold uppercase tracking-[0.3em] text-[#d9b75c]">
          Project Not Found
        </p>

        <h1 className="mt-5 text-3xl font-black sm:text-5xl">
          Story Not Available
        </h1>

        <p className="mt-4 text-gray-400">
          This success story could not be found.
        </p>

        <Link
          to="/clientele/success-stories"
          className="mt-8 rounded-lg bg-gradient-to-r from-[#e8ca76] to-[#bd963d] px-7 py-3 font-bold text-black"
        >
          ← Back to Success Stories
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#090909] text-white">
      {/* DETAIL HERO */}

      <section className="relative border-b border-[#c6a45c]/20 bg-gradient-to-br from-[#29251a] via-[#171610] to-[#090908] px-5 py-20 sm:py-28">
        <div className="pointer-events-none absolute -right-20 top-0 h-80 w-80 rounded-full bg-[#d9b75c]/10 blur-[100px]" />

        <div className="relative mx-auto max-w-7xl">
          <Link
            to="/clientele/success-stories"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#d9b75c] transition hover:text-white"
          >
            ← All Success Stories
          </Link>

          <div className="mt-14 grid items-center gap-12 md:grid-cols-[1.4fr_0.6fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#d9b75c]">
                {project.industry} · CASE STUDY
              </p>

              <h1 className="mt-6 max-w-4xl text-4xl font-black leading-tight sm:text-5xl md:text-6xl">
                {project.name}
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-gray-300">
                {project.overview}
              </p>

              <Link
                to="/contact"
                className="mt-9 inline-flex rounded-lg bg-gradient-to-r from-[#e8ca76] to-[#bd963d] px-7 py-4 text-sm font-extrabold text-black shadow-lg transition hover:-translate-y-1"
              >
                Start Your Project ↗
              </Link>
            </div>

            <div className="flex min-h-[220px] items-center justify-center rounded-3xl border border-[#c6a45c]/25 bg-gradient-to-br from-[#f3efe5] to-[#d9d0bc] p-10 shadow-2xl">
              <img
                src={project.logo}
                alt={`${project.name} logo`}
                className="max-h-40 max-w-full object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}

      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:py-20 lg:grid-cols-[1.5fr_0.7fr]">
        <div className="space-y-12">
          {/* OVERVIEW */}

          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.25em] text-[#d9b75c]">
              01 — Project Overview
            </p>

            <h2 className="mt-4 text-2xl font-black sm:text-3xl">
              About This Project
            </h2>

            <p className="mt-5 text-sm leading-8 text-gray-400 sm:text-base">
              {project.overview}
            </p>
          </div>

          {/* CLIENT EXPERIENCE */}

          <div className="rounded-3xl border border-[#c6a45c]/20 bg-gradient-to-br from-[#242117] to-[#11100d] p-7 sm:p-9">
            <p className="text-xs font-extrabold uppercase tracking-[0.25em] text-[#d9b75c]">
              02 — Client Experience
            </p>

            <div className="mt-6 text-5xl text-[#d9b75c]">“</div>

            <h2 className="text-2xl font-black">Project Experience</h2>

            <p className="mt-5 text-base leading-8 text-gray-300">
              {project.feedback}
            </p>

            <div className="mt-8 border-t border-white/10 pt-5">
              <p className="font-bold text-white">{project.name}</p>

              <p className="mt-1 text-xs text-gray-500">Project Profile</p>
            </div>
          </div>

          {/* CHALLENGE & SOLUTION */}

          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.25em] text-[#d9b75c]">
              03 — Our Approach
            </p>

            <h2 className="mt-4 text-2xl font-black sm:text-3xl">
              Challenge & Solution
            </h2>

            <div className="mt-7 grid gap-5 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-[#171610] p-7 transition hover:border-[#c6a45c]/50">
                <span className="text-2xl text-[#d9b75c]">01</span>

                <h3 className="mt-5 text-lg font-bold">The Challenge</h3>

                <p className="mt-4 text-sm leading-7 text-gray-400">
                  {project.challenge}
                </p>
              </div>

              <div className="rounded-2xl border border-[#c6a45c]/30 bg-gradient-to-br from-[#29251a] to-[#15130e] p-7 transition hover:border-[#d9b75c]/70">
                <span className="text-2xl text-[#d9b75c]">02</span>

                <h3 className="mt-5 text-lg font-bold">Our Solution</h3>

                <p className="mt-4 text-sm leading-7 text-gray-300">
                  {project.solution}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* PROJECT SIDEBAR */}

        <aside className="h-fit rounded-3xl border border-[#c6a45c]/30 bg-gradient-to-br from-[#29251a] via-[#191811] to-[#11100d] p-7 shadow-2xl sm:p-8">
          <p className="text-xs font-extrabold uppercase tracking-[0.25em] text-[#d9b75c]">
            Project Information
          </p>

          <div className="mt-8 border-b border-white/10 pb-6">
            <p className="text-xs text-gray-500">Client Name</p>

            <p className="mt-2 text-lg font-bold">{project.name}</p>
          </div>

          <div className="border-b border-white/10 py-6">
            <p className="text-xs text-gray-500">Industry</p>

            <p className="mt-2 font-bold">{project.industry}</p>
          </div>

          <div className="border-b border-white/10 py-6">
            <p className="text-xs text-gray-500">Services Provided</p>

            <div className="mt-4 flex flex-wrap gap-2">
              {project.services.map((service) => (
                <span
                  key={service}
                  className="rounded-full border border-[#c6a45c]/30 bg-[#c6a45c]/10 px-3 py-2 text-xs font-semibold text-[#e5ca7a]"
                >
                  {service}
                </span>
              ))}
            </div>
          </div>

          <div className="py-6">
            <p className="text-xs text-gray-500">Author</p>

            <p className="mt-2 text-base font-bold text-white">
              PR Digital Marketing Agency
            </p>
          </div>

          <Link
            to="/contact"
            className="flex w-full items-center justify-center rounded-xl bg-gradient-to-r from-[#e8ca76] to-[#bd963d] px-5 py-4 text-sm font-extrabold text-black transition hover:-translate-y-1 hover:shadow-lg"
          >
            Discuss Your Project ↗
          </Link>
        </aside>
      </section>

      {/* BOTTOM CTA */}

      <section className="border-t border-white/10 bg-gradient-to-br from-[#201d15] to-[#0c0c0b] px-5 py-16 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#d9b75c]">
          Let's Build Something Great
        </p>

        <h2 className="mx-auto mt-5 max-w-3xl text-3xl font-black sm:text-4xl">
          Ready to Create Your Own Success Story?
        </h2>

        <Link
          to="/contact"
          className="mt-8 inline-flex rounded-lg bg-gradient-to-r from-[#e8ca76] to-[#bd963d] px-8 py-4 font-extrabold text-black"
        >
          Get a Proposal ↗
        </Link>
      </section>
    </main>
  );
}

/* =========================================
   MAIN CLIENTELE SUBPAGE
========================================= */

export default function ClienteleSubPage({ type = "clients" }) {
  /* Individual Success Story Page */

  if (type === "success-detail") {
    return <SuccessStoryDetail />;
  }

  const content = pageContent[type] || pageContent.clients;

  return (
    <main className="min-h-[65vh] overflow-hidden bg-[#080808] text-white">
      {/* <PageIntro content={content} /> */}

      <section className="px-4 py-14 sm:px-6 sm:py-16 md:px-10 md:py-20">
        <div className="mx-auto max-w-7xl">
          {type === "clients" && <ClientGrid />}

          {type === "industries" && <IndustryGrid />}

          {type === "testimonials" && <TestimonialsGrid />}

          {type === "success" && <SuccessStories />}

          <div className="mt-12 flex justify-center">
            <Link
              to="/clientele"
              className="rounded-lg border border-white/15 px-6 py-3 text-sm font-semibold text-gray-300 transition hover:border-[#d9b75c]/60 hover:text-[#d9b75c]"
            >
              ← Back to Clientele Overview
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
