import React from 'react';
import { motion } from 'framer-motion';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RelatedPrograms = ({ programs, currentProgramId, onViewProgram }) => {
  const relatedPrograms = programs.filter(program => program.id !== currentProgramId).slice(0, 3);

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
    <section className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="font-heading text-4xl sm:text-5xl font-bold text-text-primary mb-6">
            Explore Other Programs
          </h2>
          <p className="text-lg text-text-secondary font-body-light max-w-3xl mx-auto">
            Discover more ways to achieve your fitness goals with our comprehensive program offerings.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {relatedPrograms.map((program, index) => (
            <motion.div
              key={program.id}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="glassmorphism rounded-xl overflow-hidden hover:border-primary/30 transition-smooth group cursor-pointer"
              onClick={() => onViewProgram(program)}
            >
              {/* Program Image */}
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={program.image}
                  alt={program.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-smooth duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                
                {/* Program Badge */}
                <div className="absolute top-4 left-4">
                  <div className="flex items-center space-x-2 glassmorphism px-3 py-1 rounded-full">
                    <Icon name={program.icon} size={16} className="text-primary" />
                    <span className="text-xs font-body-medium text-text-primary">
                      {program.category}
                    </span>
                  </div>
                </div>

                {/* Difficulty Badge */}
                <div className="absolute top-4 right-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-body-medium ${
                    program.difficultyLabel === 'Beginner' ?'bg-success/20 text-success'
                      : program.difficultyLabel === 'Intermediate' ?'bg-warning/20 text-warning' :'bg-error/20 text-error'
                  }`}>
                    {program.difficultyLabel}
                  </span>
                </div>
              </div>

              {/* Program Content */}
              <div className="p-6 space-y-4">
                <div>
                  <h3 className="font-heading text-xl font-bold text-text-primary mb-2 group-hover:text-primary transition-smooth">
                    {program.name}
                  </h3>
                  <p className="text-text-secondary font-body-light text-sm line-clamp-2">
                    {program.subtitle}
                  </p>
                </div>

                {/* Program Stats */}
                <div className="flex items-center justify-between text-sm text-text-secondary">
                  <div className="flex items-center space-x-1">
                    <Icon name="Clock" size={16} />
                    <span>{program.duration}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Icon name="Users" size={16} />
                    <span>{program.stats[0]?.value || 'N/A'}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Icon name="Star" size={16} />
                    <span>{program.rating || '4.8'}</span>
                  </div>
                </div>

                {/* Program Features */}
                <div className="flex flex-wrap gap-2">
                  {program.features.slice(0, 2).map((feature, featureIndex) => (
                    <span
                      key={featureIndex}
                      className="px-2 py-1 bg-surface rounded-full text-xs text-text-secondary font-body-normal"
                    >
                      {feature.title}
                    </span>
                  ))}
                  {program.features.length > 2 && (
                    <span className="px-2 py-1 bg-surface rounded-full text-xs text-text-secondary font-body-normal">
                      +{program.features.length - 2} more
                    </span>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2 pt-2">
                  <Button
                    variant="primary"
                    onClick={(e) => {
                      e.stopPropagation();
                      onViewProgram(program);
                    }}
                    className="flex-1 glow-primary hover:glow-primary-strong transition-smooth hover:scale-105"
                    iconName="Eye"
                    iconPosition="left"
                    size="sm"
                  >
                    View Details
                  </Button>
                  <Button
                    variant="ghost"
                    onClick={(e) => {
                      e.stopPropagation();
                      // Handle quick book
                    }}
                    className="border border-border hover:border-primary transition-smooth"
                    iconName="Calendar"
                    size="sm"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View All Programs CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-center mt-12"
        >
          <Button
            variant="ghost"
            onClick={() => window.location.href = '/home-landing-page#programs'}
            className="border border-border hover:border-primary transition-smooth"
            iconName="ArrowRight"
            iconPosition="right"
            size="lg"
          >
            View All Programs
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default RelatedPrograms;