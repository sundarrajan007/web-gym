import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';

const SearchBar = ({ onSearch, placeholder = "Search trainers by name or specialization..." }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    onSearch(value);
  };

  const handleClear = () => {
    setSearchTerm('');
    onSearch('');
  };

  return (
    <div className="mb-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className={`relative transition-all duration-300 ${
          isFocused ? 'transform scale-105' : ''
        }`}
      >
        <div className={`relative glassmorphism rounded-xl border transition-all duration-300 ${
          isFocused ? 'border-primary shadow-glow' : 'border-border'
        }`}>
          {/* Search Icon */}
          <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
            <Icon 
              name="Search" 
              size={20} 
              className={`transition-colors duration-300 ${
                isFocused ? 'text-primary' : 'text-text-secondary'
              }`}
            />
          </div>

          {/* Search Input */}
          <Input
            type="search"
            value={searchTerm}
            onChange={handleSearchChange}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={placeholder}
            className="w-full pl-12 pr-12 py-4 bg-transparent border-none text-text-primary placeholder-text-secondary focus:outline-none"
          />

          {/* Clear Button */}
          {searchTerm && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleClear}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 p-1 rounded-full hover:bg-surface transition-all duration-200"
            >
              <Icon 
                name="X" 
                size={16} 
                className="text-text-secondary hover:text-primary transition-colors duration-200"
              />
            </motion.button>
          )}
        </div>

        {/* Search Suggestions */}
        {isFocused && searchTerm.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full left-0 right-0 mt-2 glassmorphism rounded-xl border border-border shadow-glow-strong z-10"
          >
            <div className="p-4">
              <p className="text-text-secondary text-sm mb-2">
                Quick suggestions:
              </p>
              <div className="flex flex-wrap gap-2">
                {['Personal Training', 'Yoga', 'HIIT', 'Strength Training'].map((suggestion) => (
                  <button
                    key={suggestion}
                    onClick={() => {
                      setSearchTerm(suggestion);
                      onSearch(suggestion);
                    }}
                    className="px-3 py-1 bg-surface text-text-secondary hover:text-primary text-sm rounded-full border border-border hover:border-primary transition-all duration-200"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default SearchBar;