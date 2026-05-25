import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const CTA = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Premium dark gradient */}
      <div className="absolute inset-0 bg-section-dark" />
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.03]" />
      
      {/* Subtle gradient accents */}
      <div className="absolute top-0 left-[30%] w-[600px] h-[600px] bg-gradient-to-b from-primary-900/15 via-transparent to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-[-20%] right-[10%] w-[400px] h-[400px] bg-gradient-to-t from-violet-900/10 via-transparent to-transparent rounded-full blur-3xl" />

      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mx-auto text-center"
        >
          {/* Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="text-3xl sm:text-[2.5rem] font-bold text-white mb-5 tracking-tight leading-tight"
          >
            Ready to build something?
          </motion.h2>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="text-base text-gray-400 mb-8 leading-relaxed"
          >
            Whether you need a custom app, SaaS platform, or business automation — 
            let's talk about your project. No pressure, just a conversation.
          </motion.p>

          {/* Button */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.15 }}
          >
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-gray-900 bg-white rounded-lg hover:bg-gray-100 transition-all duration-200"
            >
              Get free consultation
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          {/* Trust Badge */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="mt-6 text-gray-500 text-xs"
          >
            No commitment required • Free 30-minute consultation
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
