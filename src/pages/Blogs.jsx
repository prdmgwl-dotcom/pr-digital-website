const blogPosts = [
  {
    number: "01",
    category: "SEO",
    date: "SEO GUIDE",
    title: "How to Rank Your Business on Google in 2026",
    description:
      "Learn how SEO, quality content and local search optimization can improve your business visibility on Google.",
    readTime: "8 MIN READ",
  },
  {
    number: "02",
    category: "DIGITAL MARKETING",
    date: "MARKETING GUIDE",
    title: "Digital Marketing Strategies to Grow Your Business",
    description:
      "Discover practical digital marketing strategies to build your brand and reach more potential customers.",
    readTime: "7 MIN READ",
  },
  {
    number: "03",
    category: "WEBSITE",
    date: "WEB DEVELOPMENT",
    title: "Why Every Business Needs a Professional Website",
    description:
      "Understand how a professional website builds trust and creates new opportunities for your business.",
    readTime: "6 MIN READ",
  },
  {
    number: "04",
    category: "META ADS",
    date: "PAID ADVERTISING",
    title: "How Meta Ads Can Generate Quality Business Leads",
    description:
      "Explore audience targeting, creative strategy and campaign optimization for better advertising results.",
    readTime: "9 MIN READ",
  },
  {
    number: "05",
    category: "LOCAL SEO",
    date: "LOCAL BUSINESS",
    title: "Google Business Profile: A Guide for Local Businesses",
    description:
      "Learn how to optimize your Google Business Profile and improve your local online presence.",
    readTime: "7 MIN READ",
  },
  {
    number: "06",
    category: "AI & TECHNOLOGY",
    date: "FUTURE OF BUSINESS",
    title: "How AI Is Transforming Digital Marketing",
    description:
      "Explore how artificial intelligence and automation are changing modern marketing workflows.",
    readTime: "8 MIN READ",
  },
];

function BlogCard({ post }) {
  return (
    <article className="group flex flex-col rounded-2xl border border-white/10 bg-[#111111] p-7 transition duration-300 hover:-translate-y-2 hover:border-yellow-500/50">
      <div className="mb-8 flex items-center justify-between">
        <span className="text-4xl font-black text-white/15">{post.number}</span>

        <span className="rounded-full border border-yellow-500/30 px-3 py-2 text-[10px] font-bold tracking-wider text-yellow-400">
          {post.category}
        </span>
      </div>

      <p className="text-[10px] font-bold tracking-[0.2em] text-gray-500">
        {post.date}
      </p>

      <h3 className="mt-4 text-xl font-black leading-snug transition group-hover:text-yellow-400">
        {post.title}
      </h3>

      <p className="mt-4 flex-1 text-sm leading-7 text-gray-400">
        {post.description}
      </p>

      <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-5">
        <span className="text-[10px] font-semibold text-gray-500">
          {post.readTime}
        </span>

        <span className="text-sm font-bold text-yellow-400">COMING SOON ↗</span>
      </div>
    </article>
  );
}

