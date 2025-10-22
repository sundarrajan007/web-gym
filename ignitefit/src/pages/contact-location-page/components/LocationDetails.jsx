import React from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';

const LocationDetails = () => {
  const contactInfo = [
    {
      icon: 'MapPin',
      title: 'Address',
      details: ['1234 Fitness Street', 'Downtown District', 'New York, NY 10001'],
      action: () => window.open('https://maps.google.com/?q=40.7128,-74.0060', '_blank')
    },
    {
      icon: 'Phone',
      title: 'Phone',
      details: ['+1 (555) 123-4567'],
      action: () => window.open('tel:+15551234567')
    },
    {
      icon: 'Mail',
      title: 'Email',
      details: ['info@ignitefit.com', 'support@ignitefit.com'],
      action: () => window.open('mailto:info@ignitefit.com')
    },
    {
      icon: 'Clock',
      title: 'Hours',
      details: ['Mon-Fri: 5:00 AM - 11:00 PM', 'Sat-Sun: 6:00 AM - 10:00 PM'],
      action: null
    }
  ];

  const socialLinks = [
    { icon: 'Facebook', url: 'https://facebook.com/ignitefit', label: 'Facebook' },
    { icon: 'Instagram', url: 'https://instagram.com/ignitefit', label: 'Instagram' },
    { icon: 'Twitter', url: 'https://twitter.com/ignitefit', label: 'Twitter' },
    { icon: 'Youtube', url: 'https://youtube.com/ignitefit', label: 'YouTube' }
  ];

  const emergencyInfo = {
    title: 'Emergency Contact',
    phone: '+1 (555) 911-HELP',
    available: '24/7 Emergency Line'
  };

  return (
    <div className="space-y-8">
      {/* Contact Information Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="space-y-4"
      >
        <h2 className="font-heading text-2xl lg:text-3xl font-bold text-text-primary mb-6">
          Visit Our Gym
        </h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {contactInfo.map((info, index) => (
            <motion.div
              key={info.title}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`glassmorphism p-6 rounded-xl transition-smooth hover:scale-105 ${
                info.action ? 'cursor-pointer hover:glow-primary' : ''
              }`}
              onClick={info.action}
            >
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center flex-shrink-0 glow-primary">
                  <Icon name={info.icon} size={24} color="#FFFFFF" strokeWidth={2} />
                </div>
                <div className="flex-1">
                  <h3 className="font-body-bold text-text-primary mb-2">
                    {info.title}
                  </h3>
                  <div className="space-y-1">
                    {info.details.map((detail, idx) => (
                      <p key={idx} className="text-text-secondary font-body text-sm">
                        {detail}
                      </p>
                    ))}
                  </div>
                </div>
                {info.action && (
                  <Icon 
                    name="ExternalLink" 
                    size={16} 
                    className="text-text-secondary opacity-0 group-hover:opacity-100 transition-smooth" 
                  />
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Interactive Map */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="glassmorphism p-6 rounded-2xl"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-body-bold text-text-primary text-lg">
            Find Us Here
          </h3>
          <button
            onClick={() => window.open('https://maps.google.com/?q=40.7128,-74.0060', '_blank')}
            className="flex items-center space-x-2 text-primary hover:text-accent transition-smooth"
          >
            <Icon name="Navigation" size={16} />
            <span className="font-body-medium text-sm">Get Directions</span>
          </button>
        </div>
        
        <div className="w-full h-64 lg:h-80 rounded-lg overflow-hidden border border-border">
          <iframe
            width="100%"
            height="100%"
            loading="lazy"
            title="IgniteFit Gym Location"
            referrerPolicy="no-referrer-when-downgrade"
            src="https://www.google.com/maps?q=40.7128,-74.0060&z=15&output=embed"
            className="w-full h-full"
          />
        </div>
        
        <div className="mt-4 flex items-center justify-between text-sm">
          <p className="text-text-secondary font-body">
            Located in the heart of Downtown District
          </p>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1 text-success">
              <Icon name="Car" size={14} />
              <span className="font-body">Free Parking</span>
            </div>
            <div className="flex items-center space-x-1 text-success">
              <Icon name="Train" size={14} />
              <span className="font-body">Metro Access</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Social Media Links */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="glassmorphism p-6 rounded-2xl"
      >
        <h3 className="font-body-bold text-text-primary text-lg mb-4">
          Follow Us
        </h3>
        <div className="flex items-center space-x-4">
          {socialLinks.map((social, index) => (
            <motion.button
              key={social.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 0.6 + index * 0.1 }}
              onClick={() => window.open(social.url, '_blank')}
              className="w-12 h-12 bg-surface border border-border rounded-lg flex items-center justify-center text-text-secondary hover:text-primary hover:border-primary hover:glow-primary transition-smooth hover:scale-110"
              aria-label={`Follow us on ${social.label}`}
            >
              <Icon name={social.icon} size={20} />
            </motion.button>
          ))}
        </div>
        <p className="text-text-secondary font-body text-sm mt-4">
          Stay updated with our latest programs, events, and fitness tips!
        </p>
      </motion.div>

      {/* Emergency Contact */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="glassmorphism p-6 rounded-2xl border border-warning/20"
      >
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-warning/20 rounded-lg flex items-center justify-center">
            <Icon name="AlertTriangle" size={24} color="var(--color-warning)" />
          </div>
          <div className="flex-1">
            <h3 className="font-body-bold text-text-primary mb-1">
              {emergencyInfo.title}
            </h3>
            <p className="text-text-secondary font-body text-sm mb-2">
              {emergencyInfo.available}
            </p>
            <button
              onClick={() => window.open(`tel:${emergencyInfo.phone.replace(/\D/g, '')}`)}
              className="text-warning hover:text-warning/80 font-body-bold transition-smooth"
            >
              {emergencyInfo.phone}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default LocationDetails;