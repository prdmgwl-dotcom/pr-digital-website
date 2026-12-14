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
import ProjectsPage from "./pages/Projects";
import BlogsPage from "./pages/Blogs";
import ContactPage from "./pages/Contact";

import SEO from "./pages/SEO";
import ServicePage from "./pages/ServicePage";
import serviceData from "./pages/serviceData";

// Home Page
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

// Dynamic Service Page
function ServiceRoute() {
  const { slug } = useParams();
  const data = serviceData[slug];

  if (!data) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center bg-[#080808] text-white px-6 text-center">
        <h1 className="text-4xl font-bold mb-4">Page Not Found</h1>
        <p className="text-gray-400">
          The service page you are looking for does not exist.
        </p>
      </div>
    );
  }

  return <ServicePage {...data} />;
}

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#080808] text-white">
        <TopBar />
        <Header />

        <Routes>
          {/* Main Pages */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/agency" element={<AgencyPage />} />
          <Route path="/academy" element={<AcademyPage />} />
          <Route path="/clientele" element={<ClientelePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/blogs" element={<BlogsPage />} />
          <Route path="/contact" element={<ContactPage />} />

          {/* SEO Page - Existing Custom Page */}
          <Route path="/seo-services" element={<SEO />} />
          <Route path="/agency/seo-services" element={<SEO />} />

          {/* Other Dynamic Service Pages */}
          <Route path="/agency/:slug" element={<ServiceRoute />} />
        </Routes>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
