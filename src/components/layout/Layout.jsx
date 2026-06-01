/**
 * ============================================================================
 * LAYOUT.JSX - Main Page Layout Wrapper
 * ============================================================================
 * 
 * This component wraps all pages and provides:
 * - Consistent Navbar at the top
 * - Consistent Footer at the bottom
 * - Page transition animations
 * - Overflow handling
 * 
 * STRUCTURE:
 * - Navbar (sticky/fixed at top)
 * - <Outlet /> (page content from React Router)
 * - Footer
 * 
 * ANIMATIONS:
 * - Uses Framer Motion for page transitions
 * - Pages fade in/out and slide slightly
 * - AnimatePresence handles exit animations
 * 
 * USED BY:
 * - App.jsx as the parent route element
 * - All child routes render inside <Outlet />
 * ============================================================================
 */

import { Outlet, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './Navbar';
import Footer from './Footer';

const Layout = () => {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-transparent text-gray-900 overflow-x-hidden">
      {/* Sticky navigation bar */}
      <Navbar />
      
      {/* 
        PAGE CONTENT WITH TRANSITIONS
        ------------------------------
        AnimatePresence enables exit animations.
        Key prop ensures animation runs on route change.
      */}
      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
        >
          {/* Outlet renders the current page component */}
          <Outlet />
        </motion.main>
      </AnimatePresence>
      
      {/* Site-wide footer */}
      <Footer />
    </div>
  );
};

export default Layout;
