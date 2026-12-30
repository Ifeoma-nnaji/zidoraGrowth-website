import Hero from "../../components/Hero/Hero";
import Services from "../../components/Services/Services";
import GrowthResults from "../../components/GrowthResults/GrowthResults";
import Portfolio from "../../components/Portfolio/Portfolio";
import Testimonials from "../../components/Testimonials/Testimonials";
import CTA from "../../components/CTA/CTA";

const HomePage = () => {
  return (
    <>
      <Hero />
      <Services />
      <GrowthResults />
      <Portfolio />
      <Testimonials />
      <CTA />
    </>
  );
};

export default HomePage;
