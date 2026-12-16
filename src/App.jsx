import {
  BrowserRouter,
  Routes,
  Route,
  useParams,
  useLocation,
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
          <Route path="/about" element={<AboutPage />} />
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

          {/* BLOG LISTING ALTERNATE URL */}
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
