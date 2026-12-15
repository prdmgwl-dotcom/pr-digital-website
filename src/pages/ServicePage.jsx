import { useState } from "react";
import { Link } from "react-router-dom";

const icons = ["✦", "◇", "◎", "↗", "◈", "⌘"];

export default function ServicePage({
  title,
  category,
  description,
  heroLabel,
  image,
  imageAlt,
  features = [],
  benefits = [],
  process = [],
  faqs = [],
}) {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <main className="overflow-hidden bg-[#090909] text-white">
      {/* HERO SECTION */}
      <section className="relative isolate overflow-hidden border-b border-[#d6ad43]/20 bg-gradient-to-br from-[#242014] via-[#11110f] to-[#080808] px-4 py-14 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div className="pointer-events-none absolute -right-20 top-0 h-72 w-72 rounded-full bg-[#d6ad43]/10 blur-[100px]" />
        <div className="pointer-events-none absolute -bottom-40 -left-20 h-80 w-80 rounded-full bg-[#d6ad43]/5 blur-[100px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-14">
          {/* LEFT CONTENT */}
          <div className="min-w-0">
            <div className="mb-7 flex flex-wrap items-center gap-2 text-[10px] font-extrabold uppercase tracking-[2px] text-[#e9c66c] sm:text-xs sm:tracking-[3px]">
              <span>{heroLabel || "PR DIGITAL MARKETING AGENCY"}</span>
              <span className="text-white/30">/</span>
              <span className="text-white/60">{category}</span>
            </div>

            <h1 className="max-w-3xl text-4xl font-black leading-[1.08] sm:text-5xl md:text-6xl lg:text-6xl xl:text-7xl">
              {title}
              <span className="text-[#e9c66c]">.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-sm leading-7 text-gray-300 sm:text-base sm:leading-8 lg:text-lg">
              {description}
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                to={`/contact?service=${encodeURIComponent(title)}`}
                className="inline-flex min-h-12 items-center justify-center rounded-lg bg-gradient-to-r from-[#f5d77d] to-[#c59b3d] px-7 py-3 text-sm font-extrabold text-black shadow-lg shadow-[#d6ad43]/10 transition hover:-translate-y-1 hover:shadow-[#d6ad43]/25"
              >
                Get a Free Consultation ↗
              </Link>

              <Link
                to="/projects"
                className="inline-flex min-h-12 items-center justify-center rounded-lg border border-[#d6ad43]/40 px-7 py-3 text-sm font-bold text-[#e9c66c] transition hover:bg-[#d6ad43]/10"
              >
                View Our Projects →
              </Link>
            </div>

            <div className="mt-10 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-3">
              {["Strategy First", "Tailored Solutions", "Ongoing Support"].map(
                (item) => (
                  <div
                    key={item}
                    className="rounded-lg border border-white/10 bg-black/20 px-3 py-3 text-center text-[11px] font-semibold text-gray-300 sm:text-xs"
                  >
                    <span className="mr-2 text-[#e9c66c]">✓</span>
                    {item}
                  </div>
                ),
              )}
            </div>
          </div>

          {/* RIGHT SERVICE IMAGE */}
          <div className="relative mx-auto w-full max-w-2xl lg:max-w-none">
            <div className="absolute -inset-3 rounded-[28px] bg-[#d6ad43]/10 blur-2xl" />

            <div className="relative overflow-hidden rounded-2xl border border-[#d6ad43]/30 bg-[#17140e] p-2 shadow-2xl shadow-black/50">
              {image ? (
                <img
                  key={image}
                  src={image}
                  alt={imageAlt || title}
                  className="aspect-[4/3] w-full rounded-xl object-cover sm:aspect-[16/10] lg:aspect-[4/3]"
                  loading="eager"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              ) : (
                <div className="flex aspect-[4/3] items-center justify-center rounded-xl bg-gradient-to-br from-[#292210] to-[#11110f]">
                  <span className="text-center text-lg font-bold text-[#e9c66c]">
                    {title}
                  </span>
                </div>
              )}

              <div className="pointer-events-none absolute inset-x-2 bottom-2 h-1/3 rounded-b-xl bg-gradient-to-t from-black/60 to-transparent" />
            </div>

            {/* FLOATING LABEL */}
            <div className="absolute -bottom-5 left-3 flex max-w-[90%] items-center gap-3 rounded-xl border border-[#d6ad43]/30 bg-[#11110f] px-4 py-3 shadow-xl sm:left-6 sm:px-5 sm:py-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#d6ad43]/15 text-xl text-[#e9c66c]">
                ✓
              </span>

              <div>
                <p className="text-xs font-extrabold text-white sm:text-sm">
                  Built for Business
                </p>
                <p className="mt-1 text-[10px] text-gray-400 sm:text-xs">
                  Smart. Secure. Scalable.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="px-4 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 max-w-2xl sm:mb-14">
            <p className="text-[10px] font-extrabold tracking-[3px] text-[#e9c66c] sm:text-xs">
              WHAT WE OFFER
            </p>

            <h2 className="mt-4 text-3xl font-black leading-tight sm:text-4xl lg:text-5xl">
              Everything Your Business Needs
              <span className="text-[#e9c66c]">.</span>
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-400 sm:text-base">
              Explore the services and capabilities included in our solutions.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <article
                key={feature}
                className="group relative overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-[#1a1915] to-[#10100f] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#d6ad43]/50 sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#d6ad43]/30 bg-[#d6ad43]/10 text-xl text-[#e9c66c]">
                    {icons[index % icons.length]}
                  </span>

                  <span className="text-xs font-black tracking-widest text-[#d6ad43]/60">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="mt-6 text-base font-bold text-white sm:text-lg">
                  {feature}
                </h3>

                <p className="mt-3 text-xs leading-6 text-gray-500 sm:text-sm">
                  A tailored part of our {title.toLowerCase()} solution, planned
                  around your business requirements.
                </p>

                <div className="mt-6 h-px w-10 bg-[#d6ad43]/60 transition-all group-hover:w-20" />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="border-y border-white/10 bg-[#11110f] px-4 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <p className="text-[10px] font-extrabold tracking-[3px] text-[#e9c66c] sm:text-xs">
              WHY CHOOSE PR DIGITAL
            </p>

            <h2 className="mt-4 text-3xl font-black leading-tight sm:text-4xl lg:text-5xl">
              Built Around Your
              <span className="text-[#e9c66c]"> Business Goals.</span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-gray-400 sm:text-base sm:leading-8">
              We focus on understanding your business first, then planning and
              executing a solution that fits your goals and requirements.
            </p>

            <Link
              to="/contact"
              className="mt-7 inline-flex min-h-11 items-center rounded-lg border border-[#d6ad43]/40 px-6 py-3 text-sm font-bold text-[#e9c66c] transition hover:bg-[#d6ad43]/10"
            >
              Discuss Your Requirements ↗
            </Link>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {benefits.map((benefit) => (
              <div
                key={benefit}
                className="flex min-h-24 items-start gap-3 rounded-xl border border-white/10 bg-[#191813] p-4 sm:p-5"
              >
                <span className="mt-0.5 text-lg text-[#e9c66c]">✓</span>
                <p className="text-sm font-semibold leading-6 text-gray-200">
                  {benefit}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="px-4 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 text-center sm:mb-14">
            <p className="text-[10px] font-extrabold tracking-[3px] text-[#e9c66c] sm:text-xs">
              OUR APPROACH
            </p>

            <h2 className="mt-4 text-3xl font-black sm:text-4xl lg:text-5xl">
              How We <span className="text-[#e9c66c]">Work.</span>
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((step, index) => (
              <article
                key={step}
                className="rounded-xl border border-white/10 bg-[#131310] p-5 sm:p-6"
              >
                <p className="text-4xl font-black text-[#d6ad43]/70">
                  {String(index + 1).padStart(2, "0")}
                </p>

                <div className="my-5 h-px bg-[#d6ad43]/30" />

                <h3 className="text-sm font-bold leading-6 text-white sm:text-base">
                  {step}
                </h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      {faqs.length > 0 && (
        <section className="border-t border-white/10 bg-[#11110f] px-4 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="mx-auto max-w-4xl">
            <div className="mb-9 text-center">
              <p className="text-[10px] font-extrabold tracking-[3px] text-[#e9c66c] sm:text-xs">
                GOT QUESTIONS?
              </p>

              <h2 className="mt-4 text-3xl font-black sm:text-4xl">
                Frequently Asked{" "}
                <span className="text-[#e9c66c]">Questions</span>
              </h2>
            </div>

            <div className="space-y-3">
              {faqs.map((faq, index) => (
                <article
                  key={faq.question}
                  className="overflow-hidden rounded-xl border border-white/10 bg-[#171713]"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                    aria-expanded={openFaq === index}
                    className="flex w-full items-center justify-between gap-4 p-4 text-left sm:p-5"
                  >
                    <span className="text-sm font-bold text-white sm:text-base">
                      {faq.question}
                    </span>

                    <span className="shrink-0 text-xl text-[#e9c66c]">
                      {openFaq === index ? "−" : "+"}
                    </span>
                  </button>

                  {openFaq === index && (
                    <p className="border-t border-white/10 px-4 py-4 text-sm leading-7 text-gray-400 sm:px-5">
                      {faq.answer}
                    </p>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="px-4 py-16 sm:px-8 sm:py-20 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-7 rounded-2xl border border-[#d6ad43]/30 bg-gradient-to-br from-[#292210] via-[#19160e] to-[#11100d] p-6 sm:p-10 lg:flex-row lg:items-center lg:justify-between lg:p-12">
          <div className="max-w-2xl">
            <p className="text-[10px] font-extrabold tracking-[3px] text-[#e9c66c] sm:text-xs">
              LET'S BUILD SOMETHING GREAT
            </p>

            <h2 className="mt-4 text-2xl font-black leading-tight sm:text-3xl lg:text-4xl">
              Ready to get started with {title}?
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-400">
              Tell us about your requirements and let's plan the right solution
              for your business.
            </p>
          </div>

          <Link
            to={`/contact?service=${encodeURIComponent(title)}`}
            className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-lg bg-[#e9c66c] px-7 py-3 text-sm font-extrabold text-black transition hover:-translate-y-1 hover:bg-[#f5d987]"
          >
            Talk to Our Team ↗
          </Link>
        </div>
      </section>
    </main>
  );
}
