import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const PricingCard = ({ plan, isPopular = false, index = 0 }) => {
  const [isHovered, setIsHovered] = useState(false);

  const handleChoosePlan = () => {
    // Mock plan selection
    alert(`You selected the ${plan.name} plan! Redirecting to signup...`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className={`relative ${isPopular ? 'lg:scale-110 lg:-mt-8' : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Popular Badge */}
      {isPopular && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10"
        >
          <div className="bg-gradient-to-r from-primary to-accent px-4 py-2 rounded-full text-white text-sm font-body-medium shadow-glow">
            <Icon name="Star" size={16} className="inline mr-1" />
            Most Popular
          </div>
        </motion.div>
      )}

      <motion.div
        className={`glassmorphism rounded-2xl p-6 lg:p-8 h-full transition-all duration-500 ${
          isPopular 
            ? 'border-primary shadow-glow-strong' 
            : 'border-border hover:border-primary/50'
        } ${isHovered ? 'transform scale-105 shadow-glow' : ''}`}
        whileHover={{ y: -5 }}
      >
        {/* Plan Header */}
        <div className="text-center mb-6">
          <h3 className="font-heading text-2xl lg:text-3xl font-bold text-text-primary mb-2">
            {plan.name}
          </h3>
          <p className="text-text-secondary text-sm lg:text-base">
            {plan.description}
          </p>
        </div>

        {/* Pricing */}
        <div className="text-center mb-8">
          <div className="flex items-baseline justify-center mb-2">
            <span className="text-4xl lg:text-5xl font-data font-bold text-primary">
              ₹{plan.price}
            </span>
            <span className="text-text-secondary ml-2 text-lg">
              /{plan.period}
            </span>
          </div>
          {plan.originalPrice && (
            <div className="text-text-secondary line-through text-sm">
              Originally ₹{plan.originalPrice}/{plan.period}
            </div>
          )}
          <div className="text-accent text-sm font-body-medium mt-1">
            {plan.savings && `Save ${plan.savings}%`}
          </div>
        </div>

        {/* Features */}
        <div className="space-y-4 mb-8">
          {plan.features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: (index * 0.2) + (idx * 0.1) }}
              className="flex items-start space-x-3"
            >
              <div className="flex-shrink-0 w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center mt-0.5">
                <Icon name="Check" size={12} className="text-primary" strokeWidth={3} />
              </div>
              <span className="text-text-primary text-sm lg:text-base font-body-normal">
                {feature}
              </span>
            </motion.div>
          ))}
        </div>

        {/* CTA Button */}
        <Button
          variant={isPopular ? "primary" : "outline"}
          onClick={handleChoosePlan}
          className={`w-full transition-all duration-300 ${
            isPopular 
              ? 'glow-primary hover:glow-primary-strong' :'hover:bg-primary hover:text-white hover:border-primary'
          } ${isHovered ? 'transform scale-105' : ''}`}
          iconName="ArrowRight"
          iconPosition="right"
        >
          Choose {plan.name}
        </Button>

        {/* Additional Info */}
        {plan.additionalInfo && (
          <div className="mt-4 text-center">
            <p className="text-text-secondary text-xs lg:text-sm">
              {plan.additionalInfo}
            </p>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
};

export default PricingCard;