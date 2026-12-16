import React, { useMemo, useState } from "react";

const clients = [
  // Existing Featured Clients
  { name: "KARNATAKA CAFE", category: "FOOD & BEVERAGE" },
  { name: "PARTH IAS", category: "EDUCATION" },
  { name: "SPARSH WEBTECH", category: "TECHNOLOGY" },
  { name: "TASTE OF TOWN", category: "RESTAURANT" },
  { name: "MAA BHAWANI SOLAR", category: "SOLAR ENERGY" },
  { name: "VINODHA ESTATES", category: "REAL ESTATE" },

  // Business Partners
  { name: "GRO MEDIA AGENCY", category: "DIGITAL MEDIA · GWALIOR" },
  { name: "GRAVITAS EDGE CONSULTING", category: "CONSULTING · HYDERABAD" },
  { name: "PRACTION NETWORKS", category: "NETWORKING · NOIDA" },
  { name: "BIT FIBER", category: "TECHNOLOGY · NOIDA" },
  { name: "PLUSS", category: "BUSINESS · NOIDA" },
  { name: "QURVII", category: "BUSINESS · NOIDA" },
  { name: "RARRA", category: "BRAND PARTNER" },
  { name: "AVNIKK", category: "BRAND PARTNER" },
  { name: "GO BOUJEE LIFESTYLE", category: "LIFESTYLE · MUMBAI" },
  { name: "ADRAK CHA", category: "FOOD & BEVERAGE · GWALIOR" },
  { name: "ROYAL PET MART", category: "PET CARE · GWALIOR" },
  { name: "KLM HOSPITAL", category: "HEALTHCARE · GWALIOR" },
  { name: "KLM SPINE CLINIC", category: "HEALTHCARE · GWALIOR" },
  { name: "KLM EYE CLINIC", category: "HEALTHCARE · GWALIOR" },
  { name: "LN HOSPITAL", category: "HEALTHCARE · GWALIOR" },
  { name: "DR. DEVALIYA CLINIC", category: "HEALTHCARE · GWALIOR" },
  { name: "WFCC – DR. YOGITA VERMA", category: "HEALTHCARE · GWALIOR" },
  { name: "K2 FARMS", category: "AGRICULTURE · GWALIOR" },
  { name: "UDDERLY FRESH DAIRY", category: "DAIRY · TEKANPUR" },
  { name: "SHIV SIDDH PARK", category: "REAL ESTATE · GWALIOR" },
  { name: "KRISHNANI DEVELOPERS", category: "REAL ESTATE · GUNA" },
  { name: "SHRI KRISHNANI SEA VIEW", category: "REAL ESTATE · GOKARNA" },
  { name: "SHANTI HERITAGE", category: "REAL ESTATE · GUNA" },
  { name: "SHRI RAMACHARYA WELLNESS", category: "WELLNESS · MAURANIPUR" },
  { name: "PRINTDEER 360", category: "CORPORATE GIFTING · GWALIOR" },
  { name: "URBAN ORTHO", category: "HEALTHCARE · BHOPAL" },
  { name: "SHRI RAM DENTAL DEPOT", category: "DENTAL · GWALIOR" },
  { name: "VED TRADE ACADEMY", category: "EDUCATION · GWALIOR" },
  { name: "FUTURE LINE TRADING INSTITUTE", category: "EDUCATION · GWALIOR" },
  { name: "ZINT", category: "BRAND PARTNER · GWALIOR" },
  { name: "APRESBATH PRODUCTS", category: "BATHROOM PRODUCTS · GWALIOR" },
  { name: "GREEN WAYS INFRA", category: "INFRASTRUCTURE · MALANPUR" },
  { name: "HEALING SOLUTIONS", category: "HEALTHCARE · GWALIOR" },

  // Additional Business Network
  { name: "RECRUITE BELIEF", category: "BUSINESS PARTNER" },
  { name: "DUNHILL", category: "BRAND PARTNER" },
  { name: "SANSKRITISETU", category: "BRAND PARTNER" },
  { name: "ASHI SALES", category: "SALES & DISTRIBUTION" },
  { name: "KH2 DIGITAL", category: "DIGITAL SERVICES · INDORE" },
  { name: "DIM DENSE", category: "BRAND PARTNER · MORADABAD" },
  { name: "INDICORE", category: "BUSINESS · GWALIOR" },
  { name: "AYANSI ARTS", category: "ART & CREATIVE · GWALIOR" },
  { name: "PRIME ARC", category: "BUSINESS · CHANDIGARH" },
  { name: "ELITE CANADA", category: "BRAND PARTNER" },
  { name: "HOME CLEANING", category: "HOME SERVICES · SHIVPURI" },
  { name: "VEDIXAM", category: "EDUCATION · DELHI" },
  { name: "VERY ESSENTIAL", category: "BRAND PARTNER · INDORE" },
  { name: "THINK FOR TRAVEL", category: "TRAVEL · INDORE" },
  { name: "MANNU WALIA AUTO REPAIR", category: "AUTOMOBILE · GWALIOR" },
  { name: "KAAM WALE EXPERT", category: "HOME SERVICES · GWALIOR" },
  { name: "SANKAT MOCHAN PHYSIOTHERAPY", category: "HEALTHCARE · GWALIOR" },
  { name: "TRINITY", category: "BRAND PARTNER · GWALIOR" },
  { name: "JUNAID TRADERS", category: "TRADING · HARDOI" },
  { name: "SHRI RAMJANKI SANITARY WARES", category: "SANITARY WARES · BHIND" },
];

