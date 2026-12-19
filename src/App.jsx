import {
  BrowserRouter,
  Routes,
  Route,
  useParams,
  useLocation,
  Link,
} from "react-router-dom";

import Breadcrumbs from "./components/Breadcrumbs";
import { useEffect, useRef, useState } from "react";

// Layout Components
import TopBar from "./components/layout/TopBar";
import Header from "./components/layout/Header";
import Hero from "./components/layout/Hero";
import Services from "./components/layout/Services";
import WhyChooseUs from "./components/layout/WhyChooseUs";
import Portfolio from "./components/layout/Portfolio";
import Testimonials from "./components/layout/Testimonials";
import AcademySection from "./components/layout/Academy";
import Clients from "./components/layout/Clients";
import Footer from "./components/layout/Footer";
import FloatingContactBar from "./components/layout/FloatingContactBar";

// Main Pages
import AgencyPage from "./pages/Agency";
import AboutPage from "./pages/About";
import AcademyPage from "./pages/Academy";
import ClientelePage from "./pages/Clientele";
import ClienteleSubPage from "./pages/ClienteleSubPage";
import SuccessStoryDetail from "./pages/SuccessStoryDetail";
import ProjectsPage from "./pages/Projects";
import BlogsPage from "./pages/Blogs";
import BlogDetails from "./pages/BlogDetails";
import ContactPage from "./pages/Contact";

// Service Pages
import SeoServicesPage from "./pages/SeoServices";
import ServicePage from "./pages/ServicePage";
import serviceData from "./pages/serviceData";

