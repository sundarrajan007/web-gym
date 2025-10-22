import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const TestimonialCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Premium Member",
      rating: 5,
      text: `IgniteFit has completely transformed my fitness journey! The trainers are incredibly knowledgeable and supportive.\nThe facilities are top-notch and always clean. I've never felt more motivated to reach my goals.`,
      memberSince: "2 years"
    },
    {
      id: 2,
      name: "Mike Chen",
      role: "Elite Member",
      rating: 5,
      text: `The personal training sessions are worth every penny. My trainer helped me lose 30 pounds and gain confidence.\nThe nutrition guidance was a game-changer. Highly recommend the Elite membership!`,
      memberSince: "1.5 years"
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      role: "Basic Member",
      rating: 5,
      text: `Even with the Basic membership, I get amazing value. The group classes are fantastic and the community is so welcoming.\nI love the 24/7 access - perfect for my busy schedule as a working mom.`,
      memberSince: "8 months"
    },
    {
      id: 4,
      name: "David Thompson",
      role: "Premium Member",
      rating: 5,
      text: `The equipment is always in perfect condition and there's never a wait. The staff goes above and beyond to help.\nI've tried other gyms, but IgniteFit is in a league of its own. Best investment I've made!`,
      memberSince: "3 years"
    }
  ];

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, testimonials.length]);

  const goToSlide = (index) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  return (
    <section className="py-16 lg:py-24 bg-surface/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-heading text-3xl lg:text-4xl font-bold text-text-primary mb-4">
            What Our Members Say
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Real stories from real members who've transformed their lives at IgniteFit.
          </p>
        </motion.div>

        <div className="relative">
          {/* Main Testimonial */}
          <div className="relative h-96 lg:h-80 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0"
              >
                <div className="glassmorphism rounded-2xl p-8 lg:p-12 h-full flex flex-col items-center space-y-6">
                  {/* Content */}
                  <div className="flex-1 text-center">
                    {/* Rating */}
                    <div className="flex justify-center mb-4">
                      {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                        <Icon
                          key={i}
                          name="Star"
                          size={20}
                          className="text-accent fill-current"
                        />
                      ))}
                    </div>

                    {/* Testimonial Text */}
                    <blockquote className="text-text-primary text-lg lg:text-xl leading-relaxed mb-6 whitespace-pre-line">
                      "{testimonials[currentIndex].text}"
                    </blockquote>

                    {/* Author Info */}
                    <div className="flex flex-col items-center">
                      <div>
                        <h4 className="font-body-medium text-text-primary text-lg">
                          {testimonials[currentIndex].name}
                        </h4>
                        <p className="text-primary text-sm">
                          {testimonials[currentIndex].role}
                        </p>
                      </div>
                      <div className="mt-2 text-text-secondary text-sm">
                        Member for {testimonials[currentIndex].memberSince}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 glassmorphism rounded-full flex items-center justify-center text-text-primary hover:text-primary hover:border-primary transition-all duration-300 hover:scale-110"
          >
            <Icon name="ChevronLeft" size={20} />
          </button>
          
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 glassmorphism rounded-full flex items-center justify-center text-text-primary hover:text-primary hover:border-primary transition-all duration-300 hover:scale-110"
          >
            <Icon name="ChevronRight" size={20} />
          </button>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center mt-8 space-x-2">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? 'bg-primary shadow-glow scale-125'
                  : 'bg-text-secondary/30 hover:bg-text-secondary/50'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialCarousel;