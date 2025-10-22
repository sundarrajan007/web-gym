import React from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const GuaranteeSection = () => {
  const guarantees = [
    {
      icon: "Shield",
      title: "30-Day Money Back",
      description: "Not satisfied? Get a full refund within 30 days, no questions asked."
    },
    {
      icon: "Award",
      title: "Certified Trainers",
      description: "All our trainers are certified professionals with years of experience."
    },
    {
      icon: "Clock",
      title: "Flexible Scheduling",
      description: "Cancel or freeze your membership anytime with 30 days notice."
    },
    {
      icon: "Heart",
      title: "Health Guarantee",
      description: "We\'re committed to your health and safety with regular equipment maintenance."
    }
  ];

  const handleGetStarted = () => {
    // Mock action
    alert("Redirecting to membership signup...");
  };

  return (
    <section className="py-16 lg:py-24 bg-gradient-to-br from-surface/50 to-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-heading text-3xl lg:text-4xl font-bold text-text-primary mb-4">
            Our Commitment to You
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            We stand behind our service with industry-leading guarantees and certifications.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {guarantees.map((guarantee, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="glassmorphism rounded-xl p-6 text-center group hover:border-primary/50 transition-all duration-300"
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: 10 }}
                transition={{ duration: 0.3 }}
                className="w-12 h-12 mx-auto mb-4 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center shadow-glow group-hover:shadow-glow-strong transition-all duration-300"
              >
                <Icon 
                  name={guarantee.icon} 
                  size={24} 
                  className="text-white" 
                  strokeWidth={2}
                />
              </motion.div>
              
              <h3 className="font-body-medium text-text-primary text-lg mb-2 group-hover:text-primary transition-colors duration-300">
                {guarantee.title}
              </h3>
              
              <p className="text-text-secondary text-sm leading-relaxed">
                {guarantee.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="glassmorphism rounded-2xl p-8 lg:p-12 text-center"
        >
          <div className="max-w-3xl mx-auto">
            <h3 className="font-heading text-2xl lg:text-3xl font-bold text-text-primary mb-4">
              Ready to Transform Your Life?
            </h3>
            <p className="text-text-secondary text-lg mb-8 leading-relaxed">
              Join thousands of members who've already started their fitness journey with IgniteFit. 
              With our money-back guarantee, you have nothing to lose and everything to gain.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                variant="primary"
                onClick={handleGetStarted}
                className="glow-primary hover:glow-primary-strong transition-all duration-300 hover:scale-105"
                iconName="ArrowRight"
                iconPosition="right"
                size="lg"
              >
                Start Your Journey Today
              </Button>
              
              <Button
                variant="ghost"
                onClick={() => window.location.href = '/contact-location-page'}
                className="text-text-secondary hover:text-primary border border-border hover:border-primary transition-all duration-300"
                iconName="Phone"
                iconPosition="left"
                size="lg"
              >
                Have Questions? Call Us
              </Button>
            </div>
            
            <div className="mt-6 flex items-center justify-center space-x-6 text-sm text-text-secondary">
              <div className="flex items-center space-x-2">
                <Icon name="Check" size={16} className="text-primary" />
                <span>No Setup Fees</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Check" size={16} className="text-primary" />
                <span>Cancel Anytime</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Check" size={16} className="text-primary" />
                <span>30-Day Guarantee</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default GuaranteeSection;