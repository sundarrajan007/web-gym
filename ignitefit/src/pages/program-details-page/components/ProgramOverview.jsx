import React from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';

const ProgramOverview = ({ program }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6 }
    }
  };

  return (
    <section id="program-details" className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center"
        >
          {/* Content */}
          <motion.div variants={itemVariants} className="space-y-8">
            <div>
              <h2 className="font-heading text-4xl sm:text-5xl font-bold text-text-primary mb-6">
                Program Overview
              </h2>
              <p className="text-lg text-text-secondary font-body-light leading-relaxed">
                {program.description}
              </p>
            </div>

            {/* Benefits */}
            <div className="space-y-4">
              <h3 className="font-heading text-2xl font-bold text-text-primary">
                Key Benefits
              </h3>
              <div className="grid gap-3">
                {program.benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    className="flex items-center space-x-3"
                  >
                    <div className="w-6 h-6 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0">
                      <Icon name="Check" size={14} className="text-primary" />
                    </div>
                    <span className="text-text-primary font-body-normal">
                      {benefit}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Program Details */}
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="glassmorphism p-6 rounded-xl">
                <div className="flex items-center space-x-3 mb-4">
                  <Icon name="Clock" size={24} className="text-primary" />
                  <h4 className="font-heading text-lg font-bold text-text-primary">
                    Duration
                  </h4>
                </div>
                <p className="text-text-secondary font-body-normal">
                  {program.duration}
                </p>
              </div>

              <div className="glassmorphism p-6 rounded-xl">
                <div className="flex items-center space-x-3 mb-4">
                  <Icon name="TrendingUp" size={24} className="text-primary" />
                  <h4 className="font-heading text-lg font-bold text-text-primary">
                    Difficulty
                  </h4>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="flex space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <div
                        key={i}
                        className={`w-3 h-3 rounded-full ${
                          i < program.difficulty
                            ? 'bg-primary' :'bg-surface'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-text-secondary font-body-normal">
                    {program.difficultyLabel}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Features Grid */}
          <motion.div variants={itemVariants} className="space-y-6">
            <h3 className="font-heading text-2xl font-bold text-text-primary">
              What's Included
            </h3>
            <div className="grid gap-4">
              {program.features.map((feature, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ scale: 1.02 }}
                  className="glassmorphism p-6 rounded-xl hover:border-primary/30 transition-smooth cursor-pointer group"
                >
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-primary/30 transition-smooth">
                      <Icon name={feature.icon} size={24} className="text-primary" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-body-medium text-text-primary mb-2">
                        {feature.title}
                      </h4>
                      <p className="text-text-secondary font-body-light text-sm">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProgramOverview;