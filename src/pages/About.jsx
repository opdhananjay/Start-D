import { motion } from 'framer-motion';
import { 
  ArrowRight, 
  Target, 
  Eye, 
  Lightbulb, 
  Award, 
  CheckCircle, 
  Users, 
  TrendingUp,
  Briefcase,
  MessageCircle
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { companyInfo, founders, companyValues, technologies } from '../data/siteData';
import SectionHeading from '../components/ui/SectionHeading';
import Seo from '../seo/Seo';

const iconMap = {
  Lightbulb,
  Award,
  Eye,
  Users,
  CheckCircle,
  TrendingUp,
};

const About = () => {
  return (
    <div className="pt-16">
      <Seo
        title="About"
        description="Learn about Anjaya Systems, a software development company focused on custom software, SaaS, CRM systems, web apps, and automation solutions for growing businesses."
        pathname="/about"
        keywords={[
          'about Anjaya Systems',
          'software development team',
          'custom software company Mumbai',
          'SaaS product development team',
        ]}
      />
      {/* Hero Section */}
      <section className="py-20 relative overflow-hidden">
        {/* Premium layered background */}
        <div className="absolute inset-0 bg-radial-accent" />
        <div className="absolute inset-0 bg-grid-pattern opacity-30" />
        
        {/* Organic accents */}
        <div className="absolute top-[20%] right-[10%] w-[400px] h-[400px] bg-gradient-to-bl from-violet-100/25 via-transparent to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-[-10%] left-[5%] w-[300px] h-[300px] bg-gradient-to-tr from-primary-100/20 via-transparent to-transparent rounded-full blur-3xl" />
        
        <div className="container-custom relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-block px-3 py-1 mb-5 text-xs font-semibold uppercase tracking-wider rounded-full bg-primary-50 text-primary-600 border border-primary-100"
            >
              About Us
            </motion.span>
            
            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
              className="text-[2.5rem] sm:text-5xl font-bold text-gray-900 mb-5 tracking-tight leading-tight"
            >
              Engineering ideas{' '}
              <span className="text-primary-600">into reality</span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-base text-gray-600 leading-relaxed max-w-2xl mx-auto"
            >
              We're a software engineering team from Mumbai, built by developers 
              who believe in clean code, honest communication, and shipping products that work.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-diagonal-lines opacity-40" />
        <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-gradient-to-bl from-gray-100/60 via-transparent to-transparent" />
        
        <div className="container-custom relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-block px-3 py-1 mb-5 text-xs font-semibold uppercase tracking-wider rounded-full bg-primary-50 text-primary-600 border border-primary-100">
                Our Story
              </span>
              <h2 className="text-3xl md:text-[2.5rem] font-bold text-gray-900 mb-5 tracking-tight leading-tight">
                From engineers to founders
              </h2>
              <div className="space-y-4 text-gray-600 text-sm leading-relaxed">
                <p>
                  At Anjaya Systems, we help businesses turn ideas into reliable digital
                  solutions. Our focus is on building software that streamlines operations,
                  improves productivity, and supports business growth.
                </p>

                <p>
                  We work closely with our clients to understand their challenges,
                  requirements, and goals before designing solutions that fit their
                  unique needs.
                </p>

                <p>
                  From custom software and web applications to SaaS platforms and business
                  automation systems, we are committed to delivering practical solutions
                  that provide long-term value.
                </p>
              </div>
            </motion.div>

            {/* Visual */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative"
            >
              <div className="bg-white rounded-xl border border-gray-200 shadow-lg p-8">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center p-5 bg-gray-50 rounded-lg border border-gray-100">
                    <p className="text-4xl font-bold text-primary-600 tracking-tight">3+</p>
                    <p className="text-sm text-gray-500 mt-1">Years Experience</p>
                  </div>
                  <div className="text-center p-5 bg-gray-50 rounded-lg border border-gray-100">
                    <p className="text-4xl font-bold text-primary-600 tracking-tight">100%</p>
                    <p className="text-sm text-gray-500 mt-1">Project Completion</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Founders Section */}

      {/* 
      
      */}

      


{/* Mission & Vision */}
<section className="py-24 bg-white relative overflow-hidden">
  <div className="absolute inset-0 bg-grid-pattern opacity-25" />
  <div className="absolute top-[50%] right-[-10%] w-[400px] h-[400px] bg-gradient-to-l from-violet-50/25 via-transparent to-transparent rounded-full blur-3xl" />

  <div className="container-custom relative z-10">
    <div className="grid md:grid-cols-2 gap-6">

      {/* Mission */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <div className="bg-white rounded-xl border border-gray-200/80 p-7 h-full transition-all duration-200 hover:shadow-[0_4px_16px_-4px_rgba(0,0,0,0.08)] hover:border-gray-300/80">
          <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center mb-5">
            <Target className="w-5 h-5 text-gray-600" />
          </div>

          <h3 className="text-xl font-semibold text-gray-900 mb-3 tracking-tight">
            Our Mission
          </h3>

          <p className="text-sm text-gray-600 leading-relaxed">
            To help businesses build reliable software solutions that improve
            efficiency, simplify operations, and support sustainable growth.
            We focus on delivering practical technology that creates real
            business value.
          </p>
        </div>
      </motion.div>

      {/* Vision */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.05 }}
      >
        <div className="bg-white rounded-xl border border-gray-200/80 p-7 h-full transition-all duration-200 hover:shadow-[0_4px_16px_-4px_rgba(0,0,0,0.08)] hover:border-gray-300/80">
          <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center mb-5">
            <Eye className="w-5 h-5 text-gray-600" />
          </div>

          <h3 className="text-xl font-semibold text-gray-900 mb-3 tracking-tight">
            Our Vision
          </h3>

          <p className="text-sm text-gray-600 leading-relaxed">
            To become a trusted software development partner for businesses
            looking to build modern digital solutions and transform their
            operations through technology.
          </p>
        </div>
      </motion.div>

    </div>
  </div>
</section>


      {/* Values Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-section-subtle" />
        <div className="absolute inset-0 bg-diagonal-lines opacity-30" />
        <div className="absolute top-[20%] left-[-5%] w-[300px] h-[300px] bg-gradient-to-br from-primary-100/20 via-transparent to-transparent rounded-full blur-3xl" />
        
        <div className="container-custom relative z-10">
          <SectionHeading
            badge="Values"
            title="What we stand for"
            subtitle="The principles that guide everything we do"
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {companyValues.map((value, index) => {
              const IconComponent = iconMap[value.icon];
              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                >
                  <div className="bg-white rounded-xl border border-gray-200/80 p-6 h-full transition-all duration-200 hover:shadow-[0_4px_16px_-4px_rgba(0,0,0,0.08)] hover:border-gray-300/80">
                    <div className="w-9 h-9 rounded-lg bg-gray-100 flex items-center justify-center mb-4">
                      <IconComponent className="w-4.5 h-4.5 text-gray-600" />
                    </div>
                    <h3 className="text-base font-semibold text-gray-900 mb-2">
                      {value.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Technologies Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-dot-pattern opacity-20" />
        <div className="absolute bottom-[-20%] right-[20%] w-[350px] h-[350px] bg-gradient-to-tl from-gray-100/50 via-transparent to-transparent rounded-full blur-3xl" />
        
        <div className="container-custom relative z-10">
          <SectionHeading
            badge="Tech Stack"
            title="Technologies we use"
            subtitle="Modern, reliable, and battle-tested technologies"
          />

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-wrap justify-center gap-2.5"
          >
            {technologies.map((tech, index) => (
              <motion.span
                key={tech.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.03 }}
                className="px-3.5 py-2 rounded-lg bg-gray-50 border border-gray-200/80 text-gray-700 font-medium hover:bg-gray-100 hover:border-gray-300/80 transition-all cursor-default text-sm"
              >
                {tech.name}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Timeline Section - Commented out for now
      <section className="py-20 bg-gray-50">
        <div className="container-custom">
          <SectionHeading
            badge="Our Journey"
            title="The Anjaya Systems Story"
            subtitle="Key milestones in our growth"
          />

          <div className="max-w-3xl mx-auto">
            {companyTimeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative pl-8 pb-8 border-l-2 border-gray-200 last:pb-0"
              >
                <div className="absolute left-0 top-0 -translate-x-1/2 w-4 h-4 rounded-full bg-primary-600" />
                
                <span className="inline-block px-3 py-1 mb-2 text-sm font-medium rounded-full bg-primary-50 text-primary-700">
                  {item.year}
                </span>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      */}

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-section-dark" />
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.03]" />
        <div className="absolute top-[-20%] left-[40%] w-[500px] h-[500px] bg-gradient-to-b from-primary-900/20 via-transparent to-transparent rounded-full blur-3xl" />
        
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto text-center"
          >
            <h2 className="text-3xl md:text-[2.5rem] font-bold text-white mb-5 tracking-tight">
              Have a project in mind?
            </h2>
            <p className="text-base text-gray-400 mb-8 leading-relaxed">
              We're always open to discussing new projects. Whether you're a startup 
              or a growing business, let's talk about how we can help.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-gray-900 bg-white rounded-lg hover:bg-gray-100 transition-all duration-200"
            >
              Start a project
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
