/**
 * ============================================================================
 * CONTACT.JSX - Contact Page with Form
 * ============================================================================
 * 
 * Contact page featuring:
 * - Contact form with validation
 * - Company contact information cards
 * - Social media links
 * - FAQ accordion section
 * 
 * FORM HANDLING:
 * - Client-side validation before submission
 * - Loading state during submission
 * - Success message after submission
 * - Currently simulates API call (replace with real backend)
 * 
 * FORM FIELDS:
 * - Name (required)
 * - Email (required, validated format)
 * - Company (optional)
 * - Project Type (required, dropdown)
 * - Message (required)
 * 
 * TO INTEGRATE REAL BACKEND:
 * Replace the setTimeout in handleSubmit with actual API call
 * Example: await fetch('/api/contact', { method: 'POST', body: JSON.stringify(formData) })
 * ============================================================================
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  MessageCircle,
  CheckCircle,
  ChevronDown,
  Loader2,
  Briefcase,
  Code2,
  Camera,
  Sparkles
} from 'lucide-react';
import { companyInfo, socialLinks, faqs } from '../data/siteData';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import TextArea from '../components/ui/TextArea';
import Select from '../components/ui/Select';
import Button from '../components/ui/Button';
import Seo from '../seo/Seo';

/**
 * SOCIAL ICON MAP
 * ---------------
 * Maps social platform names to their Lucide icon components.
 * Used for rendering social link buttons.
 */
const socialIcons = {
  Twitter: MessageCircle,
  Linkedin: Briefcase,
  Github: Code2,
  Instagram: Camera,
};

/**
 * PROJECT TYPES
 * -------------
 * Options for the project type dropdown.
 * Add new options here when offering new services.
 */
const projectTypes = [
  { value: 'custom-software', label: 'Custom Software Development' },
  { value: 'saas', label: 'SaaS Development' },
  { value: 'crm', label: 'CRM System' },
  { value: 'erp', label: 'ERP Solution' },
  { value: 'web-app', label: 'Web Application' },
  { value: 'mobile-app', label: 'Mobile App Development' },
  { value: 'ai-integration', label: 'AI Integration' },
  { value: 'api', label: 'API Development' },
  { value: 'automation', label: 'Business Automation' },
  { value: 'other', label: 'Other' },
];

/**
 * FAQItem Component
 * -----------------
 * Individual FAQ accordion item.
 * Expands/collapses to show answer when clicked.
 */