// SPARSH VENTURES SECTION — MATCHES ABOUT PAGE DESIGN
function SparshVentures() {
  return (
    <section className="relative isolate overflow-hidden bg-[#08090d] px-3 py-16 text-white sm:px-5 sm:py-20 md:px-10 md:py-28">
      {/* Premium Background Effects */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(255,201,0,0.07),transparent_55%)]" />
      <div className="pointer-events-none absolute -left-32 top-20 -z-10 h-72 w-72 rounded-full bg-[#c91d25]/15 blur-[110px]" />
      <div className="pointer-events-none absolute -right-32 bottom-10 -z-10 h-72 w-72 rounded-full bg-[#12c8f5]/15 blur-[110px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-14 md:mb-16">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#ffc900]/25 bg-[#ffc900]/5 px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.25em] text-[#f4d36b] sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#ffc900]" />A Group of
            Digital Businesses
          </span>

          <h2 className="mt-5 text-3xl font-black tracking-tight sm:text-4xl md:text-6xl">
            SPARSH{" "}
            <span className="bg-gradient-to-r from-[#ffc900] to-[#e8a83e] bg-clip-text text-transparent">
              VENTURES
            </span>
          </h2>

          <p className="mt-4 text-sm leading-6 text-gray-400 sm:text-base md:text-xl">
            Building Brands. Creating Digital Growth.
          </p>

          <div className="mx-auto mt-6 h-1 w-16 rounded-full bg-gradient-to-r from-[#ffc900] to-[#e8a83e]" />
        </div>

        {/* Company Cards - Side by Side on Mobile & Desktop */}
        <div className="grid grid-cols-2 items-stretch gap-3 sm:gap-5 lg:gap-7">
          {/* PR DIGITAL */}
          <article className="group relative flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[#c91d25]/50 bg-[#101014] p-3 shadow-[0_12px_35px_rgba(201,29,37,0.10)] transition-all duration-500 hover:-translate-y-2 hover:border-[#ffc900]/60 hover:shadow-[0_20px_50px_rgba(201,29,37,0.20)] sm:rounded-3xl sm:p-5 md:p-8 lg:p-10">
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#c91d25] via-[#ffc900] to-[#c91d25]" />

            <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#c91d25]/10 blur-3xl transition duration-500 group-hover:bg-[#ffc900]/15" />

            <div className="relative flex flex-1 flex-col items-center text-center">
              {/* Logo */}
              <div className="mb-3 flex h-14 w-14 items-center justify-center overflow-hidden rounded-xl border border-[#ffc900]/20 bg-black shadow-[0_0_20px_rgba(255,201,0,0.08)] transition duration-500 group-hover:scale-105 sm:mb-5 sm:h-20 sm:w-20 sm:rounded-2xl md:h-24 md:w-24">
                <img
                  src="/images/pr-digital-logo.webp"
                  alt="PR Digital Marketing Agency Logo"
                  className="h-full w-full object-contain p-1.5 sm:p-2"
                />
              </div>

              <p className="text-[8px] font-extrabold uppercase leading-relaxed tracking-[0.12em] text-[#ffc900] sm:text-[10px] sm:tracking-[0.18em] md:text-xs">
                Digital Marketing Agency & Academy
              </p>

              <h3 className="mt-2 text-sm font-black leading-tight text-white sm:mt-3 sm:text-xl md:text-3xl">
                PR Digital Marketing
              </h3>

              {/* Google Ranking Badge */}
              <span className="mt-3 inline-flex items-center gap-1 rounded-full border border-[#ffc900]/25 bg-[#ffc900]/10 px-2 py-1 text-[8px] font-bold text-[#f4d36b] sm:mt-4 sm:gap-2 sm:px-3 sm:py-1.5 sm:text-xs">
                <span className="text-[#ffc900]">★</span>
                Google Ranked #1
              </span>

              <p className="mt-3 text-[9px] leading-4 text-gray-400 sm:mt-5 sm:text-xs sm:leading-6 md:text-sm">
                Digital Marketing · SEO · Social Media · Performance Ads ·
                Website Development
              </p>

              {/* Buttons */}
              <div className="mt-auto flex w-full flex-col gap-2 pt-5 sm:pt-7">
                {/* <a
                  href="https://www.prdigitalmarketing.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-8 items-center justify-center gap-1 rounded-lg bg-gradient-to-r from-[#c91d25] to-[#9f111b] px-2 py-2 text-[9px] font-extrabold text-white shadow-[0_5px_20px_rgba(201,29,37,0.25)] transition hover:brightness-110 sm:min-h-10 sm:gap-2 sm:rounded-xl sm:px-4 sm:text-xs md:text-sm"
                >
                  Visit Website <span>↗</span>
                </a> */}

                <a
                  href="/agency"
                  className="inline-flex min-h-8 items-center justify-center gap-1 rounded-lg border border-[#ffc900]/30 bg-[#ffc900]/5 px-2 py-2 text-[9px] font-bold text-[#f4d36b] transition hover:bg-[#ffc900]/10 sm:min-h-10 sm:gap-2 sm:rounded-xl sm:px-4 sm:text-xs md:text-sm"
                >
                  Explore Agency <span>↗</span>
                </a>
              </div>
            </div>
          </article>

          {/* SPARSH WEBTECH */}
          <article className="group relative flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[#174b86]/60 bg-[#0d1119] p-3 shadow-[0_12px_35px_rgba(18,200,245,0.08)] transition-all duration-500 hover:-translate-y-2 hover:border-[#12c8f5]/70 hover:shadow-[0_20px_50px_rgba(18,200,245,0.18)] sm:rounded-3xl sm:p-5 md:p-8 lg:p-10">
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#174b86] via-[#12c8f5] to-[#174b86]" />

            <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#12c8f5]/10 blur-3xl transition duration-500 group-hover:bg-[#174b86]/20" />

            <div className="relative flex flex-1 flex-col items-center text-center">
              {/* Logo */}
              <div className="mb-3 flex h-14 w-14 items-center justify-center overflow-hidden rounded-xl border border-[#12c8f5]/20 bg-gradient-to-br from-[#eaf3ff] to-[#f5f9ff] shadow-[0_0_20px_rgba(18,200,245,0.08)] transition duration-500 group-hover:scale-105 sm:mb-5 sm:h-20 sm:w-20 sm:rounded-2xl md:h-24 md:w-24">
                <img
                  src="/images/SPARSH-KHARYA-Digital-Marketer logo.webp"
                  alt="Sparsh WebTech Logo"
                  className="h-full w-full object-contain p-1.5 sm:p-2"
                />
              </div>

              <p className="text-[8px] font-extrabold uppercase leading-relaxed tracking-[0.12em] text-[#12c8f5] sm:text-[10px] sm:tracking-[0.18em] md:text-xs">
                IT & Web Design Company
              </p>

              <h3 className="mt-2 text-sm font-black leading-tight text-white sm:mt-3 sm:text-xl md:text-3xl">
                Sparsh WebTech
              </h3>

              {/* Google Ranking Badge */}
              <span className="mt-3 inline-flex items-center gap-1 rounded-full border border-[#12c8f5]/20 bg-[#12c8f5]/10 px-2 py-1 text-[8px] font-bold text-[#8beaff] sm:mt-4 sm:gap-2 sm:px-3 sm:py-1.5 sm:text-xs">
                <span className="text-[#12c8f5]">★</span>
                Google Ranked #1
              </span>

              <p className="mt-3 text-[9px] leading-4 text-gray-400 sm:mt-5 sm:text-xs sm:leading-6 md:text-sm">
                Web Design · Development · eCommerce · Shopify · IT Solutions
              </p>

              {/* Buttons */}
              <div className="mt-auto flex w-full flex-col gap-2 pt-5 sm:pt-7">
                <a
                  href="https://sparshwebtech.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-8 items-center justify-center gap-1 rounded-lg border border-[#12c8f5]/30 bg-[#12c8f5]/5 px-2 py-2 text-[9px] font-bold text-[#8beaff] transition hover:bg-[#12c8f5]/10 sm:min-h-10 sm:gap-2 sm:rounded-xl sm:px-4 sm:text-xs md:text-sm"
                >
                  Visit Website <span>↗</span>
                </a>

                {/* <a
                  href="/contact"
                  className="inline-flex min-h-8 items-center justify-center gap-1 rounded-lg border border-[#12c8f5]/30 bg-[#12c8f5]/5 px-2 py-2 text-[9px] font-bold text-[#8beaff] transition hover:bg-[#12c8f5]/10 sm:min-h-10 sm:gap-2 sm:rounded-xl sm:px-4 sm:text-xs md:text-sm"
                >
                  Explore WebTech <span>↗</span>
                </a> */}
              </div>
            </div>
          </article>
        </div>

        {/* Footer Tagline */}
        <p className="mt-8 text-center text-[9px] font-bold uppercase tracking-[0.12em] text-gray-500 sm:mt-10 sm:text-xs sm:tracking-[0.2em] md:text-sm">
          Two Companies. One Vision. Infinite Possibilities.
        </p>
      </div>
    </section>
  );
}

