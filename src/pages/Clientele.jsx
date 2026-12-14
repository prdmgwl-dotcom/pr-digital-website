import React, { useState } from "react";

const clients = [
  {
    name: "Karnataka Cafe",
    logo: "/images/clients/karnataka-cafe.png",
    initials: "KC",
    color: "#e65b24",
  },
  {
    name: "Parth IAS Academy",
    logo: "/images/clients/parth-ias.png",
    initials: "PI",
    color: "#d5a324",
  },
  {
    name: "Sparsh WebTech",
    logo: "/images/clients/sparsh-webtech.png",
    initials: "SW",
    color: "#12C8F5",
  },
  {
    name: "Taste of Town",
    logo: "/images/clients/taste-of-town.png",
    initials: "TT",
    color: "#dc6535",
  },
  {
    name: "Maa Bhawani Green Field Solar Energy",
    logo: "/images/clients/maa-bhawani-solar.png",
    initials: "MB",
    color: "#23965a",
  },
  {
    name: "Vinodha Estates",
    logo: "/images/clients/vinodha-estates.png",
    initials: "VE",
    color: "#c5a35a",
  },
];

const platforms = [
  {
    name: "WordPress",
    logo: "https://cdn.simpleicons.org/wordpress/21759B",
    initials: "W",
  },
  {
    name: "AWS",
    logo: "https://cdn.simpleicons.org/amazonaws/232F3E",
    initials: "AWS",
  },
  {
    name: "Shopify",
    logo: "https://cdn.simpleicons.org/shopify/7AB55C",
    initials: "S",
  },
  {
    name: "Hostinger",
    logo: "https://cdn.simpleicons.org/hostinger/673DE6",
    initials: "H",
  },
  {
    name: "Meta",
    logo: "https://cdn.simpleicons.org/meta/0866FF",
    initials: "M",
  },
];

const directories = [
  {
    name: "GwaliorOnline",
    logo: "/images/clients/gwalioronline.png",
    initials: "GO",
    color: "#d6ad63",
  },
  {
    name: "Justdial",
    logo: "/images/clients/justdial.png",
    initials: "JD",
    color: "#e4a900",
  },
  {
    name: "Trustpilot",
    logo: "/images/clients/trustpilot.png",
    initials: "T",
    color: "#00a76f",
  },
  {
    name: "Sulekha",
    logo: "/images/clients/sulekha.png",
    initials: "S",
    color: "#e44b43",
  },
  {
    name: "Clutch",
    logo: "/images/clients/clutch.png",
    initials: "C",
    color: "#d6ad63",
  },
];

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

const capabilities = [
  {
    number: "01",
    title: "Digital Marketing",
    description:
      "Strategic online marketing to build brand awareness and connect businesses with their target audience.",
  },
  {
    number: "02",
    title: "Website Development",
    description:
      "Professional and responsive websites designed to establish a strong digital presence.",
  },
  {
    number: "03",
    title: "SEO & Google Visibility",
    description:
      "Search optimization strategies that help businesses improve their online discoverability.",
  },
  {
    number: "04",
    title: "Creative & Advertising",
    description:
      "Creative communication and advertising solutions for business promotion.",
  },
];

function BrandLogo({ item }) {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="flex h-32 w-64 shrink-0 items-center justify-center px-8 md:w-80">
      {imageError ? (
        <div
          className="flex h-16 w-16 items-center justify-center rounded-2xl text-xl font-black"
          style={{
            color: item.color || "#d6ad63",
            backgroundColor: `${item.color || "#d6ad63"}18`,
            border: `1px solid ${item.color || "#d6ad63"}55`,
          }}
          title={item.name}
        >
          {item.initials || item.name.slice(0, 2).toUpperCase()}
        </div>
      ) : (
        <img
          src={item.logo}
          alt={item.name}
          title={item.name}
          loading="lazy"
          onError={() => setImageError(true)}
          className="h-auto max-h-16 w-auto max-w-[210px] object-contain transition duration-300 hover:scale-110"
        />
      )}
    </div>
  );
}

