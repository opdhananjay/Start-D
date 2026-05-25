import { 
  Hero, 
  // Stats, 
  ServicesPreview, 
  WhyChooseUs, 
  // PortfolioPreview, 
  Process, 
  // Testimonials, 
  CTA 
} from '../sections/home';

const Home = () => {
  return (
    <>
      <Hero />
      {/* <Stats /> */}
      <ServicesPreview />
      <WhyChooseUs />
      {/* <PortfolioPreview /> */}
      <Process />
      {/* <Testimonials /> */}
      <CTA />
    </>
  );
};

export default Home;