// CATEGORY DETECTION
const getCategory = (client) => {
  const value = client.category.toLowerCase();

  if (
    value.includes("food") ||
    value.includes("restaurant") ||
    value.includes("dairy")
  )
    return "Food & Beverage";

  if (
    value.includes("healthcare") ||
    value.includes("hospital") ||
    value.includes("clinic") ||
    value.includes("dental") ||
    value.includes("physiotherapy") ||
    value.includes("wellness") ||
    value.includes("pet care")
  )
    return "Healthcare";

  if (value.includes("education")) return "Education";

  if (value.includes("real estate") || value.includes("infrastructure"))
    return "Real Estate";

  if (
    value.includes("technology") ||
    value.includes("digital") ||
    value.includes("networking")
  )
    return "Technology";

  if (
    value.includes("lifestyle") ||
    value.includes("retail") ||
    value.includes("agriculture") ||
    value.includes("corporate gifting") ||
    value.includes("bathroom") ||
    value.includes("sanitary") ||
    value.includes("automobile") ||
    value.includes("trading") ||
    value.includes("sales")
  )
    return "Retail & Lifestyle";

  if (
    value.includes("consulting") ||
    value.includes("business") ||
    value.includes("professional") ||
    value.includes("media") ||
    value.includes("services") ||
    value.includes("brand partner") ||
    value.includes("art & creative") ||
    value.includes("travel")
  )
    return "Professional Services";

  return "Others";
};

const categories = [
  "All",
  "Food & Beverage",
  "Healthcare",
  "Education",
  "Real Estate",
  "Technology",
  "Retail & Lifestyle",
  "Professional Services",
  "Others",
];

