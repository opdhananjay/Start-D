/**
 * ============================================================================
 * APP.JSX - Main Application Entry Point
 * ============================================================================
 * 
 * This is the root component of the Anjaya Systems website.
 * It sets up:
 * - React Router for client-side navigation
 * - Layout wrapper that includes Navbar and Footer
 * - All page routes (Home, About, Services, Contact)
 * 
 * Architecture:
 * - Uses nested routes with Layout as parent
 * - Layout contains Navbar + Outlet (page content) + Footer
 * - ScrollToTop ensures page scrolls to top on navigation
 * 
 * To add a new page:
 * 1. Create the page component in /pages
 * 2. Export it from /pages/index.js
 * 3. Add a new <Route> below
 * ============================================================================
 */

import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Layout } from './components/layout';
import { Home, About, Services, /* Portfolio, */ Contact } from './pages';

/**
 * ScrollToTop Component
 * ---------------------
 * Ensures the page scrolls to the top whenever the route changes.
 * This improves UX by not leaving users mid-page after navigation.
 */
const ScrollToTop = () => {
  const { pathname } = useLocation();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  
  return null;
};

/**
 * Main App Component
 * ------------------
 * Sets up the router and defines all application routes.
 * The Layout component wraps all pages with Navbar and Footer.
 */
function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        {/* Layout wraps all pages - provides Navbar + Footer */}
        <Route path="/" element={<Layout />}>
          {/* index = default route for "/" */}
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="services" element={<Services />} />
          {/* Portfolio page - uncomment when ready */}
          {/* <Route path="portfolio" element={<Portfolio />} /> */}
          <Route path="contact" element={<Contact />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
