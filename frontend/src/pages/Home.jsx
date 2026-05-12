import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import HeroSection from "../sections/HeroSection";
import HowItWorks from "../sections/HowItWorks";
import AuditSection from "../sections/AuditSection";
import PricingSection from "../sections/PricingSection";
// import Testimonials from "../sections/Testimonials";
import FAQSection from "../sections/FAQSection";

const Home = () => {
  return (
    <div className="bg-[#f5f5f5] min-h-screen overflow-hidden">

      <Navbar />

      <HeroSection />

      <HowItWorks />

      <AuditSection />

      <PricingSection />

      {/* <Testimonials /> */}

      <FAQSection />

      <Footer />

    </div>
  );
};

export default Home;