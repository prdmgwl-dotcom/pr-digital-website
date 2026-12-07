const courses = [
  {
    number: "01",
    title: "Digital Marketing Course",
    description:
      "Learn complete digital marketing strategies to build brands and grow businesses online.",
    topics: ["Digital Marketing", "Social Media", "Marketing Strategy"],
  },
  {
    number: "02",
    title: "SEO Training",
    description:
      "Master search engine optimization and learn how to improve website rankings on Google.",
    topics: ["On-Page SEO", "Off-Page SEO", "Technical SEO"],
  },
  {
    number: "03",
    title: "Website Development",
    description:
      "Learn to create professional, responsive and business-ready websites.",
    topics: ["HTML & CSS", "JavaScript", "WordPress"],
  },
  {
    number: "04",
    title: "Google & Meta Ads",
    description:
      "Understand paid advertising and learn to create campaigns that generate business enquiries.",
    topics: ["Google Ads", "Facebook Ads", "Lead Generation"],
  },
  {
    number: "05",
    title: "Social Media Marketing",
    description:
      "Build engaging social media strategies and manage professional business accounts.",
    topics: ["Instagram", "Facebook", "Content Planning"],
  },
  {
    number: "06",
    title: "Shopify & eCommerce",
    description:
      "Learn how to build and manage professional online stores using Shopify.",
    topics: ["Shopify", "Store Setup", "eCommerce"],
  },
];

const benefits = [
  "Practical Project-Based Learning",
  "Industry-Relevant Skills",
  "Live Practical Training",
  "Portfolio Development",
  "Internship Opportunities",
  "Freelancing Guidance",
];

const opportunities = [
  {
    number: "01",
    title: "Practical Internship",
    description:
      "Get practical exposure through real-world digital marketing and website development tasks.",
  },
  {
    number: "02",
    title: "Freelancing Guidance",
    description:
      "Understand how to build your portfolio, find clients and start your freelancing journey.",
  },
  {
    number: "03",
    title: "Career & Job Assistance",
    description:
      "Get guidance for building your resume, preparing for interviews and exploring career opportunities.",
  },
];

