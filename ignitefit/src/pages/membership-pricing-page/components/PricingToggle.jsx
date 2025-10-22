import React from 'react';
import { motion } from 'framer-motion';

const PricingToggle = ({ isAnnual, onToggle }) => {
  return (
    <div className="flex items-center justify-center mb-12">
      <div className="glassmorphism rounded-full p-1 flex items-center space-x-1">
        <button
          onClick={() => onToggle(false)}
          className={`px-6 py-3 rounded-full text-sm font-body-medium transition-all duration-300 relative ${
            !isAnnual 
              ? 'text-white' :'text-text-secondary hover:text-text-primary'
          }`}
        >
          {!isAnnual && (
            <motion.div
              layoutId="pricing-toggle"
              className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-full"
              transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
            />
          )}
          <span className="relative z-10">Monthly</span>
        </button>
        
        <button
          onClick={() => onToggle(true)}
          className={`px-6 py-3 rounded-full text-sm font-body-medium transition-all duration-300 relative ${
            isAnnual 
              ? 'text-white' :'text-text-secondary hover:text-text-primary'
          }`}
        >
          {isAnnual && (
            <motion.div
              layoutId="pricing-toggle"
              className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-full"
              transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
            />
          )}
          <span className="relative z-10 flex items-center">
            Annual
            <span className="ml-2 text-xs bg-accent text-gray-900 px-2 py-1 rounded-full">
              Save 20%
            </span>
          </span>
        </button>
      </div>
    </div>
  );
};

export default PricingToggle;