import {
  BrowserRouter,
  Routes,
  Route,
  useParams,
  useLocation,
  Link,
} from "react-router-dom";

import Breadcrumbs from "./components/Breadcrumbs";
import { useEffect } from "react";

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

// SPARSH VENTURES SECTION
function SparshVentures() {
  return (
    <section className="relative overflow-hidden bg-[#f8fafc] py-16 text-[#111827] sm:py-20 lg:py-24">
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-yellow-400/10 blur-[100px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-blue-400/10 blur-[100px]" />

      <div className="relative mx-auto max-w-[1450px] px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">
          <span className="inline-flex items-center gap-2 rounded-full border border-yellow-500/30 bg-yellow-400/10 px-4 py-2 text-[10px] font-extrabold uppercase tracking-[3px] text-[#a16207] sm:text-xs">
            <span className="h-2 w-2 rounded-full bg-yellow-500" />A Group of
            Digital Businesses
          </span>

          <h2 className="mt-5 text-3xl font-black tracking-tight text-[#111827] sm:text-4xl md:text-5xl">
            SPARSH <span className="text-[#c99a26]">VENTURES</span>
          </h2>

          <p className="mt-4 text-base text-gray-500 sm:text-lg md:text-xl">
            Building Brands. Creating Digital Growth.
          </p>

          <div className="mx-auto mt-5 h-1.5 w-20 rounded-full bg-gradient-to-r from-yellow-400 to-yellow-600" />
        </div>

        {/* Company Cards */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          {/* PR Digital Marketing */}
          <div className="group relative overflow-hidden rounded-[28px] border border-white bg-white p-6 text-center shadow-[0_10px_40px_rgba(15,23,42,0.06)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_25px_60px_rgba(15,23,42,0.12)] sm:p-8 lg:p-10">
            {/* Top Accent */}
            <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-red-500 via-yellow-400 to-yellow-600" />

            {/* Logo */}
            <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-red-50 to-yellow-50 shadow-inner transition-transform duration-500 group-hover:scale-105 sm:h-28 sm:w-28">
              <div className="text-3xl font-black tracking-tight">
                <span className="text-red-600">PR</span>
                <span className="text-yellow-500">.</span>
              </div>
            </div>

            {/* Company Name */}
            <h3 className="mt-6 text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl">
              PR Digital Marketing
            </h3>

            <p className="mt-3 text-sm font-medium text-gray-500 sm:text-base">
              Digital Marketing Agency & Academy
            </p>

            {/* Google Rank */}
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-green-100 bg-green-50 px-4 py-2 text-sm font-bold text-green-700">
              <span className="text-lg">★</span>
              Google Ranked #1
            </div>

            {/* Specialization */}
            <p className="mt-5 text-sm leading-7 text-gray-600 sm:text-base">
              Digital Marketing <span className="text-yellow-500">•</span> SEO
              <span className="text-yellow-500"> • </span>Social Media
              <span className="text-yellow-500"> • </span>Performance Ads
            </p>

            {/* CTA */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/agency"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-red-600 to-red-700 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-red-600/20 transition-all duration-300 hover:scale-105 hover:shadow-red-600/30"
              >
                Explore Agency
                <span>↗</span>
              </Link>

              <a
                href="https://www.prdigitalmarketing.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-gray-200 bg-white px-6 py-3 text-sm font-bold text-gray-700 transition-all duration-300 hover:border-yellow-400 hover:bg-yellow-50"
              >
                Visit Website
                <span>↗</span>
              </a>
            </div>
          </div>

          {/* Sparsh WebTech */}
          <div className="group relative overflow-hidden rounded-[28px] border border-white bg-white p-6 text-center shadow-[0_10px_40px_rgba(15,23,42,0.06)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_25px_60px_rgba(15,23,42,0.12)] sm:p-8 lg:p-10">
            {/* Top Accent */}
            <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-sky-400 via-blue-500 to-indigo-600" />

            {/* Logo */}
            <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-sky-50 to-blue-100 shadow-inner transition-transform duration-500 group-hover:scale-105 sm:h-28 sm:w-28">
              <div className="text-3xl font-black tracking-tight text-blue-700">
                SW<span className="text-sky-400">.</span>
              </div>
            </div>

            {/* Company Name */}
            <h3 className="mt-6 text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl">
              Sparsh WebTech
            </h3>

            <p className="mt-3 text-sm font-medium text-gray-500 sm:text-base">
              IT & Web Design Company
            </p>

            {/* Google Rank */}
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-green-100 bg-green-50 px-4 py-2 text-sm font-bold text-green-700">
              <span className="text-lg">★</span>
              Google Ranked #1
            </div>

            {/* Specialization */}
            <p className="mt-5 text-sm leading-7 text-gray-600 sm:text-base">
              Web Design <span className="text-sky-500">•</span> Development
              <span className="text-sky-500"> • </span>E-commerce
              <span className="text-sky-500"> • </span>IT Solutions
            </p>

            {/* CTA */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/projects"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-indigo-700 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition-all duration-300 hover:scale-105 hover:shadow-blue-600/30"
              >
                Explore WebTech
                <span>↗</span>
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-gray-200 bg-white px-6 py-3 text-sm font-bold text-gray-700 transition-all duration-300 hover:border-sky-400 hover:bg-sky-50"
              >
                Get in Touch
                <span>↗</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Tagline */}
        <div className="mt-10 text-center sm:mt-12">
          <p className="text-xs font-semibold uppercase tracking-[2px] text-gray-400 sm:text-sm">
            Two Companies. One Vision. Infinite Possibilities.
          </p>
        </div>
      </div>
    </section>
  );
}

// HOME PAGE
function Home() {
  return (
    <>
      <Hero />
      <Services />
      <WhyChooseUs />
      <Portfolio />
      <Testimonials />
      <AcademySection />

      {/* SPARSH VENTURES - ABOVE OUR CLIENTS */}
      <SparshVentures />

      <Clients />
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
                <SparshVentures />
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
