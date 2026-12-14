import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  TrendingUp,
  ShieldCheck,
  Users,
  MessageCircle,
  Sparkles,
  Zap,
  BarChart3,
  Layers3,
  CircleCheck,
} from "lucide-react";
import { Link } from "react-router-dom";

function ServicePage({
  category = "SMART BUSINESS SOLUTIONS",
  title = "Digital Solutions",
  highlight = "Built for What's Next.",
  description = "Transform the way your business works with intelligent software, connected workflows and powerful digital experiences designed to help you grow.",
  image = "",
  features = [],
  benefits = [],
  process = [],
  faqs = [],
}) {
  return (
    <main className="overflow-hidden bg-[#080808] text-white">
      {/* HERO */}
      <section className="relative isolate min-h-[680px] border-b border-yellow-500/15 px-5 pb-24 pt-36 sm:px-8 md:px-10 md:pt-44">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_75%_35%,rgba(234,179,8,0.13),transparent_45%),radial-gradient(ellipse_at_15%_80%,rgba(202,138,4,0.08),transparent_40%)]" />

        <div className="absolute inset-0 -z-10 opacity-[0.10] [background-image:linear-gradient(rgba(255,255,255,.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.08)_1px,transparent_1px)] [background-size:60px_60px]" />

        <div className="mx-auto grid w-full max-w-[1400px] items-center gap-14 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-yellow-500/30 bg-yellow-500/10 px-5 py-2.5 text-[10px] font-bold tracking-[2.5px] text-yellow-400 sm:text-xs">
              <span className="h-2 w-2 animate-pulse rounded-full bg-yellow-400" />
              {category}
            </div>

            <h1 className="max-w-3xl text-4xl font-black leading-[1.1] tracking-tight sm:text-5xl md:text-6xl xl:text-7xl">
              {title}
              <span className="mt-3 block bg-gradient-to-r from-yellow-300 via-yellow-400 to-amber-500 bg-clip-text text-transparent">
                {highlight}
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-sm leading-8 text-gray-400 md:text-base">
              {description}
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-yellow-400 to-amber-500 px-7 py-4 text-xs font-black text-black shadow-[0_10px_35px_rgba(234,179,8,.20)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_15px_40px_rgba(234,179,8,.35)]"
              >
                GET FREE CONSULTATION
                <ArrowRight
                  size={17}
                  className="transition group-hover:translate-x-1"
                />
              </Link>

              <a
                href="#our-services"
                className="inline-flex items-center gap-2 rounded-xl border border-yellow-500/25 bg-white/[0.03] px-7 py-4 text-xs font-bold text-gray-200 transition hover:border-yellow-400/60 hover:bg-yellow-400/10 hover:text-yellow-400"
              >
                EXPLORE FEATURES
                <ChevronRight size={16} />
              </a>
            </div>

            <div className="mt-12 grid max-w-xl grid-cols-3 gap-4 border-t border-white/10 pt-7">
              <div>
                <ShieldCheck className="mb-3 text-yellow-400" size={25} />
                <p className="text-xs font-semibold text-gray-200 sm:text-sm">
                  Secure Solutions
                </p>
              </div>

              <div>
                <Zap className="mb-3 text-amber-400" size={25} />
                <p className="text-xs font-semibold text-gray-200 sm:text-sm">
                  Smart Automation
                </p>
              </div>

              <div>
                <TrendingUp className="mb-3 text-yellow-400" size={25} />
                <p className="text-xs font-semibold text-gray-200 sm:text-sm">
                  Growth Focused
                </p>
              </div>
            </div>
          </motion.div>

          {/* DASHBOARD VISUAL */}
          <motion.div
            initial={{ opacity: 0, scale: 0.93 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative mx-auto w-full max-w-[620px]"
          >
            <div className="absolute -inset-8 -z-10 rounded-full bg-yellow-500/10 blur-[90px]" />

            {image ? (
              <div className="overflow-hidden rounded-2xl border border-yellow-500/25 bg-[#111111] p-2 shadow-2xl shadow-yellow-950/20">
                <img
                  src={image}
                  alt={title}
                  className="h-[300px] w-full rounded-xl object-cover sm:h-[420px]"
                />
              </div>
            ) : (
              <div className="overflow-hidden rounded-2xl border border-yellow-500/15 bg-[#111111] shadow-2xl shadow-black/40">
                <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-4">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  </div>

                  <span className="text-[10px] font-bold tracking-[2px] text-gray-500">
                    SMART DASHBOARD
                  </span>

                  <Sparkles size={16} className="text-yellow-400" />
                </div>

                <div className="grid grid-cols-2 gap-3 p-5">
                  <div className="col-span-2 rounded-xl border border-yellow-500/20 bg-gradient-to-r from-yellow-500/15 to-amber-500/5 p-5">
                    <p className="text-xs text-gray-400">Business Overview</p>

                    <div className="mt-3 flex items-end justify-between">
                      <div>
                        <p className="text-3xl font-black text-white">Smart</p>
                        <p className="mt-1 text-xs text-gray-400">
                          One platform. Better control.
                        </p>
                      </div>

                      <BarChart3 size={38} className="text-yellow-400" />
                    </div>
                  </div>

                  {[
                    {
                      label: "Performance",
                      value: "Optimized",
                      icon: TrendingUp,
                    },
                    {
                      label: "Workflows",
                      value: "Connected",
                      icon: Layers3,
                    },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl border border-white/[0.08] bg-white/[0.035] p-4"
                    >
                      <item.icon size={20} className="text-yellow-400" />

                      <p className="mt-4 text-xs text-gray-500">{item.label}</p>

                      <p className="mt-1 text-sm font-bold text-white">
                        {item.value}
                      </p>
                    </div>
                  ))}

                  <div className="col-span-2 rounded-xl border border-white/[0.08] bg-white/[0.025] p-4">
                    <div className="mb-4 flex items-center justify-between">
                      <p className="text-xs font-bold text-gray-300">
                        System Highlights
                      </p>
                      <span className="text-[10px] text-yellow-400">
                        LIVE OVERVIEW
                      </span>
                    </div>

                    {[
                      "Centralized management",
                      "Streamlined workflows",
                      "Real-time visibility",
                    ].map((item) => (
                      <div
                        key={item}
                        className="mb-3 flex items-center gap-3 last:mb-0"
                      >
                        <CircleCheck size={16} className="text-yellow-400" />
                        <span className="text-xs text-gray-400">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            <div className="absolute -bottom-5 -left-3 rounded-xl border border-yellow-500/20 bg-[#15120A] p-4 shadow-xl sm:-left-7">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-yellow-400/10 text-yellow-400">
                  <CheckCircle2 size={22} />
                </span>

                <div>
                  <p className="text-sm font-bold text-white">
                    Built for Business
                  </p>
                  <p className="mt-1 text-[10px] text-gray-400">
                    Smart. Secure. Scalable.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FEATURES */}
      <section
        id="our-services"
        className="scroll-mt-28 px-5 py-20 sm:px-8 md:px-10 md:py-28"
      >
        <div className="mx-auto max-w-[1400px]">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="text-xs font-bold tracking-[3px] text-yellow-400">
              WHAT WE OFFER
            </span>

            <h2 className="mt-4 text-3xl font-black md:text-5xl">
              Powerful Features for
              <span className="bg-gradient-to-r from-yellow-300 to-amber-500 bg-clip-text text-transparent">
                {" "}
                Your Growth.
              </span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-gray-400 md:text-base">
              Powerful tools and practical technology designed around your
              business needs.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.07 }}
                className="group rounded-2xl border border-white/[0.07] bg-gradient-to-br from-[#191919] to-[#101010] p-7 transition duration-500 hover:-translate-y-2 hover:border-yellow-500/40 hover:shadow-[0_20px_50px_rgba(234,179,8,.08)]"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-yellow-500/20 bg-yellow-500/10 text-yellow-400 transition duration-300 group-hover:bg-yellow-400 group-hover:text-black">
                  <CheckCircle2 size={23} />
                </span>

                <h3 className="mt-6 text-lg font-bold text-white">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-400">
                  {feature.description}
                </p>

                <div className="mt-6 h-px w-10 bg-gradient-to-r from-yellow-400 to-amber-500 transition-all duration-300 group-hover:w-20" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="border-y border-white/[0.07] bg-[#101010] px-5 py-20 sm:px-8 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="text-xs font-bold tracking-[3px] text-yellow-400">
              WHY CHOOSE PR DIGITAL
            </span>

            <h2 className="mt-5 text-3xl font-black leading-tight md:text-5xl">
              Technology That Moves
              <span className="block bg-gradient-to-r from-yellow-300 to-amber-500 bg-clip-text text-transparent">
                Your Business Forward.
              </span>
            </h2>

            <p className="mt-6 max-w-xl text-sm leading-8 text-gray-400 md:text-base">
              We combine strategy, creativity and technology to help your
              business work smarter and grow confidently.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {benefits.map((benefit) => (
              <div
                key={benefit}
                className="flex items-start gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] p-5 transition hover:border-yellow-500/30 hover:bg-yellow-400/[0.035]"
              >
                <CheckCircle2
                  size={19}
                  className="mt-0.5 shrink-0 text-yellow-400"
                />

                <span className="text-sm font-semibold leading-6 text-gray-200">
                  {benefit}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="px-5 py-20 sm:px-8 md:px-10 md:py-28">
        <div className="mx-auto max-w-[1400px]">
          <div className="mb-14 text-center">
            <span className="text-xs font-bold tracking-[3px] text-yellow-400">
              HOW WE WORK
            </span>

            <h2 className="mt-4 text-3xl font-black md:text-5xl">
              Our Working <span className="text-yellow-400">Process.</span>
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((step, index) => (
              <div
                key={step.title}
                className="rounded-2xl border border-white/[0.07] bg-[#121212] p-7 transition duration-300 hover:-translate-y-1 hover:border-yellow-500/40"
              >
                <span className="text-3xl font-black text-yellow-400/70">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <h3 className="mt-5 text-lg font-bold text-white">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-400">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      {faqs.length > 0 && (
        <section className="border-t border-white/[0.07] bg-[#101010] px-5 py-20 sm:px-8 md:px-10 md:py-28">
          <div className="mx-auto max-w-4xl">
            <div className="mb-12 text-center">
              <span className="text-xs font-bold tracking-[3px] text-yellow-400">
                FAQ
              </span>

              <h2 className="mt-4 text-3xl font-black md:text-4xl">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-4">
              {faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group rounded-xl border border-white/[0.07] bg-[#090909] p-6 transition hover:border-yellow-500/30"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-white">
                    {faq.question}

                    <span className="text-xl text-yellow-400 transition group-open:rotate-45">
                      +
                    </span>
                  </summary>

                  <p className="mt-4 text-sm leading-7 text-gray-400">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="px-5 py-20 sm:px-8 md:px-10 md:py-28">
        <div className="relative mx-auto max-w-[1300px] overflow-hidden rounded-3xl border border-yellow-500/20 bg-gradient-to-br from-[#241D08] via-[#17130A] to-[#0D0D0D] px-6 py-14 text-center shadow-2xl shadow-yellow-950/10 sm:px-10 md:px-14 md:py-20">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-yellow-500/10 blur-[90px]" />
          <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-amber-500/10 blur-[90px]" />

          <Users className="relative mx-auto mb-5 text-yellow-400" size={40} />

          <h2 className="relative text-3xl font-black md:text-5xl">
            Ready to Grow Your Business?
          </h2>

          <p className="relative mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-300 md:text-base">
            Let's discuss your goals and find the right digital solution for
            your business.
          </p>

          <Link
            to="/contact"
            className="relative mt-8 inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-yellow-400 to-amber-500 px-8 py-4 text-xs font-black text-black shadow-lg shadow-yellow-500/20 transition hover:-translate-y-1 hover:shadow-yellow-500/40"
          >
            TALK TO OUR TEAM
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      {/* WHATSAPP */}
      <a
        href="https://wa.me/917905336924"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with PR Digital on WhatsApp"
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#16C784] text-white shadow-xl transition hover:scale-110"
      >
        <MessageCircle size={27} />
      </a>
    </main>
  );
}

export default ServicePage;
