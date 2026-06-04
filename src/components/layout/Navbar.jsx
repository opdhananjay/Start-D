/**
 * ============================================================================
 * NAVBAR.JSX - Site Navigation Component
 * ============================================================================
 * 
 * Responsive navigation bar with:
 * - Logo linking to homepage
 * - Desktop navigation links
 * - Mobile hamburger menu
 * - Scroll-based styling (becomes solid on scroll)
 * - Active page highlighting
 * 
 * BEHAVIOR:
 * - Transparent at top of page
 * - Gains white background + shadow on scroll
 * - Mobile menu slides down when hamburger clicked
 * - Mobile menu auto-closes on navigation
 * 
 * DATA SOURCE:
 * - Navigation links come from /data/siteData.js
 * 
 * STYLING:
 * - Uses Tailwind CSS for responsive design
 * - Framer Motion for animations
 * - Breakpoint: lg (1024px) for mobile/desktop switch
 * ============================================================================
 */

import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { navLinks } from '../../data/siteData';

const Navbar = () => {
  // Track scroll position to change navbar style
  const [isScrolled, setIsScrolled] = useState(false);
  // Mobile menu open/close state
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  // Current route for active link highlighting
  const location = useLocation();

  /**
   * SCROLL LISTENER
   * ---------------
   * Updates isScrolled state when user scrolls past 50px.
   * Used to switch navbar from transparent to solid background.
   */
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  /* Close mobile menu when navigating to new page */
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  /* Prevent body scroll when mobile menu is open */
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      {/* ==================== MAIN NAVIGATION BAR ==================== */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
        aria-label="Primary"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-[0_1px_3px_rgba(0,0,0,0.05)] py-3'
            : 'bg-transparent py-4'
        }`}
      >
        <div className="container-custom">
          <div className="flex items-center justify-between">
            
            {/* LOGO - Links to homepage */}
            <Link to="/" aria-label="Anjaya Systems homepage" className="flex items-center gap-2.5 group hover:opacity-80 transition-opacity">
              <span className="text-lg font-semibold text-gray-900 tracking-tight">
                Anjaya<span className="text-primary-600">Systems</span>
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  aria-current={location.pathname === link.path ? 'page' : undefined}
                  className={`relative px-3.5 py-2 text-[13px] font-medium transition-colors duration-200 rounded-lg ${
                    location.pathname === link.path
                      ? 'text-primary-600 bg-primary-50/60'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* CTA Button */}
            <div className="hidden lg:block">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-4 py-2 text-[13px] font-semibold text-white bg-primary-600 rounded-lg hover:bg-primary-700 transition-all duration-200 shadow-sm hover:shadow-md"
              >
                Get Started
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 -mr-2 text-gray-500 hover:text-gray-700 transition-colors rounded-lg hover:bg-gray-100"
              aria-label="Toggle menu"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-primary-nav"
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 lg:hidden pt-16 bg-white"
            id="mobile-primary-nav"
          >
            <div className="container-custom py-6">
              <div className="flex flex-col gap-1">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Link
                      to={link.path}
                      aria-current={location.pathname === link.path ? 'page' : undefined}
                      className={`block py-3 px-3 text-base font-medium transition-colors rounded-lg ${
                        location.pathname === link.path
                          ? 'text-primary-600 bg-primary-50'
                          : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
                      }`}
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                ))}
                
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: navLinks.length * 0.05 }}
                  className="pt-4 px-3"
                >
                  <Link
                    to="/contact"
                    className="flex items-center justify-center w-full px-5 py-3 text-sm font-semibold text-white bg-primary-600 rounded-lg hover:bg-primary-700 transition-all"
                  >
                    Get Started
                  </Link>
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