// REUSABLE SCROLL REVEAL
function ScrollReveal({
  children,
  direction = "up",
  delay = 0,
  className = "",
}) {
  const revealRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = revealRef.current;
    if (!element) return;

    // Accessibility: disable motion when the user prefers reduced motion.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(element);
        }
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -30px 0px",
      },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const hiddenTransform =
    {
      up: "translate3d(0, 40px, 0)",
      down: "translate3d(0, -40px, 0)",
      left: "translate3d(40px, 0, 0)",
      right: "translate3d(-40px, 0, 0)",
      zoom: "scale(0.96)",
    }[direction] || "translate3d(0, 40px, 0)";

  return (
    <div
      ref={revealRef}
      className={className}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible
          ? "translate3d(0, 0, 0) scale(1)"
          : hiddenTransform,
        transition:
          "opacity 700ms ease, transform 800ms cubic-bezier(0.22, 1, 0.36, 1)",
        transitionDelay: `${delay}ms`,
        willChange: isVisible ? "auto" : "opacity, transform",
      }}
    >
      {children}
    </div>
  );
}

// HOME PAGE
function Home() {
  return (
    <>
      {/* Home page sections reveal as they enter the viewport */}
      <ScrollReveal direction="up" delay={0}>
        <Hero />
      </ScrollReveal>

      <ScrollReveal direction="up" delay={80}>
        <Services />
      </ScrollReveal>

      <ScrollReveal direction="left" delay={100}>
        <WhyChooseUs />
      </ScrollReveal>

      <ScrollReveal direction="up" delay={120}>
        <Portfolio />
      </ScrollReveal>

      <ScrollReveal direction="right" delay={100}>
        <Testimonials />
      </ScrollReveal>

      <ScrollReveal direction="up" delay={80}>
        <AcademySection />
      </ScrollReveal>

      {/* SPARSH VENTURES - ABOVE OUR CLIENTS */}
      <ScrollReveal direction="zoom" delay={100}>
        <SparshVentures />
      </ScrollReveal>

      <ScrollReveal direction="up" delay={80}>
        <Clients />
      </ScrollReveal>
    </>
  );
}

