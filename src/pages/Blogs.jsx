import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";

const phoneNumber = "+917905336924";
const whatsappLink = "https://wa.me/917905336924";

export const blogPosts = [
  {
    number: "01",
    category: "SEO",
    date: "24 OCT",
    title: "How to Rank Your Business on Google in 2026",
    description:
      "Learn how SEO, quality content and local search optimization can improve your business visibility on Google.",
    readTime: "8 MIN READ",
    image:
      "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?auto=format&fit=crop&w=1200&q=85",
    intro:
      "Ranking your business on Google requires a combination of technical improvements, useful content, relevant keywords and a strong online presence. SEO is a long-term process that helps customers discover your business when they search for products and services.",
    sections: [
      {
        heading: "1. Understand Your Target Keywords",
        text: "Start by identifying the search terms your potential customers use. Research service-related keywords, location-based searches and questions related to your industry. Choose keywords that match your actual business offerings and customer intent.",
      },
      {
        heading: "2. Improve Your Website SEO",
        text: "Create clear page titles, useful meta descriptions, relevant headings and descriptive URLs. Make sure every important service has a dedicated page with original and helpful information. Add internal links to help visitors and search engines navigate your website.",
      },
      {
        heading: "3. Focus on Local SEO",
        text: "If you serve a particular city or region, optimize your Google Business Profile, keep your business details accurate and build relevant local citations. Encourage genuine customer reviews and provide useful location information on your website.",
      },
      {
        heading: "4. Publish Helpful Content",
        text: "Create articles that answer real customer questions. Avoid repeating keywords unnaturally. Useful, original and well-organized content can help establish your website as a relevant resource in your industry.",
      },
      {
        heading: "5. Monitor SEO Performance",
        text: "Use Google Search Console and analytics tools to understand impressions, clicks, search queries and landing page performance. Review the data regularly and improve pages where users are not finding what they need.",
      },
    ],
    conclusion:
      "SEO is not an overnight activity. A consistent strategy focused on technical health, content quality and customer intent can help build sustainable organic visibility.",
  },
  {
    number: "02",
    category: "DIGITAL MARKETING",
    date: "08 OCT",
    title: "Digital Marketing Strategies to Grow Your Business",
    description:
      "Discover practical digital marketing strategies to build your brand and reach more potential customers.",
    readTime: "7 MIN READ",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85",
    intro:
      "Digital marketing helps businesses connect with customers through online channels. A planned approach can improve brand awareness, generate enquiries and create better customer relationships.",
    sections: [
      {
        heading: "1. Build a Professional Website",
        text: "Your website acts as a central destination for your digital marketing campaigns. It should clearly explain your services, display business information, work well on mobile devices and make it easy for visitors to contact you.",
      },
      {
        heading: "2. Invest in Search Engine Optimization",
        text: "SEO helps your website appear in relevant organic search results. Focus on useful content, keyword research, technical improvements and local search optimization.",
      },
      {
        heading: "3. Use Social Media Marketing",
        text: "Choose social media platforms that your target audience actually uses. Publish informative posts, short videos, customer stories and updates that communicate your brand value.",
      },
      {
        heading: "4. Run Targeted Advertising Campaigns",
        text: "Google Ads and Meta Ads can help you reach specific audiences. Define campaign objectives, create relevant advertisements, use suitable landing pages and track meaningful conversions.",
      },
      {
        heading: "5. Measure and Improve",
        text: "Track website traffic, enquiries, cost per lead and campaign performance. Use this information to understand which channels are contributing to your business goals.",
      },
    ],
    conclusion:
      "The right digital marketing strategy depends on your business, audience and budget. Consistent execution and performance measurement are essential for improving results.",
  },
  {
    number: "03",
    category: "WEBSITE",
    date: "10 SEP",
    title: "Why Every Business Needs a Professional Website",
    description:
      "Understand how a professional website builds trust and creates new opportunities for your business.",
    readTime: "6 MIN READ",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=85",
    intro:
      "A professional website gives your business an online identity where customers can learn about your services, explore your work and contact your team. It also supports your SEO, advertising and digital branding efforts.",
    sections: [
      {
        heading: "1. Build Trust and Credibility",
        text: "A well-designed website communicates your business information, services, experience and contact details in a professional way. A clear online presence can help customers feel more confident when evaluating your business.",
      },
      {
        heading: "2. Make Your Business Discoverable",
        text: "A search-engine-friendly website can help customers find your products and services through Google. Proper page structure, useful content and technical optimization support search visibility.",
      },
      {
        heading: "3. Showcase Your Products and Services",
        text: "Use dedicated service pages, project galleries, product information and FAQs to help visitors understand what you offer and how your business can help them.",
      },
      {
        heading: "4. Generate Business Enquiries",
        text: "Clear contact information, enquiry forms, call buttons and WhatsApp links make it easier for interested visitors to connect with your team.",
      },
      {
        heading: "5. Make the Website Mobile-Friendly",
        text: "Many visitors browse websites on smartphones. Responsive layouts, readable text, accessible navigation and fast-loading pages help create a better experience across devices.",
      },
    ],
    conclusion:
      "A professional website is an important digital foundation for businesses that want to build credibility, communicate their services and create opportunities online.",
  },
  {
    number: "04",
    category: "META ADS",
    date: "18 AUG",
    title: "How Meta Ads Can Generate Quality Business Leads",
    description:
      "Explore audience targeting, creative strategy and campaign optimization for better advertising results.",
    readTime: "9 MIN READ",
    image:
      "https://images.unsplash.com/photo-1557838923-2985c318be48?auto=format&fit=crop&w=1200&q=85",
    intro:
      "Meta advertising allows businesses to reach audiences across Facebook and Instagram. When campaigns are planned around a clear objective and relevant audience, they can support brand awareness, enquiries and sales.",
    sections: [
      {
        heading: "1. Define Your Campaign Objective",
        text: "Before launching an advertisement, decide whether you want enquiries, website purchases, messages or awareness. The campaign objective should match the action you expect customers to take.",
      },
      {
        heading: "2. Understand Your Audience",
        text: "Consider customer location, interests, age range and buying behaviour where appropriate. Use audience insights and campaign data to improve targeting over time.",
      },
      {
        heading: "3. Create Strong Ad Creatives",
        text: "Use clear visuals, relevant offers and concise messaging. Your advertisement should quickly explain what you provide and why the audience should take the next step.",
      },
      {
        heading: "4. Optimize the Landing Experience",
        text: "Ensure the landing page or enquiry destination matches the advertisement. Keep forms simple, contact details visible and the next action easy to understand.",
      },
      {
        heading: "5. Track Campaign Results",
        text: "Monitor spend, reach, clicks, enquiries, cost per result and conversion quality. Do not judge campaign success only by likes or impressions.",
      },
    ],
    conclusion:
      "Successful Meta Ads require testing, relevant creatives, proper tracking and continuous optimization. Campaign performance varies according to audience, offer, competition and budget.",
  },
  {
    number: "05",
    category: "LOCAL SEO",
    date: "12 JUL",
    title: "Google Business Profile: A Guide for Local Businesses",
    description:
      "Learn how to optimize your Google Business Profile and improve your local online presence.",
    readTime: "7 MIN READ",
    image:
      "https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?auto=format&fit=crop&w=1200&q=85",
    intro:
      "Google Business Profile helps eligible businesses manage how their information appears across Google Search and Maps. Accurate and useful business information makes it easier for potential customers to understand and contact your business.",
    sections: [
      {
        heading: "1. Complete Your Business Information",
        text: "Use your accurate business name, address or service area, phone number, website and business hours. Keep the information consistent with your actual business details.",
      },
      {
        heading: "2. Select Relevant Categories",
        text: "Choose the most accurate primary business category and relevant additional categories. Categories should describe your actual business activities.",
      },
      {
        heading: "3. Add Quality Business Photos",
        text: "Upload genuine photos of your business location, team, products and services where appropriate. Keep images clear, current and relevant to your customers.",
      },
      {
        heading: "4. Manage Customer Reviews",
        text: "Encourage genuine customers to share honest feedback. Respond professionally to reviews and address customer concerns constructively.",
      },
      {
        heading: "5. Keep Your Profile Updated",
        text: "Update business hours, services, contact details and other available profile information whenever something changes. Regularly review the accuracy of your listing.",
      },
    ],
    conclusion:
      "A well-maintained Google Business Profile can support local discovery and help customers access accurate information about your business.",
  },
  {
    number: "06",
    category: "AI & TECHNOLOGY",
    date: "05 JUN",
    title: "How AI Is Transforming Digital Marketing",
    description:
      "Explore how artificial intelligence and automation are changing modern marketing workflows.",
    readTime: "8 MIN READ",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=85",
    intro:
      "Artificial intelligence is changing how businesses plan, create and analyze digital marketing activities. AI-powered tools can support research, content workflows, customer communication and data analysis.",
    sections: [
      {
        heading: "1. Faster Research and Planning",
        text: "AI tools can help marketers organize research, summarize information, identify content ideas and prepare campaign outlines. Human review remains important for accuracy and relevance.",
      },
      {
        heading: "2. Content Creation Assistance",
        text: "AI can assist with drafting ideas, outlines, captions and content variations. Businesses should review all generated content to ensure it is original, accurate and aligned with their brand.",
      },
      {
        heading: "3. Better Customer Communication",
        text: "Chatbots and automated messaging workflows can help answer common questions and direct enquiries. Clear escalation to a human team is important when a customer needs personal assistance.",
      },
      {
        heading: "4. Data Analysis and Insights",
        text: "AI-assisted analytics can help identify patterns in campaign performance, customer behaviour and website activity. Decisions should still be checked against reliable data.",
      },
      {
        heading: "5. Responsible AI Implementation",
        text: "Protect customer information, review generated outputs and avoid publishing unsupported claims. AI should support your marketing team rather than replace business judgment.",
      },
    ],
    conclusion:
      "AI can make digital marketing workflows more efficient when used thoughtfully. A combination of technology, creativity and human expertise remains important.",
  },
];