const FAQItem = ({ faq, isOpen, onClick }) => {
  return (
    <div className="border-b border-gray-200 last:border-none">
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between py-4 text-left"
      >
        <span className="text-gray-900 font-medium pr-4">{faq.question}</span>
        <ChevronDown 
          className={`w-5 h-5 text-gray-400 flex-shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} 
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <p className="pb-4 text-gray-600">{faq.answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Contact = () => {
  const emailJsServiceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const emailJsTemplateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const emailJsPublicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    projectType: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [openFAQ, setOpenFAQ] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email address';
    }
    if (!formData.projectType) newErrors.projectType = 'Please select a project type';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');

    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    if (!emailJsServiceId || !emailJsTemplateId || !emailJsPublicKey) {
      setSubmitError('Email service is not configured. Please add EmailJS environment variables.');
      return;
    }

    setIsSubmitting(true);

    try {
      const selectedProjectType = projectTypes.find((item) => item.value === formData.projectType);

      await emailjs.send(
        emailJsServiceId,
        emailJsTemplateId,
        {
          // Common EmailJS variable naming styles for maximum template compatibility
          from_name: formData.name,
          from_email: formData.email,
          company_name: formData.company || 'Not provided',
          project_type: formData.projectType,
          project_type_label: selectedProjectType?.label || formData.projectType,
          message: formData.message,
          submitted_at: new Date().toLocaleString(),
          reply_to: formData.email,
          name: formData.name,
          email: formData.email,
          company: formData.company || 'Not provided',
          projectType: formData.projectType,
        },
        {
          publicKey: emailJsPublicKey,
        }
      );

      setIsSubmitted(true);
      setFormData({
        name: '',
        email: '',
        company: '',
        projectType: '',
        message: '',
      });
    } catch (error) {
      setSubmitError('Failed to send message. Please try again in a moment.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="pt-16">
      <Seo
        title="Contact"
        description="Contact Anjaya Systems to discuss your custom software, SaaS, CRM, web app, mobile app, or automation project. Get a free consultation within 24 hours."
        pathname="/contact"
        keywords={[
          'contact software development company',
          'hire custom software developers',
          'SaaS development consultation',
          'CRM development company contact',
        ]}
      />
      {/* Hero Section */}
      <section className="py-20 relative overflow-hidden">
        {/* Premium layered background */}
        <div className="absolute inset-0 bg-mesh-gradient" />
        <div className="absolute inset-0 bg-dot-pattern opacity-25" />
        
        {/* Asymmetric organic shapes */}
        <div className="absolute top-[30%] left-[-5%] w-[350px] h-[350px] bg-gradient-to-r from-primary-100/25 via-transparent to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-[-20%] right-[10%] w-[400px] h-[400px] bg-gradient-to-tl from-violet-50/20 via-transparent to-transparent rounded-full blur-3xl" />
        
        <div className="container-custom relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-block px-3 py-1 mb-5 text-xs font-semibold uppercase tracking-wider rounded-full bg-primary-50 text-primary-600 border border-primary-100"
            >
              Contact
            </motion.span>
            
            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
              className="text-[2.5rem] sm:text-5xl font-bold text-gray-900 mb-5 tracking-tight leading-tight"
            >
              Let's start a{' '}
              <span className="text-primary-600">conversation</span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-base text-gray-600 leading-relaxed max-w-2xl mx-auto"
            >
              Have a project in mind? We'd love to hear about it. 
              Fill out the form below and we'll get back to you within 24 hours.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-white" />
        <div className="absolute inset-0 bg-diagonal-lines opacity-30" />
        <div className="absolute top-[20%] right-[-10%] w-[400px] h-[400px] bg-gradient-to-l from-gray-100/50 via-transparent to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-[10%] left-[-5%] w-[300px] h-[300px] bg-gradient-to-r from-primary-50/15 via-transparent to-transparent rounded-full blur-3xl" />
        
        <div className="container-custom relative z-10">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Contact Form */}
            <div className="lg:col-span-3">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <Card className="p-8">
                  {isSubmitted ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-12"
                    >
                      <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-emerald-50 flex items-center justify-center">
                        <CheckCircle className="w-8 h-8 text-emerald-600" />
                      </div>
                      <h3 className="text-2xl font-semibold text-gray-900 mb-3">
                        Message Sent Successfully!
                      </h3>
                      <p className="text-gray-600 mb-6">
                        Thank you for reaching out. We'll get back to you within 24 hours.
                      </p>
                      <Button onClick={() => {
                        setIsSubmitted(false);
                        setFormData({
                          name: '',
                          email: '',
                          company: '',
                          projectType: '',
                          message: '',
                        });
                      }} variant="secondary">
                        Send Another Message
                      </Button>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit}>
                      <h2 className="text-2xl font-semibold text-gray-900 mb-6">
                        Tell Us About Your Project
                      </h2>

                      {submitError && (
                        <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                          {submitError}
                        </div>
                      )}
                      
                      <div className="grid sm:grid-cols-2 gap-6 mb-6">
                        <Input
                          label="Full Name *"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="John Doe"
                          error={errors.name}
                        />
                        <Input
                          label="Email Address *"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="john@company.com"
                          error={errors.email}
                        />
                      </div>

                      <div className="grid sm:grid-cols-2 gap-6 mb-6">
                        <Input
                          label="Company Name"
                          name="company"
                          value={formData.company}
                          onChange={handleChange}
                          placeholder="Your Company"
                        />
                        <Select
                          label="Project Type *"
                          name="projectType"
                          value={formData.projectType}
                          onChange={handleChange}
                          options={projectTypes}
                          placeholder="Select project type"
                          error={errors.projectType}
                        />
                      </div>

                      <div className="mb-6">
                        <TextArea
                          label="Project Details *"
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          placeholder="Tell us about your project, goals, and timeline..."
                          rows={5}
                          error={errors.message}
                        />
                      </div>

                      <Button
                        type="submit"
                        disabled={isSubmitting}
                        loading={isSubmitting}
                        className="w-full sm:w-auto"
                        icon={!isSubmitting && <Send className="w-5 h-5" />}
                      >
                        {isSubmitting ? 'Sending...' : 'Send Message'}
                      </Button>
                    </form>
                  )}
                </Card>
              </motion.div>
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-6">
              {/* Contact Cards */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
              >
                <Card className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center flex-shrink-0">
                      <Mail className="w-5 h-5 text-primary-600" />
                    </div>
                    <div>
                      <h3 className="text-gray-900 font-semibold mb-1">Email Us</h3>
                      <a href={`mailto:${companyInfo.email}`} className="text-gray-600 hover:text-primary-600 transition-colors">
                        {companyInfo.email}
                      </a>
                    </div>
                  </div>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <Card className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center flex-shrink-0">
                      <Phone className="w-5 h-5 text-primary-600" />
                    </div>
                    <div>
                      <h3 className="text-gray-900 font-semibold mb-1">Call Us</h3>
                      <a href={`tel:${companyInfo.phone.replace(/\s/g, '')}`} className="text-gray-600 hover:text-primary-600 transition-colors">
                        {companyInfo.phone}
                      </a>
                    </div>
                  </div>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                <Card className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5 text-primary-600" />
                    </div>
                    <div>
                      <h3 className="text-gray-900 font-semibold mb-1">Location</h3>
                      <p className="text-gray-600">{companyInfo.location}</p>
                    </div>
                  </div>
                </Card>
              </motion.div>

              {/* WhatsApp CTA */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
              >
                <Card className="p-6 !bg-emerald-50 !border-emerald-100">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center flex-shrink-0">
                      <MessageCircle className="w-5 h-5 text-emerald-600" />
                    </div>
                    <div>
                      <h3 className="text-gray-900 font-semibold mb-1">Quick Chat</h3>
                      <p className="text-gray-600 text-sm mb-3">Prefer WhatsApp? Send us a message directly.</p>
                      <a
                        href={`https://wa.me/${companyInfo.phone.replace(/[^0-9]/g, '')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500 text-white text-sm font-medium hover:bg-emerald-600 transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        Chat on WhatsApp
                      </a>
                    </div>
                  </div>
                </Card>
              </motion.div>

              {/* Social Links */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
              >
                <Card className="p-6">
                  <h3 className="text-gray-900 font-semibold mb-4">Follow Us</h3>
                  <div className="flex gap-3">
                    {socialLinks.map((social) => {
                      const IconComponent = socialIcons[social.icon];
                      return (
                        <a
                          key={social.name}
                          href={social.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Visit our ${social.name} profile`}
                          className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center text-gray-500 hover:text-gray-900 hover:bg-gray-200 transition-all"
                        >
                          <IconComponent className="w-5 h-5" />
                        </a>
                      );
                    })}
                  </div>
                </Card>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="inline-block px-4 py-2 mb-4 text-sm font-medium rounded-full bg-primary-50 text-primary-700 border border-primary-100"
              >
                FAQ
              </motion.span>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
              >
                Frequently Asked Questions
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-gray-600"
              >
                Got questions? We've got answers.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <Card className="p-6 md:p-8">
                {faqs.map((faq, index) => (
                  <FAQItem
                    key={index}
                    faq={faq}
                    isOpen={openFAQ === index}
                    onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
                  />
                ))}
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-600 via-primary-700 to-purple-700" />
        <div className="absolute -top-20 -right-20 w-[400px] h-[400px] rounded-full bg-white/10 blur-[80px]" />
        <div className="absolute -bottom-20 -left-20 w-[300px] h-[300px] rounded-full bg-purple-400/20 blur-[60px]" />
        
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-6">
              <Sparkles className="w-4 h-4 text-white" />
              <span className="text-sm font-medium text-white">Ready to get started?</span>
            </div>
            
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Let's Build Something Great Together
            </h2>
            <p className="text-lg text-white/80 mb-8">
              Schedule a free consultation call to discuss your project.
              No commitment, just a friendly conversation about your goals.
            </p>
            <p className="text-white/60 text-sm">
              Response time: Within 24 hours
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