function Academy() {
  return (
    <main className="bg-[#080808] text-white">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-yellow-500/20 px-5 py-28 md:py-36">
        <div className="pointer-events-none absolute left-0 top-20 h-72 w-72 rounded-full bg-yellow-500/10 blur-[120px]" />

        <div className="relative mx-auto max-w-5xl text-center">
          <p className="mb-6 text-xs font-black uppercase tracking-[0.35em] text-[#ffc900] md:text-sm">
            PR Digital Marketing Academy
          </p>

          <h1 className="text-4xl font-black leading-tight md:text-6xl lg:text-7xl">
            LEARN SKILLS.
            <span className="block text-[#ffc900]">BUILD YOUR FUTURE.</span>
          </h1>

          <p className="mx-auto mt-7 max-w-3xl text-base leading-8 text-gray-400 md:text-lg">
            Learn digital marketing, SEO, website development and modern
            business technology with practical, industry-focused training.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href="/contact"
              className="rounded-lg bg-[#ffc900] px-7 py-4 text-sm font-black text-black transition hover:bg-yellow-300"
            >
              Enquire for Admission ↗
            </a>

            <a
              href="#courses"
              className="rounded-lg border border-white/20 px-7 py-4 text-sm font-bold transition hover:border-yellow-400 hover:text-yellow-400"
            >
              Explore Courses ↓
            </a>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="px-5 py-24 md:px-10">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="mb-4 text-sm font-black uppercase tracking-[0.3em] text-[#ffc900]">
              Learn With Purpose
            </p>

            <h2 className="text-3xl font-black leading-tight md:text-5xl">
              TURN YOUR
              <span className="block text-[#ffc900]">SKILLS INTO SUCCESS.</span>
            </h2>

            <p className="mt-7 leading-8 text-gray-400">
              PR Digital Marketing Academy focuses on practical learning and
              industry-relevant skills. Our training programs are designed to
              help students and aspiring professionals understand digital tools,
              develop confidence and prepare for real-world projects.
            </p>

            <p className="mt-5 leading-8 text-gray-400">
              From digital marketing and SEO to website development and
              advertising, learn skills that can support your professional
              growth.
            </p>
          </div>

          <div className="rounded-3xl border border-yellow-500/30 bg-gradient-to-br from-[#211b08] to-[#111111] p-8 md:p-12">
            <p className="text-sm font-black uppercase tracking-widest text-[#ffc900]">
              Your Learning Journey
            </p>

            <h3 className="mt-5 text-3xl font-black leading-tight md:text-4xl">
              LEARN.
              <span className="block text-[#ffc900]">PRACTICE.</span>
              GROW.
            </h3>

            <div className="mt-9 space-y-5">
              {[
                "Understand Industry Skills",
                "Work on Practical Projects",
                "Build Your Professional Portfolio",
                "Prepare for Career Opportunities",
              ].map((item, index) => (
                <div
                  key={item}
                  className="flex items-center gap-4 border-b border-white/10 pb-4"
                >
                  <span className="font-black text-[#ffc900]">
                    0{index + 1}
                  </span>
                  <span className="text-sm text-gray-300">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Courses */}
      <section id="courses" className="bg-[#101010] px-5 py-24 md:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 text-center">
            <p className="mb-4 text-sm font-black uppercase tracking-[0.3em] text-[#ffc900]">
              Our Training Programs
            </p>

            <h2 className="text-3xl font-black md:text-5xl">
              LEARN THE SKILLS.
              <span className="block text-[#ffc900]">LEAD THE FUTURE.</span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-7 text-gray-400">
              Explore practical courses designed around today's digital
              marketing and technology skills.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {courses.map((course) => (
              <div
                key={course.number}
                className="group rounded-2xl border border-white/10 bg-[#080808] p-7 transition duration-300 hover:-translate-y-2 hover:border-yellow-500/60 hover:bg-[#17150d]"
              >
                <div className="mb-7 flex items-center justify-between">
                  <span className="text-3xl font-black text-[#ffc900]">
                    {course.number}
                  </span>
                  <span className="text-2xl text-[#ffc900]">↗</span>
                </div>

                <h3 className="mb-4 text-xl font-bold">{course.title}</h3>

                <p className="min-h-20 text-sm leading-7 text-gray-400">
                  {course.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {course.topics.map((topic) => (
                    <span
                      key={topic}
                      className="rounded-full border border-white/10 px-3 py-2 text-xs text-gray-300"
                    >
                      {topic}
                    </span>
                  ))}
                </div>

                <a
                  href="/contact"
                  className="mt-7 flex items-center justify-between border-t border-white/10 pt-5 text-sm font-bold text-[#ffc900]"
                >
                  Enquire Now <span>→</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="px-5 py-24 md:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="mb-4 text-sm font-black uppercase tracking-[0.3em] text-[#ffc900]">
              Why Choose Our Academy
            </p>

            <h2 className="text-3xl font-black md:text-5xl">
              LEARN SMARTER.
              <span className="block text-[#ffc900]">GROW FASTER.</span>
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit, index) => (
              <div
                key={benefit}
                className="flex items-center gap-4 rounded-xl border border-white/10 bg-[#111111] p-6 transition hover:border-yellow-500/50"
              >
                <span className="text-2xl font-black text-[#ffc900]">
                  0{index + 1}
                </span>
                <h3 className="font-bold">{benefit}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Career Opportunities */}
      <section className="bg-[#101010] px-5 py-24 md:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 text-center">
            <p className="mb-4 text-sm font-black uppercase tracking-[0.3em] text-[#ffc900]">
              Beyond Classroom Learning
            </p>

            <h2 className="text-3xl font-black md:text-5xl">
              BUILD SKILLS.
              <span className="block text-[#ffc900]">
                CREATE OPPORTUNITIES.
              </span>
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {opportunities.map((item) => (
              <div
                key={item.number}
                className="rounded-2xl border border-white/10 bg-[#080808] p-8 transition hover:border-yellow-500/50"
              >
                <span className="text-3xl font-black text-[#ffc900]">
                  {item.number}
                </span>

                <h3 className="mt-7 text-xl font-bold">{item.title}</h3>

                <p className="mt-4 text-sm leading-7 text-gray-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 py-24 md:px-10">
        <div className="mx-auto max-w-6xl rounded-3xl border border-yellow-500/40 bg-gradient-to-br from-[#211b08] to-[#101010] px-6 py-16 text-center md:px-16">
          <p className="mb-5 text-sm font-black uppercase tracking-[0.3em] text-[#ffc900]">
            Start Your Journey
          </p>

          <h2 className="text-3xl font-black leading-tight md:text-5xl">
            READY TO BUILD
            <span className="block text-[#ffc900]">YOUR DIGITAL FUTURE?</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-7 text-gray-400">
            Take the next step towards learning practical digital and technology
            skills. Connect with our team to know more about available training
            programs.
          </p>

          <a
            href="/contact"
            className="mt-9 inline-block rounded-lg bg-[#ffc900] px-8 py-4 font-black text-black transition hover:bg-yellow-300"
          >
            Enquire for Admission ↗
          </a>
        </div>
      </section>
    </main>
  );
}

export default Academy;
