import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const FooterSection = () => {
  const [email, setEmail] = useState('');
  const [hoveredSocial, setHoveredSocial] = useState(null);

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      // Mock newsletter subscription
      alert(`Thank you for subscribing with ${email}!`);
      setEmail('');
    }
  };

  const handleSocialClick = (platform) => {
    // Mock social media links
    const socialLinks = {
      facebook: 'https://facebook.com/ignitefit',
      instagram: 'https://instagram.com/ignitefit',
      twitter: 'https://twitter.com/ignitefit',
      youtube: 'https://youtube.com/ignitefit',
      linkedin: 'https://linkedin.com/company/ignitefit'
    };
    
    window.open(socialLinks[platform], '_blank');
  };

  const handleNavigate = (path) => {
    window.location.href = path;
  };

  const socialPlatforms = [
    { name: 'facebook', icon: 'Facebook', color: 'hover:text-blue-500' },
    { name: 'instagram', icon: 'Instagram', color: 'hover:text-pink-500' },
    { name: 'twitter', icon: 'Twitter', color: 'hover:text-blue-400' },
    { name: 'youtube', icon: 'Youtube', color: 'hover:text-red-500' },
    { name: 'linkedin', icon: 'Linkedin', color: 'hover:text-blue-600' }
  ];

  const quickLinks = [
    { label: 'Home', path: '/home-landing-page' },
    { label: 'Programs', path: '/program-details-page' },
    { label: 'Trainers', path: '/trainer-profiles-page' },
    { label: 'Membership', path: '/membership-pricing-page' },
    { label: 'Contact', path: '/contact-location-page' }
  ];

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-t from-background to-gray-900/50 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-1 space-y-6">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-3 group"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center shadow-glow group-hover:shadow-glow-strong transition-all duration-300">
                <Icon name="Zap" size={28} color="#FFFFFF" strokeWidth={2.5} />
              </div>
              <span className="font-heading text-3xl font-bold text-text-primary">
                IgniteFit
              </span>
            </motion.div>
            
            <p className="text-text-secondary font-body-light leading-relaxed">
              Transform your body, elevate your mind, and unleash your potential with our state-of-the-art facilities and expert trainers.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-text-secondary hover:text-primary transition-colors duration-300">
                <Icon name="MapPin" size={18} />
                <span className="font-body-light">123 Fitness Street, Gym City, GC 12345</span>
              </div>
              <div className="flex items-center space-x-3 text-text-secondary hover:text-primary transition-colors duration-300">
                <Icon name="Phone" size={18} />
                <span className="font-body-light">(555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3 text-text-secondary hover:text-primary transition-colors duration-300">
                <Icon name="Mail" size={18} />
                <span className="font-body-light">info@ignitefit.com</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h3 className="font-heading text-xl font-bold text-text-primary">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <motion.li
                  key={index}
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <button
                    onClick={() => handleNavigate(link.path)}
                    className="text-text-secondary hover:text-primary transition-colors duration-300 font-body-light flex items-center space-x-2 group"
                  >
                    <Icon 
                      name="ChevronRight" 
                      size={16} 
                      className="opacity-0 group-hover:opacity-100 transition-opacity duration-300" 
                    />
                    <span>{link.label}</span>
                  </button>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Programs & Services */}
          <div className="space-y-6">
            <h3 className="font-heading text-xl font-bold text-text-primary">
              Our Programs
            </h3>
            <ul className="space-y-3">
              {['Weightlifting', 'Cardio Training', 'Yoga Classes', 'HIIT Workouts', 'Personal Training', 'Group Classes'].map((program, index) => (
                <motion.li
                  key={index}
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <button
                    onClick={() => handleNavigate('/program-details-page')}
                    className="text-text-secondary hover:text-primary transition-colors duration-300 font-body-light flex items-center space-x-2 group"
                  >
                    <Icon 
                      name="Dumbbell" 
                      size={16} 
                      className="opacity-50 group-hover:opacity-100 transition-opacity duration-300" 
                    />
                    <span>{program}</span>
                  </button>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Newsletter Signup */}
          <div className="space-y-6">
            <h3 className="font-heading text-xl font-bold text-text-primary">
              Stay Updated
            </h3>
            <p className="text-text-secondary font-body-light">
              Subscribe to our newsletter for fitness tips, exclusive offers, and gym updates.
            </p>
            
            <form onSubmit={handleNewsletterSubmit} className="space-y-4">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-surface border-border focus:border-primary"
                required
              />
              <Button
                type="submit"
                variant="primary"
                className="w-full glow-primary hover:glow-primary-strong transition-all duration-300"
                iconName="Send"
                iconPosition="right"
              >
                Subscribe
              </Button>
            </form>

            {/* Operating Hours */}
            <div className="glassmorphism p-4 rounded-lg">
              <h4 className="font-body-semibold text-text-primary mb-3 flex items-center space-x-2">
                <Icon name="Clock" size={18} className="text-primary" />
                <span>Operating Hours</span>
              </h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-text-secondary">
                  <span>Mon - Fri:</span>
                  <span className="text-primary">5:00 AM - 11:00 PM</span>
                </div>
                <div className="flex justify-between text-text-secondary">
                  <span>Saturday:</span>
                  <span className="text-primary">6:00 AM - 10:00 PM</span>
                </div>
                <div className="flex justify-between text-text-secondary">
                  <span>Sunday:</span>
                  <span className="text-primary">7:00 AM - 9:00 PM</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Social Media & Bottom Bar */}
        <div className="py-8 border-t border-border">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-6 md:space-y-0">
            {/* Social Media Icons */}
            <div className="flex items-center space-x-4">
              <span className="text-text-secondary font-body-medium mr-2">Follow Us:</span>
              {socialPlatforms.map((platform) => (
                <motion.button
                  key={platform.name}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  onHoverStart={() => setHoveredSocial(platform.name)}
                  onHoverEnd={() => setHoveredSocial(null)}
                  onClick={() => handleSocialClick(platform.name)}
                  className={`w-10 h-10 bg-surface border border-border rounded-full flex items-center justify-center text-text-secondary transition-all duration-300 hover:border-primary ${platform.color} ${
                    hoveredSocial === platform.name ? 'glow-primary shadow-glow' : ''
                  }`}
                >
                  <Icon name={platform.icon} size={20} />
                </motion.button>
              ))}
            </div>

            {/* Copyright */}
            <div className="text-center md:text-right">
              <p className="text-text-secondary font-body-light text-sm">
                © {currentYear} IgniteFit. All rights reserved.
              </p>
              <div className="flex items-center justify-center md:justify-end space-x-4 mt-2">
                <button className="text-text-secondary hover:text-primary transition-colors duration-300 text-sm">
                  Privacy Policy
                </button>
                <span className="text-text-secondary">•</span>
                <button className="text-text-secondary hover:text-primary transition-colors duration-300 text-sm">
                  Terms of Service
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Floating Action Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 1 }}
          className="fixed bottom-8 right-8 z-50"
        >
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="w-14 h-14 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center text-white shadow-glow hover:shadow-glow-strong transition-all duration-300"
          >
            <Icon name="ArrowUp" size={24} strokeWidth={2.5} />
          </motion.button>
        </motion.div>
      </div>
    </footer>
  );
};

export default FooterSection;