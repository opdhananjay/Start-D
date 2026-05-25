import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Zap, 
  Mail, 
  Phone, 
  MapPin, 
  ArrowUpRight,
  MessageCircle,
  Briefcase,
  Code2,
  Camera
} from 'lucide-react';
import { companyInfo, navLinks, services, socialLinks } from '../../data/siteData';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialIcons = {
    Twitter: MessageCircle,
    Linkedin: Briefcase,
    Github: Code2,
    Instagram: Camera,
  };

  const quickLinks = navLinks;
  
  const serviceLinks = services.slice(0, 6).map(service => ({
    name: service.title,
    path: '/services'
  }));

  return (
    <footer className="bg-gray-900">
      <div className="container-custom">
        {/* Main Footer Content */}
        <div className="py-12 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
            {/* Company Info */}
            <div className="lg:col-span-1">
              <Link to="/" className="flex items-center gap-2 mb-6">
                <div className="w-9 h-9 rounded-lg bg-primary-600 flex items-center justify-center">
                  <Zap className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-white">
                  Nebula<span className="text-primary-400">Soft</span>
                </span>
              </Link>
              <p className="text-gray-400 mb-6 leading-relaxed text-sm">
                {companyInfo.description.slice(0, 150)}...
              </p>
              
              {/* Social Links */}
              <div className="flex gap-3">
                {socialLinks.map((social) => {
                  const IconComponent = socialIcons[social.icon];
                  return (
                    <motion.a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-9 h-9 rounded-lg bg-gray-800 flex items-center justify-center text-gray-400 hover:text-white hover:bg-gray-700 transition-all duration-200"
                    >
                      <IconComponent className="w-4 h-4" />
                    </motion.a>
                  );
                })}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-white font-semibold mb-5">Quick Links</h3>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.path}
                      className="group flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm"
                    >
                      <span>{link.name}</span>
                      <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h3 className="text-white font-semibold mb-5">Services</h3>
              <ul className="space-y-3">
                {serviceLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.path}
                      className="group flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm"
                    >
                      <span>{link.name}</span>
                      <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-white font-semibold mb-5">Contact Us</h3>
              <ul className="space-y-4">
                <li>
                  <a
                    href={`mailto:${companyInfo.email}`}
                    className="flex items-start gap-3 text-gray-400 hover:text-white transition-colors group text-sm"
                  >
                    <Mail className="w-4 h-4 mt-0.5 group-hover:text-primary-400 transition-colors" />
                    <span>{companyInfo.email}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${companyInfo.phone.replace(/\s/g, '')}`}
                    className="flex items-start gap-3 text-gray-400 hover:text-white transition-colors group text-sm"
                  >
                    <Phone className="w-4 h-4 mt-0.5 group-hover:text-primary-400 transition-colors" />
                    <span>{companyInfo.phone}</span>
                  </a>
                </li>
                <li>
                  <div className="flex items-start gap-3 text-gray-400 text-sm">
                    <MapPin className="w-4 h-4 mt-0.5" />
                    <span>{companyInfo.location}</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-5 border-t border-gray-800">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-xs">
              © {currentYear} {companyInfo.name}. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-xs">
              <Link to="/privacy" className="text-gray-500 hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-gray-500 hover:text-white transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
