import { useEffect, useState } from "react";

const phoneNumber = "+917905336924";
const whatsappLink = "https://wa.me/917905336924";

const blogPosts = [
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

function BlogCard({ post, onReadMore }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#111111] transition duration-300 hover:-translate-y-2 hover:border-yellow-500/50 hover:shadow-2xl hover:shadow-yellow-500/5">
      <div className="relative h-56 overflow-hidden">
        <img
          src={post.image}
          alt={post.title}
          loading="lazy"
          className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
        />

        <span className="absolute right-4 top-4 rounded-xl bg-yellow-400 px-4 py-2 text-center text-sm font-black leading-tight text-black shadow-lg">
          {post.date}
        </span>

        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-4 flex items-center justify-between gap-3">
          <span className="rounded-full border border-yellow-500/30 bg-yellow-400/10 px-4 py-2 text-xs font-bold tracking-wide text-yellow-400">
            {post.category}
          </span>
          <span className="text-xs text-gray-500">{post.readTime}</span>
        </div>

        <h3 className="text-xl font-extrabold leading-snug text-white transition group-hover:text-yellow-400">
          {post.title}
        </h3>

        <p className="mt-4 flex-1 text-sm leading-7 text-gray-400">
          {post.description}
        </p>

        <div className="mt-7 border-t border-white/10 pt-5">
          <button
            type="button"
            onClick={() => onReadMore(post)}
            className="flex w-full items-center justify-between text-sm font-bold text-yellow-400"
          >
            <span>READ MORE</span>
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-yellow-400 text-xl text-black transition group-hover:rotate-45">
              ↗
            </span>
          </button>
        </div>
      </div>
    </article>
  );
}

function BlogSection({ id, eyebrow, title, description, posts, onReadMore }) {
  return (
    <section id={id} className="scroll-mt-28 px-5 py-20 md:py-24">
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
              <BlogCard key={post.number} post={post} onReadMore={onReadMore} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-yellow-500/30 bg-[#111111] p-10 text-center">
            <h3 className="text-xl font-bold">Articles Coming Soon</h3>
            <p className="mt-3 text-sm text-gray-400">
              Relevant articles will be added here soon.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

function BlogDetails({ post, onClose }) {
  useEffect(() => {
    document.body.style.overflow = "hidden";

    const handleEscape = (event) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEscape);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[100] overflow-y-auto bg-black/90 p-3 backdrop-blur-sm md:p-8"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <article className="relative mx-auto my-5 max-w-4xl overflow-hidden rounded-3xl border border-white/10 bg-[#101010] shadow-2xl md:my-10">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close article"
          className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-black/70 text-2xl text-white transition hover:bg-yellow-400 hover:text-black"
        >
          ×
        </button>

        <div className="relative h-64 md:h-[420px]">
          <img
            src={post.image}
            alt={post.title}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
            <span className="rounded-full bg-yellow-400 px-4 py-2 text-xs font-black text-black">
              {post.category}
            </span>
            <h1 className="mt-5 text-3xl font-black leading-tight text-white md:text-5xl">
              {post.title}
            </h1>
            <p className="mt-4 text-sm text-gray-300">
              {post.date} · {post.readTime}
            </p>
          </div>
        </div>

        <div className="px-6 py-9 md:px-12 md:py-12">
          <p className="border-l-4 border-yellow-400 pl-5 text-lg leading-8 text-gray-200">
            {post.intro}
          </p>

          <div className="mt-10 space-y-9">
            {post.sections.map((section, index) => (
              <section key={section.heading}>
                <h2 className="text-xl font-extrabold text-yellow-400 md:text-2xl">
                  {section.heading}
                </h2>
                <p className="mt-4 leading-8 text-gray-400">{section.text}</p>
              </section>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-yellow-500/20 bg-yellow-400/5 p-6">
            <h2 className="text-xl font-bold text-white">Final Thoughts</h2>
            <p className="mt-3 leading-8 text-gray-300">{post.conclusion}</p>
          </div>

          <div className="mt-10 rounded-2xl bg-gradient-to-br from-[#28200a] to-[#151515] p-7 text-center md:p-10">
            <p className="text-xs font-bold tracking-[0.25em] text-yellow-400">
              NEED DIGITAL GROWTH SUPPORT?
            </p>
            <h2 className="mt-4 text-2xl font-black text-white md:text-3xl">
              Let's Grow Your Business Together
            </h2>
            <p className="mt-4 text-sm leading-7 text-gray-400">
              Connect with PR Digital Marketing Agency & Academy for website
              development, SEO and digital marketing solutions.
            </p>

            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-yellow-400 px-7 py-3 font-bold text-black transition hover:bg-white"
              >
                WhatsApp Us
              </a>
              <a
                href={`tel:${phoneNumber}`}
                className="rounded-full border border-yellow-400 px-7 py-3 font-bold text-yellow-400 transition hover:bg-yellow-400 hover:text-black"
              >
                Call Our Team
              </a>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="mt-8 w-full rounded-full border border-white/20 px-6 py-4 text-sm font-bold text-white transition hover:border-yellow-400 hover:text-yellow-400"
          >
            ← BACK TO ALL ARTICLES
          </button>
        </div>
      </article>
    </div>
  );
}

function Blogs() {
  const [selectedPost, setSelectedPost] = useState(null);

  useEffect(() => {
    document.title =
      "Digital Marketing, SEO & Technology Blogs | PR Digital Marketing";

    let description = document.querySelector('meta[name="description"]');

    if (!description) {
      description = document.createElement("meta");
      description.name = "description";
      document.head.appendChild(description);
    }

    description.content =
      "Explore SEO guides, digital marketing strategies, website development tips, Meta Ads and AI technology insights from PR Digital Marketing Agency & Academy.";
  }, []);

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
        onReadMore={setSelectedPost}
      />

      {/* SEO & LOCAL SEO */}
      <div className="bg-[#101010]">
        <BlogSection
          id="seo-local-seo"
          eyebrow="SEARCH ENGINE OPTIMIZATION"
          title="SEO & LOCAL SEO"
          description="Explore search optimization, Google rankings and local business visibility."
          posts={seoPosts}
          onReadMore={setSelectedPost}
        />
      </div>

      {/* WEBSITE DEVELOPMENT */}
      <BlogSection
        id="website-development"
        eyebrow="WEB DESIGN & DEVELOPMENT"
        title="WEBSITE DEVELOPMENT"
        description="Insights about professional websites, responsive design and modern web development."
        posts={websitePosts}
        onReadMore={setSelectedPost}
      />

      {/* DIGITAL MARKETING */}
      <div className="bg-[#101010]">
        <BlogSection
          id="digital-marketing"
          eyebrow="ONLINE GROWTH STRATEGIES"
          title="DIGITAL MARKETING"
          description="Explore digital marketing strategies, paid advertising and business promotion."
          posts={marketingPosts}
          onReadMore={setSelectedPost}
        />
      </div>

      {/* AI & AUTOMATION */}
      <BlogSection
        id="ai-automation"
        eyebrow="FUTURE OF TECHNOLOGY"
        title="AI & AUTOMATION"
        description="Discover how artificial intelligence and automation are transforming business workflows."
        posts={aiPosts}
        onReadMore={setSelectedPost}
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

      {/* ARTICLE DETAILS */}
      {selectedPost && (
        <BlogDetails
          post={selectedPost}
          onClose={() => setSelectedPost(null)}
        />
      )}
    </main>
  );
}

export default Blogs;