function BlogSection({ id, eyebrow, title, description, posts, emptyMessage }) {
  return (
    <section id={id} className="scroll-mt-28 px-5 py-20 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12">
          <p className="mb-3 text-xs font-bold tracking-[0.3em] text-yellow-400">
            {eyebrow}
          </p>

          <h2 className="text-3xl font-black md:text-5xl">{title}</h2>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-gray-400">
            {description}
          </p>
        </div>

        {posts.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <BlogCard key={post.number} post={post} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-yellow-500/30 bg-[#111111] p-10 text-center">
            <h3 className="text-xl font-bold">{emptyMessage}</h3>
            <p className="mt-3 text-sm text-gray-400">
              Relevant articles will be added here soon.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

function Blogs() {
  const seoPosts = blogPosts.filter(
    (post) => post.category === "SEO" || post.category === "LOCAL SEO",
  );

  const websitePosts = blogPosts.filter((post) => post.category === "WEBSITE");

  const marketingPosts = blogPosts.filter(
    (post) =>
      post.category === "DIGITAL MARKETING" || post.category === "META ADS",
  );

  const aiPosts = blogPosts.filter(
    (post) => post.category === "AI & TECHNOLOGY",
  );

  return (
    <main className="overflow-hidden bg-[#080808] text-white">
      {/* HERO */}
      <section className="relative border-b border-white/10 px-5 py-24 md:py-32">
        <div className="absolute -right-32 top-0 h-96 w-96 rounded-full bg-yellow-500/10 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl">
          <p className="mb-5 text-xs font-black tracking-[0.35em] text-yellow-400">
            PR DIGITAL / KNOWLEDGE HUB
          </p>

          <h1 className="max-w-5xl text-4xl font-black leading-tight md:text-7xl">
            IDEAS THAT
            <span className="block text-yellow-400">INSPIRE GROWTH.</span>
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-8 text-gray-400 md:text-lg">
            Explore expert insights, digital marketing strategies, SEO guides
            and technology trends to take your business forward.
          </p>

          <a
            href="#all-blogs"
            className="mt-10 inline-block rounded-md bg-yellow-400 px-7 py-4 text-sm font-black text-black transition hover:bg-white"
          >
            EXPLORE ARTICLES ↘
          </a>
        </div>
      </section>

      {/* ALL BLOGS */}
      <BlogSection
        id="all-blogs"
        eyebrow="LATEST INSIGHTS"
        title="EXPLORE OUR BLOGS"
        description="Knowledge and ideas to help your business grow in the digital world."
        posts={blogPosts}
      />

      {/* SEO & LOCAL SEO */}
      <div className="bg-[#101010]">
        <BlogSection
          id="seo-local-seo"
          eyebrow="SEARCH ENGINE OPTIMIZATION"
          title="SEO & LOCAL SEO"
          description="Explore search optimization, Google rankings and local business visibility."
          posts={seoPosts}
        />
      </div>

      {/* WEBSITE DEVELOPMENT */}
      <BlogSection
        id="website-development"
        eyebrow="WEB DESIGN & DEVELOPMENT"
        title="WEBSITE DEVELOPMENT"
        description="Insights about professional websites, responsive design and modern web development."
        posts={websitePosts}
      />

      {/* DIGITAL MARKETING */}
      <div className="bg-[#101010]">
        <BlogSection
          id="digital-marketing"
          eyebrow="ONLINE GROWTH STRATEGIES"
          title="DIGITAL MARKETING"
          description="Explore digital marketing strategies, paid advertising and business promotion."
          posts={marketingPosts}
        />
      </div>

      {/* AI & AUTOMATION */}
      <BlogSection
        id="ai-automation"
        eyebrow="FUTURE OF TECHNOLOGY"
        title="AI & AUTOMATION"
        description="Discover how artificial intelligence and automation are transforming business workflows."
        posts={aiPosts}
      />

      {/* CTA */}
      <section className="px-5 pb-24">
        <div className="mx-auto max-w-7xl rounded-3xl border border-yellow-500/20 bg-gradient-to-br from-[#211b08] to-[#101010] px-7 py-16 text-center md:px-16">
          <p className="mb-4 text-xs font-bold tracking-[0.3em] text-yellow-400">
            LET'S GROW TOGETHER
          </p>

          <h2 className="text-3xl font-black md:text-5xl">
            READY TO GROW YOUR
            <span className="block text-yellow-400">DIGITAL PRESENCE?</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-gray-400">
            Connect with our team and discover the right digital growth
            solutions for your business.
          </p>

          <a
            href="/contact"
            className="mt-9 inline-block rounded-md bg-yellow-400 px-8 py-4 text-sm font-black text-black transition hover:bg-white"
          >
            CONTACT OUR TEAM ↗
          </a>
        </div>
      </section>
    </main>
  );
}

export default Blogs;