function LogoTrack({ items, reverse = false }) {
  const repeatedItems = [...items, ...items];

  return (
    <div className="logo-marquee w-full overflow-hidden">
      <div
        className={`logo-track flex w-max items-center ${reverse ? "logo-track-reverse" : ""}`}
      >
        {repeatedItems.map((item, index) => (
          <BrandLogo key={`${item.name}-${index}`} item={item} />
        ))}
      </div>
    </div>
  );
}

function LogoShowcase() {
  return (
    <section className="overflow-hidden bg-white py-16">
      <style>{`
        @keyframes logo-marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .logo-track {
          animation: logo-marquee 32s linear infinite;
        }
        .logo-track-reverse {
          animation-direction: reverse;
          animation-duration: 36s;
        }
        .logo-marquee:hover .logo-track {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .logo-track { animation: none; }
        }
      `}</style>

      <div className="mx-auto mb-8 max-w-7xl px-5 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-yellow-600">
          Our Clientele
        </p>
        <h2 className="mt-3 text-3xl font-black text-gray-900 md:text-4xl">
          BRANDS WE WORK WITH
        </h2>
        <p className="mt-3 text-sm text-gray-500">
          Businesses and brands featured in our clientele showcase.
        </p>
      </div>

      <div className="border-y border-gray-200 py-3">
        <LogoTrack items={clients} />
      </div>

      <div className="mx-auto mb-5 mt-14 max-w-7xl px-5 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-yellow-600">
          Technology Ecosystem
        </p>
        <h3 className="mt-3 text-2xl font-black text-gray-900">
          PLATFORMS & TECHNOLOGIES
        </h3>
      </div>

      <div className="border-y border-gray-200 py-3">
        <LogoTrack items={platforms} reverse />
      </div>

      <div className="mx-auto mb-5 mt-14 max-w-7xl px-5 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-yellow-600">
          Business Discovery
        </p>
        <h3 className="mt-3 text-2xl font-black text-gray-900">
          BUSINESS DIRECTORIES & REVIEW PLATFORMS
        </h3>
      </div>

      <div className="border-y border-gray-200 py-3">
        <LogoTrack items={directories} />
      </div>
    </section>
  );
}