const categories = [
  {
    slug: "seo-local-seo",
    name: "SEO & Local SEO",
    eyebrow: "GET FOUND ON GOOGLE",
    description:
      "Explore SEO strategies, Google rankings, keyword research and local search visibility to help customers discover your business.",
    icon: "⌕",
  },
  {
    slug: "website-development",
    name: "Website Development",
    eyebrow: "BUILD YOUR DIGITAL IDENTITY",
    description:
      "Discover website design, development, user experience and technology insights for building a powerful online presence.",
    icon: "⌘",
  },
  {
    slug: "digital-marketing",
    name: "Digital Marketing",
    eyebrow: "GROW YOUR BRAND",
    description:
      "Learn about digital marketing, Meta Ads, Google Ads, social media and practical strategies to reach more customers.",
    icon: "↗",
  },
  {
    slug: "ai-automation",
    name: "AI & Automation",
    eyebrow: "EXPLORE WHAT'S NEXT",
    description:
      "Understand AI tools, marketing automation and emerging technologies that can make business workflows smarter.",
    icon: "✳",
  },
];

function createSlug(title) {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function getCategorySlug(category) {
  if (category === "SEO" || category === "LOCAL SEO") {
    return "seo-local-seo";
  }
  if (category === "WEBSITE") {
    return "website-development";
  }
  if (category === "DIGITAL MARKETING" || category === "META ADS") {
    return "digital-marketing";
  }
  if (category === "AI & TECHNOLOGY") {
    return "ai-automation";
  }
  return "digital-marketing";
}

function BlogCard({ post, featured = false }) {
  const articleUrl = `/blog/${createSlug(post.title)}`;

  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#111111] transition duration-500 hover:-translate-y-2 hover:border-yellow-400/50 hover:shadow-2xl hover:shadow-yellow-500/10 ${
        featured ? "md:flex-row" : ""
      }`}
    >
      <Link
        to={articleUrl}
        aria-label={`Read ${post.title}`}
        className={`relative block overflow-hidden ${
          featured ? "h-64 md:h-auto md:w-1/2" : "h-56"
        }`}
      >
        <img
          src={post.image}
          alt={post.title}
          loading="lazy"
          className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <span className="absolute left-4 top-4 rounded-full border border-yellow-400/30 bg-black/70 px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-yellow-400 backdrop-blur-md">
          {post.category}
        </span>
        <span className="absolute bottom-4 left-4 text-xs font-bold text-white">
          {post.date}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-6 md:p-7">
        <div className="mb-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-gray-400">
          <span className="inline-flex items-center gap-2">
            <span className="text-yellow-400" aria-hidden="true">
              ✍
            </span>
            <span>
              <span className="text-gray-500">Author:</span> PR Digital
              Marketing Agency
            </span>
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="text-yellow-400" aria-hidden="true">
              ▦
            </span>
            <span>
              <span className="text-gray-500">Date:</span> {post.date}
            </span>
          </span>
          <span className="text-[10px] font-bold uppercase tracking-wider text-yellow-400">
            {post.readTime}
          </span>
        </div>

        <Link to={articleUrl}>
          <h2
            className={`font-extrabold leading-snug text-white transition group-hover:text-yellow-400 ${
              featured ? "text-2xl md:text-3xl" : "text-xl"
            }`}
          >
            {post.title}
          </h2>
        </Link>

        <p className="mt-4 flex-1 text-sm leading-7 text-gray-400">
          {post.description}
        </p>

        <div className="mt-7 border-t border-white/10 pt-5">
          <Link
            to={articleUrl}
            className="flex w-full items-center justify-between text-xs font-black tracking-widest text-yellow-400"
          >
            <span>READ FULL ARTICLE</span>
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-yellow-400 text-xl text-black transition duration-300 group-hover:rotate-45">
              ↗
            </span>
          </Link>
        </div>
      </div>
    </article>
  );
}

function Blogs() {
  const { category: categoryParam } = useParams();
  const [search, setSearch] = useState("");
  const [visibleCount, setVisibleCount] = useState(6);

  const activeCategory = categories.find((item) => item.slug === categoryParam);

  const categoryPosts = useMemo(() => {
    if (!activeCategory) return blogPosts;
    return blogPosts.filter(
      (post) => getCategorySlug(post.category) === activeCategory.slug,
    );
  }, [activeCategory]);

  const filteredPosts = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return categoryPosts;

    return categoryPosts.filter((post) =>
      [post.title, post.description, post.category, post.intro]
        .join(" ")
        .toLowerCase()
        .includes(query),
    );
  }, [categoryPosts, search]);

  // Feature the first article only on the main Blog page when no search is active.
  const featuredPost = !activeCategory && !search ? filteredPosts[0] : null;
  const remainingPosts = featuredPost ? filteredPosts.slice(1) : filteredPosts;
  const visiblePosts = remainingPosts.slice(0, visibleCount);

  useEffect(() => {
    setVisibleCount(6);
    setSearch("");
  }, [categoryParam]);

  useEffect(() => {
    const pageTitle = activeCategory
      ? `${activeCategory.name} Blogs & Insights | PR Digital Marketing`
      : "Digital Marketing, SEO & Technology Blogs | PR Digital Marketing";

    const pageDescription = activeCategory
      ? activeCategory.description
      : "Explore SEO guides, digital marketing strategies, website development tips, Meta Ads and AI technology insights from PR Digital Marketing Agency & Academy.";

    document.title = pageTitle;

    let descriptionTag = document.querySelector('meta[name="description"]');
    if (!descriptionTag) {
      descriptionTag = document.createElement("meta");
      descriptionTag.name = "description";
      document.head.appendChild(descriptionTag);
    }
    descriptionTag.content = pageDescription;

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = `${window.location.origin}${
      activeCategory ? `/blog/category/${activeCategory.slug}` : "/blog"
    }`;
  }, [activeCategory]);

  return (
    <main className="min-h-screen overflow-hidden bg-[#080808] text-white">
      {/* HERO */}
      <section className="relative border-b border-white/10 px-5 pb-20 pt-24 md:pb-28 md:pt-32">
        <div className="absolute -right-32 top-0 h-96 w-96 rounded-full bg-yellow-500/10 blur-[120px]" />
        <div className="absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-yellow-500/5 blur-[100px]" />

        <div className="relative mx-auto max-w-7xl">
          <div className="mb-8 flex items-center gap-3 text-[10px] font-black tracking-[0.3em] text-yellow-400">
            <span>PR DIGITAL</span>
            <span className="h-px w-10 bg-yellow-400/50" />
            <span>KNOWLEDGE HUB</span>
          </div>

          <div className="grid items-end gap-10 lg:grid-cols-[1.3fr_0.7fr]">
            <div>
              <h1 className="max-w-5xl text-4xl font-black leading-[1.08] md:text-6xl lg:text-7xl">
                {activeCategory ? (
                  <>
                    {activeCategory.name}
                    <span className="mt-2 block text-yellow-400">
                      INSIGHTS.
                    </span>
                  </>
                ) : (
                  <>
                    IDEAS THAT
                    <span className="mt-2 block text-yellow-400">
                      INSPIRE GROWTH.
                    </span>
                  </>
                )}
              </h1>

              <p className="mt-7 max-w-2xl text-sm leading-8 text-gray-400 md:text-base">
                {activeCategory
                  ? activeCategory.description
                  : "Explore expert insights, practical digital marketing strategies, SEO guides and technology trends to take your business forward."}
              </p>

              <a
                href="#all-blogs"
                className="mt-9 inline-block rounded-full bg-yellow-400 px-7 py-4 text-xs font-black tracking-wider text-black transition hover:bg-white"
              >
                EXPLORE ARTICLES ↘
              </a>
            </div>

            <div className="relative overflow-hidden rounded-3xl border border-yellow-500/20 bg-gradient-to-br from-[#211b08] to-[#111111] p-7 md:p-9">
              <span className="text-[10px] font-black tracking-[0.3em] text-yellow-400">
                KNOWLEDGE THAT MOVES BUSINESS
              </span>
              <div className="mt-8 flex items-end gap-3">
                <span className="text-6xl font-black text-white">
                  {blogPosts.length.toString().padStart(2, "0")}
                </span>
                <span className="pb-2 text-xs font-bold uppercase tracking-widest text-gray-400">
                  Published Articles
                </span>
              </div>
              <div className="mt-7 h-px bg-white/10" />
              <p className="mt-6 text-sm leading-7 text-gray-400">
                Ideas, strategies and practical knowledge for businesses
                building their digital future.
              </p>
              <div className="absolute -bottom-16 -right-10 h-40 w-40 rounded-full border border-yellow-400/10" />
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORY NAVIGATION */}
      <section className="border-b border-white/10 bg-[#0d0d0d] px-5 py-7">
        <div className="mx-auto max-w-7xl">
          <div className="mb-5 flex items-center justify-between gap-4">
            <p className="text-[10px] font-black tracking-[0.25em] text-gray-500">
              EXPLORE BY CATEGORY
            </p>
            <Link
              to="/blog"
              className="text-xs font-bold text-yellow-400 transition hover:text-white"
            >
              VIEW ALL ARTICLES ↗
            </Link>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((item) => {
              const isActive = activeCategory?.slug === item.slug;
              return (
                <Link
                  key={item.slug}
                  to={`/blog/category/${item.slug}`}
                  className={`group flex items-center justify-between rounded-xl border p-5 transition duration-300 ${
                    isActive
                      ? "border-yellow-400 bg-yellow-400 text-black"
                      : "border-white/10 bg-[#141414] text-white hover:border-yellow-400/50 hover:bg-[#1a1a1a]"
                  }`}
                >
                  <div>
                    <p
                      className={`text-[9px] font-bold tracking-[0.2em] ${
                        isActive ? "text-black/60" : "text-gray-500"
                      }`}
                    >
                      {item.eyebrow}
                    </p>
                    <h2 className="mt-2 text-sm font-extrabold">{item.name}</h2>
                  </div>
                  <span className="text-2xl transition group-hover:translate-x-1">
                    {item.icon}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ARTICLE LIST */}
      <section id="all-blogs" className="scroll-mt-24 px-5 py-20 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
            <div>
              <p className="mb-3 text-[10px] font-black tracking-[0.3em] text-yellow-400">
                {activeCategory
                  ? activeCategory.eyebrow
                  : "LATEST INSIGHTS & IDEAS"}
              </p>
              <h2 className="text-3xl font-black md:text-5xl">
                {activeCategory ? activeCategory.name : "EXPLORE OUR BLOGS"}
                <span className="text-yellow-400">.</span>
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-gray-400">
                {activeCategory
                  ? activeCategory.description
                  : "Knowledge, ideas and strategies to help your business grow in the digital world."}
              </p>
            </div>

            <div className="w-full lg:max-w-sm">
              <label
                htmlFor="blog-search"
                className="mb-2 block text-[10px] font-bold tracking-[0.2em] text-gray-500"
              >
                SEARCH ARTICLES
              </label>
              <div className="flex items-center rounded-full border border-white/10 bg-[#141414] px-5 transition focus-within:border-yellow-400/60">
                <span className="text-lg text-yellow-400">⌕</span>
                <input
                  id="blog-search"
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search topics, SEO, marketing..."
                  className="w-full bg-transparent px-3 py-4 text-sm text-white outline-none placeholder:text-gray-600"
                />
                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch("")}
                    className="text-xs text-yellow-400"
                  >
                    CLEAR
                  </button>
                )}
              </div>
            </div>
          </div>

          {featuredPost && (
            <div className="mb-14">
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-8 bg-yellow-400" />
                <p className="text-[10px] font-black tracking-[0.25em] text-yellow-400">
                  FEATURED ARTICLE
                </p>
              </div>
              <BlogCard post={featuredPost} featured />
            </div>
          )}

          {visiblePosts.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {visiblePosts.map((post) => (
                <BlogCard key={post.number} post={post} />
              ))}
            </div>
          ) : !featuredPost ? (
            <div className="rounded-2xl border border-dashed border-yellow-500/30 bg-[#111111] px-6 py-16 text-center">
              <span className="text-4xl text-yellow-400">⌕</span>
              <h3 className="mt-5 text-xl font-bold text-white">
                No Articles Found
              </h3>
              <p className="mt-3 text-sm text-gray-400">
                Try another search term or explore a different category.
              </p>
              <button
                type="button"
                onClick={() => setSearch("")}
                className="mt-6 rounded-full bg-yellow-400 px-6 py-3 text-xs font-black text-black"
              >
                CLEAR SEARCH
              </button>
            </div>
          ) : null}

          {remainingPosts.length > visibleCount && (
            <div className="mt-12 text-center">
              <button
                type="button"
                onClick={() => setVisibleCount((count) => count + 6)}
                className="rounded-full border border-yellow-400/50 px-8 py-4 text-xs font-black tracking-widest text-yellow-400 transition hover:bg-yellow-400 hover:text-black"
              >
                LOAD MORE ARTICLES +
              </button>
            </div>
          )}

          <p className="mt-10 text-center text-xs text-gray-600">
            Showing {visiblePosts.length + (featuredPost ? 1 : 0)} of{" "}
            {filteredPosts.length} articles
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 pb-24">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-yellow-500/20 bg-gradient-to-br from-[#211b08] to-[#101010] px-7 py-16 text-center md:px-16">
          <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full border border-yellow-400/10" />
          <div className="absolute -bottom-32 -left-16 h-64 w-64 rounded-full border border-yellow-400/10" />
          <div className="relative">
            <p className="mb-4 text-[10px] font-black tracking-[0.3em] text-yellow-400">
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
            <Link
              to="/contact"
              className="mt-9 inline-block rounded-full bg-yellow-400 px-8 py-4 text-xs font-black tracking-wider text-black transition hover:bg-white"
            >
              CONTACT OUR TEAM ↗
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Blogs;
