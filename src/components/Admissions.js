import React from 'react';
import { motion } from 'framer-motion';

const Admissions = () => {
  return (
    <section id="admissions" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.h2 
          className="text-3xl md:text-4xl font-aeion text-center mb-12 text-gray-800"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Admissions
        </motion.h2>
        
        <div className="max-w-4xl mx-auto">
          <motion.div 
            className="bg-white rounded-xl shadow-md p-6 mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h3 className="text-2xl font-aeion text-blue-800 mb-4">Admission Process</h3>
            <p className="text-gray-700 mb-6">
              Our admission process is designed to identify talented students who demonstrate 
              academic excellence, leadership potential, and a passion for innovation.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="text-center p-4 bg-blue-100 rounded-lg">
                <div className="text-2xl font-bold text-blue-800 mb-2">1</div>
                <div className="font-semibold">Application</div>
                <div className="text-sm text-gray-600">Submit online form</div>
              </div>
              <div className="text-center p-4 bg-blue-100 rounded-lg">
                <div className="text-2xl font-bold text-blue-800 mb-2">2</div>
                <div className="font-semibold">Entrance Test</div>
                <div className="text-sm text-gray-600">Institute examination</div>
              </div>
              <div className="text-center p-4 bg-blue-100 rounded-lg">
                <div className="text-2xl font-bold text-blue-800 mb-2">3</div>
                <div className="font-semibold">Interview</div>
                <div className="text-sm text-gray-600">Personal assessment</div>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            className="bg-white rounded-xl shadow-md p-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="text-2xl font-aeion text-blue-800 mb-4">Important Dates</h3>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center p-4 border-b border-gray-200">
                <div className="font-semibold">Application Deadline</div>
                <div className="text-blue-800 font-aeion">May 31, 2023</div>
              </div>
              <div className="flex justify-between items-center p-4 border-b border-gray-200">
                <div className="font-semibold">Entrance Test</div>
                <div className="text-blue-800 font-aeion">June 15, 2023</div>
              </div>
              <div className="flex justify-between items-center p-4 border-b border-gray-200">
                <div className="font-semibold">Interview Dates</div>
                <div className="text-blue-800 font-aeion">June 20-25, 2023</div>
              </div>
              <div className="flex justify-between items-center p-4">
                <div className="font-semibold">Session Begins</div>
                <div className="text-blue-800 font-aeion">August 1, 2023</div>
              </div>
            </div>
            
            <button className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors">
              Apply Now
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Admissions;