function Clients() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(0);
  const [showAll, setShowAll] = useState(false);

  const itemsPerPage = 8;

  const filteredClients = useMemo(() => {
    if (selectedCategory === "All") return clients;

    return clients.filter((client) => getCategory(client) === selectedCategory);
  }, [selectedCategory]);

  const totalPages = Math.ceil(filteredClients.length / itemsPerPage);

  const visibleClients = showAll
    ? filteredClients
    : filteredClients.slice(
        currentPage * itemsPerPage,
        (currentPage + 1) * itemsPerPage,
      );

  const handleCategory = (category) => {
    setSelectedCategory(category);
    setCurrentPage(0);
    setShowAll(false);
  };

  const handleNext = () => {
    setCurrentPage((page) => Math.min(page + 1, totalPages - 1));
  };

  const handlePrevious = () => {
    setCurrentPage((page) => Math.max(page - 1, 0));
  };

  const handleViewAll = () => {
    setShowAll((previous) => !previous);
    setCurrentPage(0);
  };

  return (
    <section
      id="clients"
      className="relative overflow-hidden bg-[#080808] px-4 py-20 text-white sm:px-6 md:px-10 md:py-24"
    >
      {/* BACKGROUND GLOW */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-yellow-500/10 blur-[120px]" />

      <div className="relative mx-auto max-w-[1300px]">
        {/* SECTION HEADING */}
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <span className="inline-block rounded-full border border-yellow-500/30 bg-yellow-400/5 px-4 py-2 text-[10px] font-bold tracking-[3px] text-yellow-400">
            OUR CLIENTELE
          </span>

          <h2 className="mt-6 text-3xl font-black leading-tight sm:text-4xl md:text-5xl">
            OUR TRUSTED
            <span className="text-yellow-400"> BRANDS & PARTNERS.</span>
          </h2>

          <p className="mt-5 text-sm leading-7 text-gray-400 md:text-base">
            We are proud to work with a diverse portfolio of businesses and
            brands across multiple industries and cities. Together, we build
            digital presence, strengthen brands and create growth.
          </p>
        </div>

        {/* CATEGORY FILTER */}
        <div className="mb-10">
          <p className="mb-4 text-center text-[10px] font-bold uppercase tracking-[3px] text-gray-500">
            Explore By Category
          </p>

          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => handleCategory(category)}
                className={`rounded-full border px-4 py-2.5 text-xs font-bold transition-all duration-300 sm:px-5 sm:text-sm ${
                  selectedCategory === category
                    ? "border-yellow-400 bg-yellow-400 text-black shadow-[0_0_20px_rgba(250,204,21,0.15)]"
                    : "border-white/10 bg-[#111111] text-gray-400 hover:border-yellow-400/60 hover:text-yellow-400"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* RESULTS HEADER */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
          <div>
            <h3 className="text-lg font-bold text-white sm:text-xl">
              {selectedCategory === "All"
                ? "All Brands & Partners"
                : selectedCategory}
            </h3>

            <p className="mt-1 text-xs text-gray-500">
              Showing {visibleClients.length} of {filteredClients.length} brands
            </p>
          </div>

          <span className="rounded-full border border-yellow-400/30 bg-yellow-400/5 px-4 py-2 text-[10px] font-bold tracking-wider text-yellow-400">
            {filteredClients.length} PARTNERS
          </span>
        </div>

        {/* BRAND GRID - 8 CARDS PER PAGE */}
        <div className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 lg:grid-cols-4">
          {visibleClients.map((client) => {
            const originalIndex = clients.findIndex(
              (item) => item.name === client.name,
            );

            return (
              <div
                key={client.name}
                className="group relative flex min-h-[145px] flex-col justify-center overflow-hidden rounded-xl border border-white/10 bg-[#111111] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-yellow-400/60 hover:bg-[#17140c] sm:min-h-[160px] sm:p-6"
              >
                <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-yellow-400/0 blur-2xl transition duration-500 group-hover:bg-yellow-400/10" />

                <div className="relative flex items-start justify-between gap-2">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-yellow-500/30 bg-yellow-400/10 text-xs font-black text-yellow-400 transition group-hover:bg-yellow-400 group-hover:text-black">
                    {String(originalIndex + 1).padStart(2, "0")}
                  </span>

                  <span className="max-w-[65%] rounded-full border border-white/10 px-2 py-1 text-right text-[8px] font-semibold leading-3 text-gray-500">
                    {getCategory(client)}
                  </span>
                </div>

                <div className="relative mt-5">
                  <h3 className="break-words text-sm font-black leading-5 tracking-wide text-gray-200 transition group-hover:text-yellow-400 sm:text-base">
                    {client.name}
                  </h3>

                  <p className="mt-2 text-[9px] font-semibold leading-4 tracking-wider text-gray-500">
                    {client.category}
                  </p>
                </div>

                <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-yellow-400 transition-all duration-500 group-hover:w-full" />
              </div>
            );
          })}
        </div>

        {/* PAGINATION */}
        {!showAll && totalPages > 1 && (
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3 sm:gap-5">
            <button
              type="button"
              onClick={handlePrevious}
              disabled={currentPage === 0}
              className="flex h-11 items-center gap-2 rounded-lg border border-white/10 bg-[#111111] px-4 text-xs font-bold text-white transition hover:border-yellow-400 hover:text-yellow-400 disabled:cursor-not-allowed disabled:opacity-30 sm:px-5 sm:text-sm"
            >
              <span className="text-base">←</span>
              Previous
            </button>

            <div className="flex items-center gap-1.5">
              {Array.from({ length: totalPages }, (_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setCurrentPage(index)}
                  aria-label={`Go to page ${index + 1}`}
                  aria-current={currentPage === index ? "page" : undefined}
                  className={`flex h-9 w-9 items-center justify-center rounded-lg text-xs font-bold transition ${
                    currentPage === index
                      ? "bg-yellow-400 text-black"
                      : "border border-white/10 bg-[#111111] text-gray-400 hover:border-yellow-400 hover:text-yellow-400"
                  }`}
                >
                  {index + 1}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleNext}
              disabled={currentPage >= totalPages - 1}
              className="flex h-11 items-center gap-2 rounded-lg border border-white/10 bg-[#111111] px-4 text-xs font-bold text-white transition hover:border-yellow-400 hover:text-yellow-400 disabled:cursor-not-allowed disabled:opacity-30 sm:px-5 sm:text-sm"
            >
              Next
              <span className="text-base">→</span>
            </button>
          </div>
        )}

        {/* VIEW ALL / SHOW LESS */}
        <div className="mt-9 flex justify-center">
          <button
            type="button"
            onClick={handleViewAll}
            className="group flex items-center gap-3 rounded-lg border border-yellow-400/50 bg-yellow-400/5 px-7 py-3.5 text-xs font-black tracking-wider text-yellow-400 transition-all duration-300 hover:-translate-y-1 hover:bg-yellow-400 hover:text-black sm:px-9 sm:py-4 sm:text-sm"
          >
            {showAll ? "SHOW LESS" : "VIEW ALL BRANDS"}

            <span className="text-base transition-transform duration-300 group-hover:translate-y-1">
              {showAll ? "↑" : "↓"}
            </span>
          </button>
        </div>

        {/* BOTTOM CTA */}
        <div className="mt-14 border-t border-white/10 pt-8 text-center">
          <p className="text-xs font-bold leading-6 text-gray-300 sm:text-sm">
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
