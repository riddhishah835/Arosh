import React from 'react';
import { motion } from 'framer-motion';

const PageWrapper = ({ children }) => {
  return (
    <motion.div 
      className="p-8 flex-1 overflow-y-auto bg-gray-50/30"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3 }}
    >
      <div className="max-w-7xl mx-auto h-full">
        {children}
      </div>
    </motion.div>
  );
};

export default PageWrapper;
