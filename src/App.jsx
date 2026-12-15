import { BrowserRouter, Routes, Route, useParams } from "react-router-dom";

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

import SeoServicesPage from "./pages/SeoServices";
import ServicePage from "./pages/ServicePage";
import serviceData from "./pages/serviceData";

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

function ServiceRoute() {
  const { slug } = useParams();
  const data = serviceData[slug];

  if (!data) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center bg-[#080808] px-6 text-center text-white">
        <h1 className="mb-4 text-4xl font-bold">Page Not Found</h1>
        <p className="text-gray-400">
          The service page you are looking for does not exist.
        </p>
      </div>
    );
  }

  return <ServicePage {...data} />;
}

function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center bg-[#080808] px-6 text-center text-white">
      <h1 className="text-5xl font-black text-[#ffc900]">404</h1>
      <h2 className="mt-4 text-2xl font-bold">Page Not Found</h2>
      <p className="mt-3 text-gray-400">
        The page you are looking for does not exist.
      </p>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#080808] text-white">
        <TopBar />
        <Header />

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

          {/* SUCCESS STORIES LISTING */}
          <Route
            path="/clientele/success-stories"
            element={<ClienteleSubPage type="success" />}
          />

          {/* INDIVIDUAL SUCCESS STORY DETAIL PAGE */}
          <Route
            path="/clientele/success-stories/:slug"
            element={<SuccessStoryDetail />}
          />

          {/* PROJECTS */}
          <Route path="/projects" element={<ProjectsPage />} />

          {/* CONTACT */}
          <Route path="/contact" element={<ContactPage />} />

          {/* BLOGS */}
          <Route path="/blogs" element={<BlogsPage />} />
          <Route path="/blog" element={<BlogsPage />} />

          <Route path="/blog/category/:category" element={<BlogsPage />} />

          <Route path="/blog/:slug" element={<BlogDetails />} />

          {/* SEO SERVICES */}
          <Route path="/seo-services" element={<SeoServicesPage />} />

          <Route path="/agency/seo-services" element={<SeoServicesPage />} />

          {/* DYNAMIC AGENCY SERVICE PAGES */}
          <Route path="/agency/:slug" element={<ServiceRoute />} />

          {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
