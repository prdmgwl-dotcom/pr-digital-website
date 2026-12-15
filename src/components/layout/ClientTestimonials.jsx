import { useRef } from "react";

const reviews = [
  {
    name: "Dr Nikhil Chugh",
    initial: "N",
    review: "Very professional and creative web designer highly recommend",
    photo: true,
  },
  {
    name: "Kajal Saini",
    initial: "K",
    review:
      "As a digital marketer in Gwalior, Sparsh uses smart, data-driven strategies.",
  },
  {
    name: "Narender Saini",
    initial: "N",
    review:
      "This digital marketing company in Gwalior takes a very personalized approach",
  },
  {
    name: "Arun Saini",
    initial: "A",
    review:
      "For a website designer in Gwalior, Sparsh is highly skilled and easy to communicate with.",
    photo: true,
  },
  {
    name: "Mukesh Kumar",
    initial: "M",
    review:
      "As a digital marketer in Gwalior, Sparsh helped you to grow your website traffic.",
  },
];

function GoogleIcon() {
  return (
    <span
      className="bg-gradient-to-br from-[#4285F4] via-[#34A853] to-[#EA4335] bg-clip-text text-[30px] font-black leading-none text-transparent"
      aria-label="Google"
      title="Google"
    >
      G
    </span>
  );
}

export default function ClientTestimonials() {
  const sliderRef = useRef(null);

  const moveSlider = (direction) => {
    if (!sliderRef.current) return;

    sliderRef.current.scrollBy({
      left: direction * 380,
      behavior: "smooth",
    });
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-[#1b3d47] via-[#22596a] to-[#28758a] px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
      <div className="mx-auto max-w-[1900px]">
        <div className="mb-10 text-center">
          <p className="text-xs font-extrabold uppercase tracking-[0.3em] text-[#f4d36b]">
            Client Testimonials
          </p>

          <h2 className="mt-3 text-3xl font-black text-white sm:text-4xl">
            WHAT OUR CLIENTS SAY
          </h2>

          <p className="mt-3 text-sm text-white/75 sm:text-base">
            Real experiences. Trusted relationships. Happy clients.
          </p>
        </div>

        <div className="relative">
          <button
            type="button"
            onClick={() => moveSlider(-1)}
            aria-label="Previous reviews"
            className="absolute -left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-gray-200 bg-white text-2xl text-gray-600 shadow-lg transition hover:bg-[#f4d36b] sm:-left-5 sm:h-12 sm:w-12"
          >
            ‹
          </button>

          <div
            ref={sliderRef}
            className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-1 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {reviews.map((item, index) => (
              <article
                key={item.name}
                className="flex min-h-[292px] w-[290px] shrink-0 snap-start flex-col rounded-2xl bg-white p-6 text-[#171717] shadow-xl transition duration-300 hover:-translate-y-1 hover:shadow-2xl sm:min-h-[292px] sm:w-[350px] sm:p-7"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#17649a] text-2xl font-medium text-white">
                    {item.initial}
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="truncate text-base font-extrabold">
                      {item.name}
                    </h3>
                    <p className="mt-1 text-sm text-gray-500">1 year ago</p>
                  </div>

                  <GoogleIcon />
                </div>

                <div className="mt-5 flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span
                      key={star}
                      className="text-[25px] leading-none text-[#fbbc04]"
                    >
                      ★
                    </span>
                  ))}
                  <span className="ml-2 text-sm font-bold text-[#4285f4]">
                    ✓
                  </span>
                </div>

                <p className="mt-4 flex-1 text-[16px] leading-[1.65] text-[#242424]">
                  {item.review}
                </p>

                <div className="mt-5 border-t border-gray-100 pt-4">
                  <p className="text-xs font-bold text-[#64748b]">
                    Client Feedback
                  </p>
                  <p className="mt-1 text-[11px] font-semibold text-gray-400">
                    PR Digital Marketing Agency
                  </p>
                </div>
              </article>
            ))}
          </div>

          <button
            type="button"
            onClick={() => moveSlider(1)}
            aria-label="Next reviews"
            className="absolute -right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-gray-200 bg-white text-2xl text-gray-600 shadow-lg transition hover:bg-[#f4d36b] sm:-right-5 sm:h-12 sm:w-12"
          >
            ›
          </button>
        </div>

        <p className="mt-5 text-center text-xs font-medium text-white/60">
          ← Swipe or use arrows to explore client reviews →
        </p>
      </div>
    </section>
  );
}