// SCROLL TO TOP ON PAGE CHANGE
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "auto",
    });
  }, [pathname]);

  return null;
}

// DYNAMIC AGENCY SERVICE PAGE
function ServiceRoute() {
  const { slug } = useParams();

  const data = serviceData[slug];

  if (!data) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center bg-[#080808] px-6 text-center text-white">
        <h1 className="mb-4 text-4xl font-bold">Service Not Found</h1>

        <p className="max-w-lg text-gray-400">
          The service page you are looking for does not exist. Please explore
          our other services.
        </p>
      </div>
    );
  }

  return <ServicePage {...data} />;
}

// 404 PAGE
function NotFound() {
  return (
    <div className="flex min-h-[65vh] flex-col items-center justify-center bg-[#080808] px-6 text-center text-white">
      <h1 className="text-6xl font-black text-[#ffc900]">404</h1>

      <h2 className="mt-4 text-2xl font-bold">Page Not Found</h2>

      <p className="mt-3 max-w-md text-gray-400">
        The page you are looking for does not exist. Please check the URL or
        return to the homepage.
      </p>
    </div>
  );
}

// MAIN APP
function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />

      <div className="min-h-screen bg-[#080808] pb-24 text-white md:pb-0">
        {/* GLOBAL HEADER */}
        <TopBar />
        <Header />

        {/* ALL WEBSITE ROUTES */}
        <Routes>
          {/* HOME */}
          <Route path="/" element={<Home />} />

          {/* MAIN PAGES */}
          <Route
            path="/about"
            element={
              <>
                <AboutPage />
              </>
            }
          />

          <Route path="/agency" element={<AgencyPage />} />
          <Route path="/academy" element={<AcademyPage />} />

          {/* CLIENTELE OVERVIEW */}
          <Route path="/clientele" element={<ClientelePage />} />

          {/* OUR CLIENTELE */}
          <Route
            path="/clientele/our-clientele"
            element={<ClienteleSubPage type="clients" />}
          />

          {/* INDUSTRIES WE SERVE */}
          <Route
            path="/clientele/industries"
            element={<ClienteleSubPage type="industries" />}
          />

          {/* CLIENT TESTIMONIALS */}
          <Route
            path="/clientele/testimonials"
            element={<ClienteleSubPage type="testimonials" />}
          />

          {/* SUCCESS STORIES */}
          <Route
            path="/clientele/success-stories"
            element={<ClienteleSubPage type="success" />}
          />

          {/* SUCCESS STORY DETAILS */}
          <Route
            path="/clientele/success-stories/:slug"
            element={<SuccessStoryDetail />}
          />

          {/* PROJECTS */}
          <Route path="/projects" element={<ProjectsPage />} />
          <Route
            path="/projects/website-portfolio"
            element={<ProjectsPage />}
          />
          <Route path="/projects/ecommerce" element={<ProjectsPage />} />
          <Route
            path="/projects/marketing-case-studies"
            element={<ProjectsPage />}
          />

          {/* CONTACT */}
          <Route path="/contact" element={<ContactPage />} />

          {/* BLOG LISTING */}
          <Route path="/blogs" element={<BlogsPage />} />
          <Route path="/blog" element={<BlogsPage />} />

          {/* BLOG CATEGORY */}
          <Route path="/blog/category/:category" element={<BlogsPage />} />

          {/* SINGLE BLOG DETAIL */}
          <Route path="/blog/:slug" element={<BlogDetails />} />

          {/* SEO SERVICES */}
          <Route path="/seo-services" element={<SeoServicesPage />} />
          <Route path="/agency/seo-services" element={<SeoServicesPage />} />

          {/* ALL OTHER AGENCY SERVICE PAGES */}
          <Route path="/agency/:slug" element={<ServiceRoute />} />

          {/* 404 - PAGE NOT FOUND */}
          <Route path="*" element={<NotFound />} />
        </Routes>

        {/* GLOBAL FOOTER */}
        <Footer />

        {/* GLOBAL FLOATING CONTACT BAR */}
        <FloatingContactBar />
      </div>
    </BrowserRouter>
  );
}

export default App;
