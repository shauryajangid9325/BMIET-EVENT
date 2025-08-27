import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Contact from './Contact'; // Import Contact component

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false); // Modal state

  const menuItems = [
    'Home', 'About', 'Admissions', 
    'Departments', 'Facilities', 'Placements', 
    'Extra-Curricular'
  ];

  // Create a mapping between menu text and section IDs
  const sectionIds = {
    'Home': 'home',
    'About': 'about',
    'Admissions': 'admissions',
    'Departments': 'departments',
    'Facilities': 'facilities',
    'Placements': 'placements',
    'Extra-Curricular': 'extracurricular'
  };

  // Function to handle smooth scrolling
  const handleScrollToSection = (id, event) => {
    event.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false); // Close mobile menu
  };

  return (
    <>
      <nav className="sticky top-0 z-40 bg-white shadow-md">
        <div className="container mx-auto px-4 py-3">
          <div className="flex justify-between items-center">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="text-2xl font-bold font-serif text-blue-800"
            >
              B.M.I.E.T.
            </motion.div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-6">
              {menuItems.map((item, index) => (
                <motion.a
                  key={item}
                  href={`#${sectionIds[item]}`}
                  onClick={(e) => handleScrollToSection(sectionIds[item], e)}
                  className="text-gray-700 hover:text-blue-600 transition-colors cursor-pointer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  {item}
                </motion.a>
              ))}
              
              {/* Contact Button (Desktop) */}
              <motion.button
                onClick={() => setIsContactOpen(true)}
                className="text-gray-700 hover:text-blue-600 transition-colors cursor-pointer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Contact
              </motion.button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden focus:outline-none"
              onClick={() => setIsOpen(!isOpen)}
            >
              <div className="w-6 h-0.5 bg-gray-700 mb-1.5"></div>
              <div className="w-6 h-0.5 bg-gray-700 mb-1.5"></div>
              <div className="w-6 h-0.5 bg-gray-700"></div>
            </button>
          </div>

          {/* Mobile Menu */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="md:hidden mt-4"
              >
                <div className="flex flex-col space-y-3 py-4">
                  {menuItems.map((item) => (
                    <a
                      key={item}
                      href={`#${sectionIds[item]}`}
                      onClick={(e) => handleScrollToSection(sectionIds[item], e)}
                      className="text-gray-700 hover:text-blue-600 transition-colors py-2 cursor-pointer"
                    >
                      {item}
                    </a>
                  ))}
                  
                  {/* Contact Button (Mobile) */}
                  <button
                    onClick={() => {
                      setIsContactOpen(true);
                      setIsOpen(false);
                    }}
                    className="text-gray-700 hover:text-blue-600 transition-colors py-2 text-left cursor-pointer"
                  >
                    Contact
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </nav>

      {/* Contact Modal */}
      <Contact isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </>
  );
};

export default Navbar;