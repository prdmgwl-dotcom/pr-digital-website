import { useEffect, useRef, useState } from "react";
import ScrollReveal from "../ui/ScrollReveal";

function Reveal({ children, direction = "up", delay = 0, className = "" }) {
  const revealRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = revealRef.current;
    if (!element) return;

    // Respect users who prefer reduced motion.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(element);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -35px 0px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const hiddenTransform =
    {
      up: "translate3d(0, 38px, 0)",
      down: "translate3d(0, -38px, 0)",
      left: "translate3d(38px, 0, 0)",
      right: "translate3d(-38px, 0, 0)",
      zoom: "scale(0.96)",
    }[direction] || "translate3d(0, 38px, 0)";

  return (
    <div
      ref={revealRef}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translate3d(0, 0, 0) scale(1)" : hiddenTransform,
        transition:
          "opacity 750ms ease, transform 850ms cubic-bezier(0.22, 1, 0.36, 1)",
        transitionDelay: `${delay}ms`,
        willChange: visible ? "auto" : "opacity, transform",
      }}
    >
      {children}
    </div>
  );
}

const WHATSAPP_NUMBER = "917905336924";

function Hero() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "Website Design",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const message = `Hello Sparsh Kharya,

I want a free consultation.

Name: ${formData.name}
Phone: ${formData.phone}
Service Required: ${formData.service}

Please contact me.`;

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  return (
    <section className="hero-premium relative isolate min-h-[720px] overflow-hidden bg-black text-white lg:min-h-[760px]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');

        .hero-premium {
          font-family: 'DM Sans', sans-serif;
        }

        .hero-premium h1,
        .hero-premium h2,
        .hero-premium h3,
        .hero-premium button,
        .hero-premium .hero-heading {
          font-family: 'Manrope', sans-serif;
        }

        .hero-premium .hero-heading {
          letter-spacing: -0.065em;
          line-height: 1.04;
          font-weight: 800;
        }

        .hero-premium .hero-description {
          letter-spacing: -0.015em;
          line-height: 1.8;
        }
      `}</style>

      {/* GWALIOR FORT BACKGROUND */}
      <div
        className="absolute inset-0 -z-30 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://commons.wikimedia.org/wiki/Special:Redirect/file/Gwalior_fort_panorama.jpg')",
          backgroundPosition: "center 42%",
        }}
      />

      {/* LIGHT IMAGE OVERLAY */}
      <div className="absolute inset-0 -z-20 bg-[#092638]/35" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#071d2c]/75 via-[#092638]/35 to-[#092638]/25" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#071d2c]/55 via-transparent to-[#071d2c]/10" />

      <div className="pointer-events-none absolute -left-32 top-20 -z-10 h-96 w-96 rounded-full bg-yellow-400/10 blur-[120px]" />

      <div className="mx-auto grid min-h-[720px] max-w-[1450px] items-center gap-12 px-5 py-20 md:px-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:py-24">
        {/* LEFT CONTENT — scroll reveal */}
        <Reveal direction="up" delay={80} className="relative max-w-3xl">
          <div className="relative max-w-3xl">
            <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-yellow-300/50 bg-[#092638]/40 px-5 py-3 shadow-lg backdrop-blur-md">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-400" />
              </span>

              <span className="text-[10px] font-bold tracking-[3px] text-yellow-300 md:text-xs">
                GWALIOR'S DIGITAL GROWTH PARTNER
              </span>
            </div>

            <h1 className="hero-heading text-[48px] drop-shadow-xl sm:text-6xl md:text-7xl xl:text-[82px]">
              WEBSITE
              <br />
              <span className="bg-gradient-to-r from-yellow-200 via-yellow-400 to-amber-500 bg-clip-text text-transparent">
                DESIGNER
              </span>
              <br />
              <span className="text-white">IN GWALIOR</span>
            </h1>

            <div className="mt-8 h-1.5 w-24 rounded-full bg-gradient-to-r from-yellow-200 to-yellow-600" />

            <p className="hero-description mt-7 max-w-2xl text-base font-medium text-white drop-shadow-md md:text-lg">
              Building premium websites and powerful digital experiences that
              help businesses stand out, attract customers and grow online.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {[
                "Website Design",
                "Shopify Development",
                "SEO & Digital Marketing",
              ].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/30 bg-[#092638]/50 px-4 py-2 text-xs font-semibold text-white shadow-md backdrop-blur-md md:text-sm"
                >
                  ✓ {item}
                </span>
              ))}
            </div>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                href="#consultation-form"
                className="inline-flex items-center justify-center gap-3 rounded-lg bg-gradient-to-r from-yellow-300 to-yellow-500 px-8 py-4 text-sm font-extrabold tracking-wide text-[#102536] shadow-xl shadow-yellow-500/20 transition duration-300 hover:-translate-y-1 hover:shadow-yellow-400/40"
              >
                GET FREE CONSULTATION ↗
              </a>

              <a
                href="/projects"
                className="inline-flex items-center justify-center gap-3 rounded-lg border border-white/60 bg-[#092638]/50 px-8 py-4 text-sm font-bold tracking-wide text-white shadow-lg backdrop-blur-md transition hover:-translate-y-1 hover:border-yellow-400 hover:text-yellow-300"
              >
                EXPLORE MY WORK →
              </a>
            </div>

            <div className="mt-10 flex items-center gap-3 text-sm font-medium text-white drop-shadow-md">
              <span className="text-xl text-yellow-400">📍</span>
              <span>
                Gwalior, Madhya Pradesh
                <span className="mx-2 text-yellow-300">|</span>
                Serving Across India
              </span>
            </div>
          </div>
        </Reveal>

        {/* CONSULTATION FORM — scroll reveal */}
        <Reveal
          direction="left"
          delay={180}
          className="mx-auto w-full max-w-[520px]"
        >
          <div
            id="consultation-form"
            className="relative mx-auto w-full max-w-[520px] scroll-mt-28"
          >
            <div className="absolute -inset-5 rounded-[35px] bg-yellow-300/20 blur-2xl" />

            <div className="relative overflow-hidden rounded-3xl border border-yellow-400/80 bg-white p-6 shadow-2xl shadow-black/40 sm:p-9">
              <div className="mb-7">
                <div className="mb-4 inline-flex rounded-full bg-[#0c3a52]/10 px-4 py-2 text-[10px] font-extrabold tracking-[2px] text-[#0b526c]">
                  LET'S WORK TOGETHER
                </div>

                <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[#102c3e] md:text-4xl">
                  Start Your
                  <span className="block text-[#c18a12]">Project Today.</span>
                </h2>

                <p className="mt-3 text-sm font-medium leading-7 text-gray-500">
                  Tell me about your business. Let's discuss the right digital
                  solution for your growth.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label
                    htmlFor="hero-name"
                    className="mb-2 block text-xs font-bold tracking-wide text-gray-700"
                  >
                    FULL NAME *
                  </label>

                  <input
                    id="hero-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    autoComplete="name"
                    required
                    className="w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-4 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-[#c18a12] focus:bg-white focus:ring-2 focus:ring-yellow-400/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="hero-phone"
                    className="mb-2 block text-xs font-bold tracking-wide text-gray-700"
                  >
                    PHONE NUMBER *
                  </label>

                  <div className="flex overflow-hidden rounded-lg border border-gray-300 bg-gray-50 focus-within:border-[#c18a12] focus-within:ring-2 focus-within:ring-yellow-400/20">
                    <span className="flex items-center border-r border-gray-300 px-4 text-sm font-bold text-gray-700">
                      🇮🇳 +91
                    </span>

                    <input
                      id="hero-phone"
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Enter 10 digit mobile number"
                      pattern="[6-9][0-9]{9}"
                      title="Please enter a valid 10-digit Indian mobile number"
                      autoComplete="tel-national"
                      required
                      className="min-w-0 flex-1 bg-transparent px-4 py-4 text-sm text-gray-900 outline-none placeholder:text-gray-400"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="hero-service"
                    className="mb-2 block text-xs font-bold tracking-wide text-gray-700"
                  >
                    SELECT SERVICE YOU NEED *
                  </label>

                  <select
                    id="hero-service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-4 text-sm text-gray-800 outline-none transition focus:border-[#c18a12] focus:ring-2 focus:ring-yellow-400/20"
                  >
                    <option>Website Design</option>
                    <option>Website Development</option>
                    <option>Shopify Development</option>
                    <option>SEO Services</option>
                    <option>Digital Marketing</option>
                    <option>Google Ads</option>
                    <option>Meta Ads</option>
                    <option>Personal Branding</option>
                    <option>Other Services</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-3 rounded-lg bg-gradient-to-r from-[#092d43] to-[#13516c] px-6 py-4 text-sm font-extrabold tracking-wide text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:from-[#13516c] hover:to-[#092d43]"
                >
                  GET FREE CONSULTATION ↗
                </button>

                <p className="text-center text-xs font-medium leading-5 text-gray-500">
                  Your information will be used to respond to your enquiry.
                </p>
              </form>

              <div className="mt-7 flex items-center justify-center gap-3 border-t border-gray-200 pt-5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-green-100 text-lg">
                  ✓
                </span>

                <div>
                  <p className="text-xs font-extrabold text-gray-800">
                    Let's Build Something Great
                  </p>
                  <p className="mt-1 text-[10px] font-medium text-gray-500">
                    Website Design · Development · Digital Growth
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-transparent via-yellow-400 to-transparent" />
    </section>
  );
}

export default Hero;
