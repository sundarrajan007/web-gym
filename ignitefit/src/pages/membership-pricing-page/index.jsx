import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';
import NavigationBar from '../../components/ui/NavigationBar';
import BreadcrumbTrail from '../../components/ui/BreadcrumbTrail';
import PricingCard from './components/PricingCard';
import PricingToggle from './components/PricingToggle';
import FAQSection from './components/FAQSection';
import TestimonialCarousel from './components/TestimonialCarousel';
import FacilityAmenities from './components/FacilityAmenities';
import GuaranteeSection from './components/GuaranteeSection';
import Icon from '../../components/AppIcon';

const MembershipPricingPage = () => {
  const [isAnnual, setIsAnnual] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const monthlyPlans = [
    {
      name: "Basic",
      description: "Perfect for getting started",
      price: 2407,
      period: "month",
      features: [
        "Access to gym equipment",
        "Locker room access",
        "Basic group classes",
        "Mobile app access",
        "Guest passes (2/month)",
        "Standard hours (5 AM - 11 PM)"
      ],
      additionalInfo: "No contract required"
    },
    {
      name: "Premium",
      description: "Most popular choice",
      price: 4897,
      period: "month",
      originalPrice: 6557,
      savings: 25,
      features: [
        "Everything in Basic",
        "24/7 gym access",
        "All group classes included",
        "2 personal training sessions",
        "Nutrition consultation",
        "Guest passes (5/month)",
        "Towel service",
        "Sauna & steam room access"
      ],
      additionalInfo: "Most popular among members"
    },
    {
      name: "Elite",
      description: "Ultimate fitness experience",
      price: 8217,
      period: "month",
      originalPrice: 10707,
      savings: 23,
      features: [
        "Everything in Premium",
        "Unlimited personal training",
        "Weekly massage therapy",
        "Priority class booking",
        "Unlimited guest passes",
        "Meal planning service",
        "Recovery suite access",
        "Dedicated parking spot",
        "VIP locker rental"
      ],
      additionalInfo: "Premium experience guaranteed"
    }
  ];

  const annualPlans = [
    {
      name: "Basic",
      description: "Perfect for getting started",
      price: 1908,
      period: "month",
      originalPrice: 2407,
      savings: 20,
      features: [
        "Access to gym equipment",
        "Locker room access",
        "Basic group classes",
        "Mobile app access",
        "Guest passes (2/month)",
        "Standard hours (5 AM - 11 PM)"
      ],
      additionalInfo: "Billed annually (₹22,908/year)"
    },
    {
      name: "Premium",
      description: "Most popular choice",
      price: 3902,
      period: "month",
      originalPrice: 4897,
      savings: 20,
      features: [
        "Everything in Basic",
        "24/7 gym access",
        "All group classes included",
        "2 personal training sessions",
        "Nutrition consultation",
        "Guest passes (5/month)",
        "Towel service",
        "Sauna & steam room access"
      ],
      additionalInfo: "Billed annually (₹46,812/year)"
    },
    {
      name: "Elite",
      description: "Ultimate fitness experience",
      price: 6561,
      period: "month",
      originalPrice: 8217,
      savings: 20,
      features: [
        "Everything in Premium",
        "Unlimited personal training",
        "Weekly massage therapy",
        "Priority class booking",
        "Unlimited guest passes",
        "Meal planning service",
        "Recovery suite access",
        "Dedicated parking spot",
        "VIP locker rental"
      ],
      additionalInfo: "Billed annually (₹78,684/year)"
    }
  ];

  const currentPlans = isAnnual ? annualPlans : monthlyPlans;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full"
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Membership Pricing - IgniteFit | Choose Your Perfect Plan</title>
        <meta name="description" content="Choose from our flexible membership plans at IgniteFit. Basic, Premium, and Elite options with 30-day money-back guarantee. Join thousands of satisfied members today!" />
        <meta name="keywords" content="gym membership, fitness pricing, workout plans, personal training, IgniteFit membership" />
      </Helmet>

      <NavigationBar />

      <main className="pt-20 lg:pt-24">
        {/* Hero Section */}
        <section className="py-12 lg:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <BreadcrumbTrail />
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-12"
            >
              <h1 className="font-heading text-4xl lg:text-6xl font-bold text-text-primary mb-6">
                Choose Your
                <span className="text-transparent bg-gradient-to-r from-primary to-accent bg-clip-text ml-4">
                  Perfect Plan
                </span>
              </h1>
              <p className="text-text-secondary text-lg lg:text-xl max-w-3xl mx-auto leading-relaxed">
                Transform your fitness journey with our flexible membership options. 
                From basic access to premium personal training, we have the perfect plan for your goals and budget.
              </p>
              
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="mt-8 flex items-center justify-center space-x-6 text-sm text-text-secondary"
              >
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
              </motion.div>
            </motion.div>

            {/* Pricing Toggle */}
            <PricingToggle isAnnual={isAnnual} onToggle={setIsAnnual} />

            {/* Pricing Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-6 mb-16">
              {currentPlans.map((plan, index) => (
                <PricingCard
                  key={plan.name}
                  plan={plan}
                  isPopular={index === 1}
                  index={index}
                />
              ))}
            </div>

            {/* Additional Info */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center glassmorphism rounded-2xl p-8 lg:p-12"
            >
              <h3 className="font-heading text-2xl lg:text-3xl font-bold text-text-primary mb-4">
                All Plans Include
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-text-secondary">
                <div className="flex items-center justify-center space-x-2">
                  <Icon name="Shield" size={20} className="text-primary" />
                  <span>30-Day Money Back Guarantee</span>
                </div>
                <div className="flex items-center justify-center space-x-2">
                  <Icon name="Users" size={20} className="text-primary" />
                  <span>Access to All Equipment</span>
                </div>
                <div className="flex items-center justify-center space-x-2">
                  <Icon name="Heart" size={20} className="text-primary" />
                  <span>Health & Safety Protocols</span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Facility Amenities */}
        <FacilityAmenities />

        {/* Testimonials */}
        <TestimonialCarousel />

        {/* FAQ Section */}
        <FAQSection />

        {/* Guarantee Section */}
        <GuaranteeSection />
      </main>

      {/* Footer */}
      <footer className="bg-surface/50 border-t border-border py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Logo & Description */}
            <div className="md:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center shadow-glow">
                  <Icon name="Zap" size={24} color="#FFFFFF" strokeWidth={2.5} />
                </div>
                <span className="font-heading text-2xl font-bold text-text-primary">
                  IgniteFit
                </span>
              </div>
              <p className="text-text-secondary leading-relaxed mb-4">
                Transform your fitness journey with our world-class facilities, expert trainers, and supportive community. 
                Your health and wellness goals are our priority.
              </p>
              <div className="flex space-x-4">
                {['Facebook', 'Twitter', 'Instagram', 'Youtube'].map((social) => (
                  <button
                    key={social}
                    className="w-10 h-10 glassmorphism rounded-full flex items-center justify-center text-text-secondary hover:text-primary hover:border-primary transition-all duration-300 hover:scale-110 hover:shadow-glow"
                  >
                    <Icon name={social} size={18} />
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-body-medium text-text-primary text-lg mb-4">Quick Links</h4>
              <ul className="space-y-2">
                {[
                  { label: 'Home', path: '/home-landing-page' },
                  { label: 'Programs', path: '/program-details-page' },
                  { label: 'Trainers', path: '/trainer-profiles-page' },
                  { label: 'Contact', path: '/contact-location-page' }
                ].map((link) => (
                  <li key={link.path}>
                    <button
                      onClick={() => window.location.href = link.path}
                      className="text-text-secondary hover:text-primary transition-colors duration-300"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="font-body-medium text-text-primary text-lg mb-4">Contact Info</h4>
              <div className="space-y-3 text-text-secondary">
                <div className="flex items-center space-x-2">
                  <Icon name="MapPin" size={16} className="text-primary" />
                  <span className="text-sm">123 Fitness St, Gym City, GC 12345</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Phone" size={16} className="text-primary" />
                  <span className="text-sm">(555) 123-4567</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Mail" size={16} className="text-primary" />
                  <span className="text-sm">info@ignitefit.com</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-border mt-8 pt-8 text-center text-text-secondary text-sm">
            <p>&copy; {new Date().getFullYear()} IgniteFit. All rights reserved. | Privacy Policy | Terms of Service</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default MembershipPricingPage;