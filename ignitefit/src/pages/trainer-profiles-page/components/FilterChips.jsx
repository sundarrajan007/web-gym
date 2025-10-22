import React from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';

const FilterChips = ({ filters, activeFilters, onFilterChange, onClearAll }) => {
  const handleFilterToggle = (filter) => {
    const newFilters = activeFilters.includes(filter)
      ? activeFilters.filter(f => f !== filter)
      : [...activeFilters, filter];
    onFilterChange(newFilters);
  };

  return (
    <div className="mb-8">
      <div className="flex flex-wrap items-center gap-3">
        <span className="text-text-secondary font-body-medium text-sm">
          Filter by specialization:
        </span>
        
        {filters.map((filter, index) => (
          <motion.button
            key={filter}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1, duration: 0.3 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleFilterToggle(filter)}
            className={`px-4 py-2 rounded-full text-sm font-body-medium transition-all duration-300 ${
              activeFilters.includes(filter)
                ? 'bg-primary text-primary-foreground shadow-glow border border-primary'
                : 'bg-surface text-text-secondary hover:text-primary border border-border hover:border-primary'
            }`}
          >
            {filter}
          </motion.button>
        ))}

        {activeFilters.length > 0 && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onClearAll}
            className="flex items-center space-x-1 px-3 py-2 rounded-full text-sm font-body-medium text-error hover:bg-error/10 border border-error/20 hover:border-error transition-all duration-300"
          >
            <Icon name="X" size={14} />
            <span>Clear All</span>
          </motion.button>
        )}
      </div>

      {activeFilters.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-3 text-text-secondary text-sm"
        >
          Showing trainers specialized in: {activeFilters.join(', ')}
        </motion.div>
      )}
    </div>
  );
};

export default FilterChips;