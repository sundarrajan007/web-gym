import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const TestimonialsSection = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, threshold: 0.1 });

  const testimonials = [
    {
      id: 1,
      name: "Jessica Martinez",
      role: "Marketing Manager",
      rating: 5,
      testimonial: `IgniteFit has completely transformed my approach to fitness. The trainers are incredibly knowledgeable and supportive, and the facilities are top-notch. I've achieved results I never thought possible!`,
      achievement: "Lost 25 lbs in 4 months",
      program: "Premium Membership"
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "Software Engineer",
      rating: 5,
      testimonial: `As someone who works long hours, I needed a gym that could accommodate my schedule. IgniteFit's 24/7 access and flexible training options have been a game-changer for maintaining my fitness routine.`,
      achievement: "Gained 15 lbs muscle mass",
      program: "Elite Membership"
    },
    {
      id: 3,
      name: "Sarah Williams",
      role: "Teacher",
      rating: 5,
      testimonial: `The yoga and flexibility programs at IgniteFit have helped me manage stress and improve my overall well-being. Emily's classes are absolutely amazing, and the community here is so welcoming.`,
      achievement: "Improved flexibility by 40%",
      program: "Premium Membership"
    },
    {
      id: 4,
      name: "David Rodriguez",
      role: "Business Owner",
      rating: 5,
      testimonial: `I've been to many gyms, but IgniteFit stands out for its personalized approach. The trainers really understand my goals and have created a program that fits perfectly with my busy lifestyle.`,
      achievement: "Completed first marathon",
      program: "Elite Membership"
    },
    {
      id: 5,
      name: "Amanda Thompson",
      role: "Nurse",
      rating: 5,
      testimonial: `Working in healthcare, I understand the importance of staying fit. IgniteFit provides the perfect environment with professional equipment and expert guidance. It's my sanctuary after long shifts.`,
      achievement: "Reduced stress levels significantly",
      program: "Premium Membership"
    }
  ];

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, testimonials.length]);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    setIsAutoPlaying(false);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setIsAutoPlaying(false);
  };

  const goToTestimonial = (index) => {
    setCurrentTestimonial(index);
    setIsAutoPlaying(false);
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Icon
        key={index}
        name="Star"
        size={20}
        className={`${
          index < rating ? 'text-accent fill-current' : 'text-gray-600'
        } transition-colors duration-300`}
      />
    ));
  };

  return (
    <section ref={sectionRef} className="py-20 lg:py-32 bg-gradient-to-b from-gray-900/50 to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-text-primary mb-6">
            SUCCESS
            <span className="block text-transparent bg-gradient-to-r from-primary to-accent bg-clip-text">
              STORIES
            </span>
          </h2>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto font-body-light leading-relaxed">
            Hear from our amazing members who have transformed their lives through fitness at IgniteFit.
          </p>
        </motion.div>

        {/* Testimonial Carousel */}
        <div className="relative max-w-5xl mx-auto">
          {/* Main Testimonial Card */}
          <div className="relative overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTestimonial}
                initial={{ opacity: 0, x: 100, rotateY: 15 }}
                animate={{ opacity: 1, x: 0, rotateY: 0 }}
                exit={{ opacity: 0, x: -100, rotateY: -15 }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
                className="glassmorphism rounded-2xl p-8 lg:p-12 glow-primary"
              >
                <div className="space-y-6">
                  {/* Testimonial Content */}
                    {/* Quote */}
                    <div className="relative">
                      <Icon 
                        name="Quote" 
                        size={48} 
                        className="text-primary/30 absolute -top-4 -left-2" 
                      />
                      <blockquote className="text-lg lg:text-xl text-text-primary font-body-light leading-relaxed pl-8">
                        "{testimonials[currentTestimonial].testimonial}"
                      </blockquote>
                    </div>

                    {/* Rating */}
                    <div className="flex items-center space-x-2">
                      <div className="flex space-x-1">
                        {renderStars(testimonials[currentTestimonial].rating)}
                      </div>
                      <span className="text-text-secondary font-body-medium">
                        {testimonials[currentTestimonial].rating}.0
                      </span>
                    </div>

                    {/* Achievement Badge */}
                    <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-primary/20 to-accent/20 border border-primary/30 rounded-full px-4 py-2">
                      <Icon name="Trophy" size={16} className="text-accent" />
                      <span className="text-primary font-body-semibold text-sm">
                        {testimonials[currentTestimonial].achievement}
                      </span>
                    </div>

                    {/* Member Info */}
                    <div className="space-y-2">
                      <h4 className="font-heading text-2xl font-bold text-text-primary">
                        {testimonials[currentTestimonial].name}
                      </h4>
                      <p className="text-text-secondary font-body-medium">
                        {testimonials[currentTestimonial].role}
                      </p>
                      <p className="text-primary font-body-semibold text-sm">
                        {testimonials[currentTestimonial].program}
                      </p>
                    </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between mt-8">
            {/* Previous Button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={prevTestimonial}
              className="w-12 h-12 bg-surface border border-primary/30 rounded-full flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all duration-300 hover:glow-primary"
            >
              <Icon name="ChevronLeft" size={24} />
            </motion.button>

            {/* Dots Indicator */}
            <div className="flex space-x-3">
              {testimonials.map((_, index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.8 }}
                  onClick={() => goToTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentTestimonial
                      ? 'bg-primary shadow-glow'
                      : 'bg-gray-600 hover:bg-primary/50'
                  }`}
                />
              ))}
            </div>

            {/* Next Button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={nextTestimonial}
              className="w-12 h-12 bg-surface border border-primary/30 rounded-full flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all duration-300 hover:glow-primary"
            >
              <Icon name="ChevronRight" size={24} />
            </motion.button>
          </div>

          {/* Auto-play Toggle */}
          <div className="text-center mt-6">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsAutoPlaying(!isAutoPlaying)}
              className="inline-flex items-center space-x-2 text-text-secondary hover:text-primary transition-colors duration-300"
            >
              <Icon 
                name={isAutoPlaying ? "Pause" : "Play"} 
                size={16} 
              />
              <span className="font-body-medium text-sm">
                {isAutoPlaying ? "Pause" : "Play"} Auto-scroll
              </span>
            </motion.button>
          </div>
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 1, ease: "easeOut" }}
          className="text-center mt-16"
        >
          <p className="text-text-secondary font-body-light mb-6">
            Ready to write your own success story?
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.location.href = '/membership-pricing-page'}
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-primary to-accent text-white px-8 py-4 rounded-full font-body-semibold glow-primary hover:glow-primary-strong transition-all duration-300"
          >
            <span>Start Your Journey</span>
            <Icon name="ArrowRight" size={20} />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;