function Clientele() {
  return (
    <main className="overflow-hidden bg-[#080808] text-white">
      <section className="relative scroll-mt-28 px-5 py-28 md:px-10 md:py-36">
        <div className="absolute left-0 top-10 h-80 w-80 rounded-full bg-[#ffc900]/10 blur-[120px]" />

        <div className="relative mx-auto max-w-6xl text-center">
          <p className="mb-6 text-sm font-bold uppercase tracking-[0.35em] text-[#ffc900]">
            Our Clientele
          </p>
          <h1 className="text-4xl font-black leading-tight md:text-7xl">
            BUILDING BRANDS.
            <span className="block text-[#ffc900]">CREATING GROWTH.</span>
          </h1>
          <p className="mx-auto mt-7 max-w-3xl text-base leading-8 text-gray-400 md:text-lg">
            We work across different business sectors with digital marketing,
            website development and creative technology solutions.
          </p>
          <a
            href="/contact"
            className="mt-10 inline-block rounded-lg bg-[#ffc900] px-8 py-4 font-bold text-black transition hover:bg-white"
          >
            Work With Us ↗
          </a>
        </div>
      </section>

      <div id="our-clientele" className="scroll-mt-28">
        <LogoShowcase />
      </div>

      <section className="bg-[#101010] px-5 py-24 md:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 text-center">
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.3em] text-[#ffc900]">
              Brands & Businesses
            </p>
            <h2 className="text-3xl font-black md:text-5xl">
              OUR CLIENTELE.
              <span className="block text-[#ffc900]">OUR CONNECTIONS.</span>
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {clients.map((client, index) => (
              <div
                key={client.name}
                className="group flex min-h-36 items-center gap-5 rounded-2xl border border-white/10 bg-[#080808] p-6 transition hover:-translate-y-1 hover:border-[#ffc900]/60"
              >
                <span className="text-3xl font-black text-[#ffc900]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-lg font-bold transition group-hover:text-[#ffc900]">
                    {client.name}
                  </h3>
                  <p className="mt-1 text-xs text-gray-500">Client showcase</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="industries-we-serve"
        className="scroll-mt-28 px-5 py-24 md:px-10"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 text-center">
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.3em] text-[#ffc900]">
              Industries We Serve
            </p>
            <h2 className="text-3xl font-black md:text-5xl">
              DIFFERENT INDUSTRIES.
              <span className="block text-[#ffc900]">ONE DIGITAL PARTNER.</span>
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {industries.map((industry, index) => (
              <div
                key={industry}
                className="rounded-xl border border-white/10 bg-[#111111] p-6 transition hover:border-[#ffc900]/60 hover:bg-[#19160b]"
              >
                <span className="mb-5 block text-2xl font-black text-[#ffc900]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="font-bold">{industry}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="client-testimonials"
        className="scroll-mt-28 bg-[#101010] px-5 py-24 md:px-10"
      >
        <div className="mx-auto max-w-6xl text-center">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.3em] text-[#ffc900]">
            Client Testimonials
          </p>
          <h2 className="text-3xl font-black md:text-5xl">
            TRUST BUILDS.
            <span className="block text-[#ffc900]">RELATIONSHIPS GROW.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl leading-8 text-gray-400">
            Every business relationship matters to us. Genuine client feedback
            and experiences will be showcased here.
          </p>
          <div className="mt-12 rounded-2xl border border-dashed border-[#ffc900]/30 bg-[#080808] p-10">
            <span className="text-4xl text-[#ffc900]">“</span>
            <h3 className="mt-3 text-xl font-bold">Your Experience Matters</h3>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-gray-400">
              This section is ready for verified client reviews and feedback.
              Real testimonials can be added here.
            </p>
          </div>
        </div>
      </section>

      <section
        id="success-stories"
        className="scroll-mt-28 px-5 py-24 md:px-10"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.3em] text-[#ffc900]">
              Success Stories
            </p>
            <h2 className="text-3xl font-black md:text-5xl">
              IDEAS INTO IMPACT.
              <span className="block text-[#ffc900]">GROWTH INTO SUCCESS.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-2xl leading-7 text-gray-400">
              Explore our work and business growth journeys through verified
              projects, case studies and measurable results.
            </p>
          </div>
          <div className="rounded-2xl border border-dashed border-[#ffc900]/30 bg-[#111111] p-10 text-center">
            <span className="text-4xl text-[#ffc900]">✦</span>
            <h3 className="mt-4 text-xl font-bold">
              Success Stories Coming Soon
            </h3>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-gray-400">
              Our project case studies and verified business results will be
              featured here.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#101010] px-5 py-24 md:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 text-center">
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.3em] text-[#ffc900]">
              Our Expertise
            </p>
            <h2 className="text-3xl font-black md:text-5xl">
              DIGITAL SOLUTIONS.
              <span className="block text-[#ffc900]">BUSINESS GROWTH.</span>
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {capabilities.map((item) => (
              <div
                key={item.number}
                className="rounded-2xl border border-white/10 bg-[#080808] p-8 transition hover:border-[#ffc900]/60"
              >
                <span className="text-3xl font-black text-[#ffc900]">
                  {item.number}
                </span>
                <h3 className="mt-6 text-xl font-bold">{item.title}</h3>
                <p className="mt-4 leading-7 text-gray-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-24 md:px-10">
        <div className="mx-auto max-w-6xl rounded-3xl border border-[#ffc900]/30 bg-gradient-to-br from-[#241e09] to-[#101010] px-6 py-16 text-center md:px-16">
          <p className="mb-5 text-sm font-bold uppercase tracking-[0.3em] text-[#ffc900]">
            Let's Build Together
          </p>
          <h2 className="text-3xl font-black leading-tight md:text-5xl">
            YOUR BUSINESS.
            <span className="block text-[#ffc900]">OUR DIGITAL EXPERTISE.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl leading-7 text-gray-400">
            Looking for a digital partner for your next business goal? Let's
            start a conversation.
          </p>
          <a
            href="/contact"
            className="mt-9 inline-block rounded-lg bg-[#ffc900] px-9 py-4 font-bold text-black transition hover:bg-white"
          >
            Talk to Our Team ↗
          </a>
        </div>
      </section>
    </main>
  );
}

export default Clientele;
