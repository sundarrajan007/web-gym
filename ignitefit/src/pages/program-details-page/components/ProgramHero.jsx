import React from 'react';
import { motion } from 'framer-motion';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ProgramHero = ({ program, onBookClass }) => {
  return (
    <motion.section 
      className="relative min-h-[60vh] flex items-center justify-center overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={program.heroImage}
          alt={`${program.name} program background`}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/70 to-background/90" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-6"
        >
          {/* Program Badge */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="inline-flex items-center space-x-2 glassmorphism px-4 py-2 rounded-full"
          >
            <Icon name={program.icon} size={20} className="text-primary" />
            <span className="text-sm font-body-medium text-text-primary">
              {program.category}
            </span>
          </motion.div>

          {/* Program Title */}
          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="font-heading text-5xl sm:text-6xl lg:text-7xl font-bold text-text-primary tracking-wider"
          >
            {program.name}
          </motion.h1>

          {/* Program Subtitle */}
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="text-xl sm:text-2xl text-text-secondary max-w-3xl mx-auto font-body-light"
          >
            {program.subtitle}
          </motion.p>

          {/* Stats */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.0 }}
            className="flex flex-wrap justify-center gap-6 sm:gap-8 mt-8"
          >
            {program.stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-2xl sm:text-3xl font-heading font-bold text-primary">
                  {stat.value}
                </div>
                <div className="text-sm text-text-secondary font-body-normal">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mt-8"
          >
            <Button
              variant="primary"
              onClick={onBookClass}
              className="glow-primary hover:glow-primary-strong transition-smooth hover:scale-105"
              iconName="Calendar"
              iconPosition="left"
              size="lg"
            >
              Book a Class
            </Button>
            <Button
              variant="ghost"
              onClick={() => document.getElementById('program-details').scrollIntoView({ behavior: 'smooth' })}
              className="border border-border hover:border-primary transition-smooth"
              iconName="ChevronDown"
              iconPosition="right"
              size="lg"
            >
              Learn More
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default ProgramHero;