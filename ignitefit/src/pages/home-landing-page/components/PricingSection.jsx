import React, { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PricingSection = () => {
  const [hoveredPlan, setHoveredPlan] = useState(null);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, threshold: 0.1 });

  const pricingPlans = [
    {
      id: 1,
      name: "Basic",
      price: 2407,
      period: "month",
      description: "Perfect for beginners starting their fitness journey",
      features: [
        "Gym Access (6 AM - 10 PM)",
        "Basic Equipment Usage",
        "Locker Room Access",
        "Free Fitness Assessment",
        "Mobile App Access"
      ],
      limitations: [
        "No Personal Training",
        "No Group Classes",
        "No Guest Passes"
      ],
      buttonText: "Get Started",
      popular: false,
      color: "from-gray-600 to-gray-700"
    },
    {
      id: 2,
      name: "Premium",
      price: 4897,
      period: "month",
      description: "Most popular choice for serious fitness enthusiasts",
      features: [
        "24/7 Gym Access",
        "All Equipment & Facilities",
        "Unlimited Group Classes",
        "2 Personal Training Sessions",
        "Nutrition Consultation",
        "Guest Pass (2/month)",
        "Mobile App Premium Features",
        "Towel Service"
      ],
      limitations: [],
      buttonText: "Choose Premium",
      popular: true,
      color: "from-primary to-accent"
    },
    {
      id: 3,
      name: "Elite",
      price: 8217,
      period: "month",
      description: "Ultimate package for maximum results and luxury",
      features: [
        "24/7 VIP Gym Access",
        "All Premium Features",
        "Unlimited Personal Training",
        "Custom Meal Plans",
        "Recovery Suite Access",
        "Unlimited Guest Passes",
        "Priority Class Booking",
        "Massage Therapy (2/month)",
        "Supplement Consultation"
      ],
      limitations: [],
      buttonText: "Go Elite",
      popular: false,
      color: "from-accent to-yellow-500"
    }
  ];

  const handlePlanSelect = (planId) => {
    window.location.href = '/membership-pricing-page';
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const planVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  return (
    <section ref={sectionRef} className="py-20 lg:py-32 bg-gradient-to-b from-background to-gray-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-text-primary mb-6">
            CHOOSE YOUR
            <span className="block text-transparent bg-gradient-to-r from-primary to-accent bg-clip-text">
              MEMBERSHIP
            </span>
          </h2>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto font-body-light leading-relaxed">
            Select the perfect membership plan that fits your fitness goals and lifestyle. All plans include our core facilities and expert support.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto"
        >
          {pricingPlans.map((plan, index) => (
            <motion.div
              key={plan.id}
              variants={planVariants}
              whileHover={{ 
                scale: plan.popular ? 1.05 : 1.03,
                y: plan.popular ? -10 : -5,
                rotateY: 2
              }}
              onHoverStart={() => setHoveredPlan(plan.id)}
              onHoverEnd={() => setHoveredPlan(null)}
              className={`relative group cursor-pointer ${
                plan.popular ? 'lg:-mt-8 lg:mb-8' : ''
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                  className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10"
                >
                  <div className="bg-gradient-to-r from-primary to-accent text-white px-6 py-2 rounded-full text-sm font-body-bold shadow-glow">
                    MOST POPULAR
                  </div>
                </motion.div>
              )}

              <div className={`glassmorphism rounded-2xl overflow-hidden transition-all duration-500 h-full ${
                plan.popular 
                  ? 'border-2 border-primary glow-primary-strong' :'border border-border hover:border-primary/50'
              } ${hoveredPlan === plan.id ? 'shadow-glow-strong' : ''}`}>
                
                {/* Plan Header */}
                <div className={`relative p-8 bg-gradient-to-br ${plan.color} ${
                  plan.popular ? 'opacity-100' : 'opacity-80 group-hover:opacity-100'
                } transition-opacity duration-300`}>
                  <div className="text-center text-white">
                    <h3 className="font-heading text-2xl font-bold mb-2">
                      {plan.name}
                    </h3>
                    <p className="text-white/80 font-body-light mb-6">
                      {plan.description}
                    </p>
                    
                    {/* Price Display */}
                    <div className="flex items-baseline justify-center space-x-2">
                      <span className="text-5xl font-heading font-bold">
                        ₹{plan.price}
                      </span>
                      <span className="text-white/80 font-body-medium">
                        /{plan.period}
                      </span>
                    </div>
                  </div>

                  {/* Animated Background Elements */}
                  <motion.div
                    animate={{
                      scale: [1, 1.1, 1],
                      opacity: [0.1, 0.2, 0.1],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-xl"
                  />
                </div>

                {/* Plan Features */}
                <div className="p-8 space-y-6 flex-1">
                  {/* Included Features */}
                  <div className="space-y-4">
                    <h4 className="font-body-semibold text-text-primary flex items-center space-x-2">
                      <Icon name="Check" size={20} className="text-success" />
                      <span>What's Included</span>
                    </h4>
                    <ul className="space-y-3">
                      {plan.features.map((feature, featureIndex) => (
                        <motion.li
                          key={featureIndex}
                          initial={{ opacity: 0, x: -20 }}
                          animate={hoveredPlan === plan.id ? { opacity: 1, x: 0 } : { opacity: 0.8, x: 0 }}
                          transition={{ duration: 0.3, delay: featureIndex * 0.1 }}
                          className="flex items-start space-x-3"
                        >
                          <Icon 
                            name="CheckCircle" 
                            size={16} 
                            className="text-success mt-0.5 flex-shrink-0" 
                          />
                          <span className="text-text-secondary font-body-light group-hover:text-text-primary transition-colors duration-300">
                            {feature}
                          </span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  {/* Limitations (if any) */}
                  {plan.limitations.length > 0 && (
                    <div className="space-y-4 pt-4 border-t border-border">
                      <h4 className="font-body-semibold text-text-secondary flex items-center space-x-2">
                        <Icon name="X" size={20} className="text-error" />
                        <span>Not Included</span>
                      </h4>
                      <ul className="space-y-2">
                        {plan.limitations.map((limitation, limitIndex) => (
                          <li key={limitIndex} className="flex items-start space-x-3">
                            <Icon 
                              name="XCircle" 
                              size={16} 
                              className="text-error mt-0.5 flex-shrink-0" 
                            />
                            <span className="text-text-secondary font-body-light text-sm">
                              {limitation}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* CTA Button */}
                <div className="p-8 pt-0">
                  <Button
                    variant={plan.popular ? "primary" : "outline"}
                    onClick={() => handlePlanSelect(plan.id)}
                    className={`w-full ${
                      plan.popular 
                        ? 'glow-primary hover:glow-primary-strong' :'hover:bg-primary hover:text-white border-primary/50 hover:border-primary'
                    } transition-all duration-300 group-hover:scale-105`}
                    iconName="ArrowRight"
                    iconPosition="right"
                    size="lg"
                  >
                    {plan.buttonText}
                  </Button>
                </div>

                {/* Hover Glow Effect */}
                <div className={`absolute inset-0 bg-gradient-to-br ${plan.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500 rounded-2xl`} />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 1.2, ease: "easeOut" }}
          className="text-center mt-16 space-y-6"
        >
          <div className="glassmorphism p-6 rounded-xl max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div className="space-y-2">
                <Icon name="Shield" size={32} className="text-primary mx-auto" />
                <h4 className="font-body-semibold text-text-primary">No Commitment</h4>
                <p className="text-text-secondary font-body-light text-sm">Cancel anytime with 30-day notice</p>
              </div>
              <div className="space-y-2">
                <Icon name="Clock" size={32} className="text-primary mx-auto" />
                <h4 className="font-body-semibold text-text-primary">Flexible Hours</h4>
                <p className="text-text-secondary font-body-light text-sm">Extended hours to fit your schedule</p>
              </div>
              <div className="space-y-2">
                <Icon name="Users" size={32} className="text-primary mx-auto" />
                <h4 className="font-body-semibold text-text-primary">Expert Support</h4>
                <p className="text-text-secondary font-body-light text-sm">Professional trainers always available</p>
              </div>
            </div>
          </div>

          <p className="text-text-secondary font-body-light">
            Questions about our membership plans? 
            <button 
              onClick={() => window.location.href = '/contact-location-page'}
              className="text-primary hover:text-accent transition-colors duration-300 font-body-medium ml-1"
            >
              Contact us today
            </button>
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default PricingSection;