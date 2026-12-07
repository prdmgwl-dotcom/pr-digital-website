import { BrowserRouter, Routes, Route } from "react-router-dom";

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
import AcademyPage from "./pages/Academy";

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

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#080808] text-white">
        <TopBar />
        <Header />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/agency" element={<AgencyPage />} />
          <Route path="/academy" element={<AcademyPage />} />
        </Routes>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
