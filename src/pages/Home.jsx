import { 
  Hero, 
  // Stats, 
  ServicesPreview, 
  WhyChooseUs,
  OngoingProjects,
  // PortfolioPreview, 
  Process, 
  // Testimonials, 
  CTA 
} from '../sections/home';
import Seo from '../seo/Seo';

const Home = () => {
  return (
    <>
      <Seo
        title="Custom Software Built Around Your Business"
        description="Anjaya Systems helps startups and growing businesses build custom software, SaaS products, CRM systems, web applications, mobile apps, and automation solutions."
        pathname="/"
        keywords={[
          'custom software development',
          'SaaS development',
          'CRM development',
          'business automation solutions',
          'software development company',
        ]}
      />
      <Hero />
      {/* <Stats /> */}
      <ServicesPreview />
      <WhyChooseUs />
      <OngoingProjects />
      {/* <PortfolioPreview /> */}
      <Process />
      {/* <Testimonials /> */}
      <CTA />
    </>
  );
};

export default Home;
