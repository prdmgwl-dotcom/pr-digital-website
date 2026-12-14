import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Target,
  TrendingUp,
  ShieldCheck,
  Users,
  MessageCircle,
} from "lucide-react";
import { Link } from "react-router-dom";

function ServicePage({
  category = "OUR SERVICES",
  title = "Digital Solutions",
  highlight = "That Grow Your Business.",
  description = "We create powerful digital solutions that help businesses build their online presence, attract customers and achieve sustainable growth.",
  image = "",
  features = [],
  benefits = [],
  process = [],
  faqs = [],
}) {
  return (
    <main className="overflow-hidden bg-[#080808] text-white">
      {/* HERO SECTION */}
      <section className="relative flex min-h-[650px] items-center border-b border-yellow-500/20 px-5 pb-20 pt-36 sm:px-8 md:min-h-[720px] md:px-10 md:pb-24 md:pt-44">
        {image && (
          <div className="absolute inset-0">
            <img
              src={image}
              alt={title}
              className="h-full w-full object-cover opacity-25"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#080808] via-[#080808]/90 to-[#080808]/40" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-[#080808]/50" />
          </div>
        )}

        {!image && (
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_40%,rgba(234,179,8,0.13),transparent_45%)]" />
        )}

        <div className="relative mx-auto grid w-full max-w-[1400px] items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* HERO CONTENT */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-yellow-500/30 bg-yellow-400/10 px-4 py-2 text-[10px] font-black tracking-[3px] text-yellow-400">
              <span className="h-2 w-2 rounded-full bg-yellow-400" />
              {category}
            </div>

            <h1 className="max-w-3xl text-4xl font-black leading-[1.12] sm:text-5xl md:text-6xl xl:text-7xl">
              {title}
              <span className="mt-2 block text-yellow-400">{highlight}</span>
            </h1>

            <p className="mt-7 max-w-xl text-sm leading-8 text-gray-300 md:text-base">
              {description}
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-3 rounded-lg bg-yellow-400 px-6 py-4 text-xs font-black text-black transition hover:-translate-y-1 hover:bg-yellow-300 sm:px-7"
              >
                GET FREE CONSULTATION
                <ArrowRight size={17} />
              </Link>

              <a
                href="#our-services"
                className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-6 py-4 text-xs font-bold text-white transition hover:border-yellow-400 hover:text-yellow-400 sm:px-7"
              >
                EXPLORE SERVICES
                <ChevronRight size={16} />
              </a>
            </div>

            <div className="mt-12 grid max-w-xl grid-cols-3 gap-4 border-t border-white/10 pt-7">
              <div>
                <ShieldCheck className="mb-3 text-yellow-400" size={25} />
                <p className="text-xs font-bold sm:text-sm">
                  Professional Team
                </p>
              </div>

              <div>
                <Target className="mb-3 text-yellow-400" size={25} />
                <p className="text-xs font-bold sm:text-sm">Growth Focused</p>
              </div>

              <div>
                <TrendingUp className="mb-3 text-yellow-400" size={25} />
                <p className="text-xs font-bold sm:text-sm">Data Driven</p>
              </div>
            </div>
          </motion.div>

          {/* HERO IMAGE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative mx-auto w-full max-w-[650px] lg:block"
          >
            {image ? (
              <div className="relative rounded-2xl border border-yellow-500/30 bg-black/40 p-2.5 shadow-2xl shadow-yellow-500/10 sm:p-3">
                <img
                  src={image}
                  alt={`${title} illustration`}
                  className="h-[260px] w-full rounded-xl object-cover sm:h-[350px] lg:h-[420px]"
                />

                <div className="absolute -bottom-5 left-4 rounded-xl border border-yellow-500/30 bg-[#111111] p-4 shadow-xl sm:-left-5 sm:p-5">
                  <TrendingUp className="mb-2 text-yellow-400" size={26} />
                  <p className="text-sm font-bold">Digital Growth</p>
                  <p className="mt-1 text-xs text-gray-400">
                    Built Around Your Goals
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex h-[300px] items-center justify-center rounded-2xl border border-yellow-500/20 bg-gradient-to-br from-yellow-500/10 to-transparent sm:h-[420px]">
                <Target size={110} className="text-yellow-400/60" />
              </div>
            )}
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
            <span className="text-xs font-black tracking-[3px] text-yellow-400">
              WHAT WE OFFER
            </span>

            <h2 className="mt-4 text-3xl font-black md:text-5xl">
              Services Designed for
              <span className="text-yellow-400"> Growth.</span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-gray-400 md:text-base">
              Practical digital solutions designed around your business
              requirements and goals.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="rounded-xl border border-white/10 bg-[#111111] p-7 transition duration-300 hover:-translate-y-1 hover:border-yellow-500/50 hover:bg-[#15130d]"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-yellow-400/10 text-yellow-400">
                  <CheckCircle2 size={24} />
                </span>

                <h3 className="mt-6 text-lg font-bold">{feature.title}</h3>

                <p className="mt-3 text-sm leading-7 text-gray-400">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="border-y border-white/10 bg-[#101010] px-5 py-20 sm:px-8 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="text-xs font-black tracking-[3px] text-yellow-400">
              WHY CHOOSE PR DIGITAL
            </span>

            <h2 className="mt-5 text-3xl font-black leading-tight md:text-5xl">
              A Smarter Partner for
              <span className="text-yellow-400"> Digital Growth.</span>
            </h2>

            <p className="mt-6 max-w-xl text-sm leading-8 text-gray-400 md:text-base">
              We combine strategy, creativity and technology to help your
              business move forward with a clear digital growth plan.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {benefits.map((benefit) => (
              <div
                key={benefit}
                className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-5 transition hover:border-yellow-500/40"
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
            <span className="text-xs font-black tracking-[3px] text-yellow-400">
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
                className="rounded-xl border border-white/10 bg-[#111111] p-7 transition hover:border-yellow-500/40"
              >
                <span className="text-3xl font-black text-yellow-400/60">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <h3 className="mt-5 text-lg font-bold">{step.title}</h3>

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
        <section className="border-t border-white/10 bg-[#101010] px-5 py-20 sm:px-8 md:px-10 md:py-28">
          <div className="mx-auto max-w-4xl">
            <div className="mb-12 text-center">
              <span className="text-xs font-black tracking-[3px] text-yellow-400">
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
                  className="group rounded-xl border border-white/10 bg-[#080808] p-6"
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

      {/* FINAL CTA */}
      <section className="px-5 py-20 sm:px-8 md:px-10 md:py-28">
        <div className="mx-auto max-w-[1300px] rounded-2xl border border-yellow-500/30 bg-gradient-to-r from-[#241d06] to-[#111111] px-6 py-14 text-center sm:px-10 md:px-14 md:py-20">
          <Users className="mx-auto mb-5 text-yellow-400" size={38} />

          <h2 className="text-3xl font-black md:text-5xl">
            Ready to Grow Your Business?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-300 md:text-base">
            Let's discuss your goals and find the right digital solution for
            your business.
          </p>

          <Link
            to="/contact"
            className="mt-8 inline-flex items-center gap-3 rounded-lg bg-yellow-400 px-8 py-4 text-xs font-black text-black transition hover:-translate-y-1 hover:bg-yellow-300"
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
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-xl transition hover:scale-110"
      >
        <MessageCircle size={27} />
      </a>
    </main>
  );
}

export default ServicePage;
