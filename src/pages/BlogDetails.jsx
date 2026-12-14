import { blogPosts } from "./Blogs";
import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Clock3,
  MessageCircle,
} from "lucide-react";

const phoneNumber = "+917905336924";
const whatsappLink = `https://wa.me/${phoneNumber}`;

const createSlug = (title) =>
  title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export default function BlogDetails() {
  const { slug } = useParams();

  const post = blogPosts.find((item) => createSlug(item.title) === slug);

  useEffect(() => {
    if (!post) {
      document.title = "Article Not Found | PR Digital Marketing";
      return;
    }

    document.title = `${post.title} | PR Digital Marketing`;

    const description = post.description || post.intro || "";

    let metaDescription = document.querySelector('meta[name="description"]');

    if (!metaDescription) {
      metaDescription = document.createElement("meta");
      metaDescription.name = "description";
      document.head.appendChild(metaDescription);
    }

    metaDescription.content = description.slice(0, 155);

    let canonical = document.querySelector('link[rel="canonical"]');

    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }

    canonical.href = window.location.href;
  }, [post]);

  if (!post) {
    return (
      <main className="min-h-[70vh] bg-[#080808] text-white flex flex-col items-center justify-center px-6 text-center">
        <p className="text-[#D6AD60] uppercase tracking-[0.3em] text-sm mb-4">
          Article Not Found
        </p>
        <h1 className="text-4xl font-bold mb-5">Blog Not Available</h1>
        <p className="text-gray-400 mb-8">
          The article you are looking for may have been moved or does not exist.
        </p>
        <Link
          to="/blog"
          className="bg-[#D6AD60] text-black px-7 py-3 rounded-full font-semibold"
        >
          Back to Blogs
        </Link>
      </main>
    );
  }

  const relatedPosts = blogPosts
    .filter(
      (item) => item.category === post.category && item.title !== post.title,
    )
    .slice(0, 3);

  return (
    <main className="min-h-screen bg-[#080808] text-white">
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(214,173,96,0.16),transparent_40%)]" />

        <div className="relative max-w-7xl mx-auto px-5 md:px-8 pt-12 pb-14">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-gray-400 hover:text-[#D6AD60] transition mb-10"
          >
            <ArrowLeft size={17} />
            Back to Blogs
          </Link>

          <div className="max-w-4xl">
            <div className="inline-flex px-4 py-2 rounded-full border border-[#D6AD60]/30 text-[#D6AD60] text-xs tracking-widest uppercase mb-6">
              {post.category}
            </div>

            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight mb-7">
              {post.title}
            </h1>

            <p className="text-gray-400 text-base md:text-lg leading-8 mb-8">
              {post.description}
            </p>

            <div className="flex flex-wrap items-center gap-6 text-sm text-gray-400">
              <span className="flex items-center gap-2">
                <CalendarDays size={16} className="text-[#D6AD60]" />
                {post.date}
              </span>

              <span className="flex items-center gap-2">
                <Clock3 size={16} className="text-[#D6AD60]" />
                {post.readTime}
              </span>
            </div>
          </div>
        </div>
      </section>

      <article className="max-w-5xl mx-auto px-5 md:px-8 py-14">
        {post.image && (
          <img
            src={post.image}
            alt={post.title}
            className="w-full max-h-[520px] object-cover rounded-2xl border border-white/10 mb-12"
          />
        )}

        <div className="max-w-3xl mx-auto">
          <p className="text-gray-300 text-lg leading-9 mb-10">{post.intro}</p>

          <div className="space-y-10">
            {post.sections?.map((section, index) => (
              <section key={index}>
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                  {section.heading}
                </h2>
                <p className="text-gray-400 text-base md:text-lg leading-9">
                  {section.text}
                </p>
              </section>
            ))}
          </div>

          {post.conclusion && (
            <section className="mt-12 p-7 md:p-9 rounded-2xl border border-[#D6AD60]/25 bg-[#D6AD60]/5">
              <h2 className="text-2xl font-bold text-[#D6AD60] mb-4">
                Conclusion
              </h2>
              <p className="text-gray-300 leading-8">{post.conclusion}</p>
            </section>
          )}

          <div className="mt-12 rounded-2xl bg-[#151515] border border-white/10 p-7 md:p-9">
            <p className="text-[#D6AD60] text-sm uppercase tracking-widest mb-3">
              Need Digital Growth?
            </p>
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Let's Grow Your Business Online
            </h2>
            <p className="text-gray-400 leading-7 mb-7">
              Connect with PR Digital Marketing Agency for website development,
              SEO and digital marketing solutions.
            </p>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-[#D6AD60] text-black px-6 py-3 rounded-full font-semibold hover:bg-white transition"
            >
              <MessageCircle size={18} />
              Enquire on WhatsApp
              <ArrowRight size={17} />
            </a>
          </div>
        </div>
      </article>

      {relatedPosts.length > 0 && (
        <section className="max-w-7xl mx-auto px-5 md:px-8 pb-20">
          <div className="flex items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-[#D6AD60] text-xs tracking-[0.25em] uppercase mb-3">
                Keep Reading
              </p>
              <h2 className="text-3xl font-bold">Related Articles</h2>
            </div>
            <Link
              to="/blog"
              className="text-[#D6AD60] text-sm hover:text-white"
            >
              View All Blogs
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {relatedPosts.map((item) => (
              <Link
                key={item.number}
                to={`/blog/${createSlug(item.title)}`}
                className="group rounded-2xl overflow-hidden border border-white/10 bg-[#111] hover:border-[#D6AD60]/50 transition"
              >
                {item.image && (
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition duration-500"
                  />
                )}
                <div className="p-6">
                  <p className="text-[#D6AD60] text-xs uppercase tracking-widest mb-3">
                    {item.category}
                  </p>
                  <h3 className="text-lg font-semibold leading-7 group-hover:text-[#D6AD60] transition">
                    {item.title}
                  </h3>
                  <p className="text-gray-500 text-sm mt-4">Read Article →</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
