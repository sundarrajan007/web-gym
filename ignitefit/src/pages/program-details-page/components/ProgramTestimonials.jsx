import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ProgramTestimonials = ({ testimonials }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [testimonials.length, isAutoPlaying]);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    setIsAutoPlaying(false);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setIsAutoPlaying(false);
  };

  const goToTestimonial = (index) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section className="py-16 lg:py-24 bg-surface/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="font-heading text-4xl sm:text-5xl font-bold text-text-primary mb-6">
            Success Stories
          </h2>
          <p className="text-lg text-text-secondary font-body-light max-w-3xl mx-auto">
            Hear from our members who have transformed their lives through our programs.
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          {/* Main Testimonial */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
              className="glassmorphism p-8 lg:p-12 rounded-2xl"
            >
              <div className="text-center space-y-6">
                {/* Quote Icon */}
                <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto">
                  <Icon name="Quote" size={32} className="text-primary" />
                </div>

                {/* Testimonial Text */}
                <blockquote className="text-xl lg:text-2xl text-text-primary font-body-light leading-relaxed">
                  "{currentTestimonial.content}"
                </blockquote>

                {/* Rating */}
                <div className="flex items-center justify-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Icon
                      key={i}
                      name="Star"
                      size={20}
                      className={`${
                        i < currentTestimonial.rating
                          ? 'text-warning fill-current' :'text-text-secondary'
                      }`}
                    />
                  ))}
                </div>

                {/* Member Info */}
                <div className="flex flex-col items-center justify-center">
                  <div className="text-center">
                    <h4 className="font-body-medium text-text-primary text-lg">
                      {currentTestimonial.name}
                    </h4>
                    <p className="text-text-secondary font-body-light">
                      {currentTestimonial.program} • {currentTestimonial.duration}
                    </p>
                  </div>
                </div>

                {/* Results */}
                {currentTestimonial.results && (
                  <div className="flex flex-wrap justify-center gap-4 pt-4">
                    {currentTestimonial.results.map((result, index) => (
                      <div
                        key={index}
                        className="bg-surface/50 px-4 py-2 rounded-lg text-center"
                      >
                        <div className="text-primary font-heading text-lg font-bold">
                          {result.value}
                        </div>
                        <div className="text-text-secondary text-sm font-body-light">
                          {result.label}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between mt-8">
            <Button
              variant="ghost"
              onClick={prevTestimonial}
              className="w-12 h-12 rounded-full border border-border hover:border-primary transition-smooth"
              iconName="ChevronLeft"
              size="sm"
            />

            {/* Dots Indicator */}
            <div className="flex space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-smooth ${
                    index === currentIndex
                      ? 'bg-primary' :'bg-surface hover:bg-text-secondary'
                  }`}
                />
              ))}
            </div>

            <Button
              variant="ghost"
              onClick={nextTestimonial}
              className="w-12 h-12 rounded-full border border-border hover:border-primary transition-smooth"
              iconName="ChevronRight"
              size="sm"
            />
          </div>

          {/* Auto-play Toggle */}
          <div className="text-center mt-6">
            <button
              onClick={() => setIsAutoPlaying(!isAutoPlaying)}
              className="flex items-center space-x-2 text-text-secondary hover:text-text-primary transition-smooth mx-auto"
            >
              <Icon 
                name={isAutoPlaying ? "Pause" : "Play"} 
                size={16} 
              />
              <span className="text-sm font-body-light">
                {isAutoPlaying ? 'Pause' : 'Play'} Auto-scroll
              </span>
            </button>
          </div>
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-16"
        >
          {[
            { value: '500+', label: 'Success Stories' },
            { value: '95%', label: 'Goal Achievement' },
            { value: '4.9/5', label: 'Average Rating' },
            { value: '2.5k+', label: 'Happy Members' }
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl lg:text-4xl font-heading font-bold text-primary mb-2">
                {stat.value}
              </div>
              <div className="text-text-secondary font-body-light">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ProgramTestimonials;