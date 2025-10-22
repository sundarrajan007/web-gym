import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import NavigationBar from '../../components/ui/NavigationBar';
import BreadcrumbTrail from '../../components/ui/BreadcrumbTrail';
import ContactForm from './components/ContactForm';
import LocationDetails from './components/LocationDetails';
import FAQSection from './components/FAQSection';
import Icon from '../../components/AppIcon';

const ContactLocationPage = () => {
  useEffect(() => {
    document.title = 'Contact & Location - IgniteFit';
    window.scrollTo(0, 0);
  }, []);

  const quickActions = [
    {
      icon: 'Phone',
      title: 'Call Us',
      description: 'Speak with our team',
      action: () => window.open('tel:+15551234567'),
      color: 'success'
    },
    {
      icon: 'MessageSquare',
      title: 'Live Chat',
      description: 'Chat with support',
      action: () => alert('Live chat feature coming soon!'),
      color: 'primary'
    },
    {
      icon: 'Calendar',
      title: 'Book Tour',
      description: 'Schedule a visit',
      action: () => window.location.href = '/membership-pricing-page',
      color: 'accent'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <NavigationBar />
      
      <main className="pt-20 lg:pt-24">
        {/* Hero Section */}
        <section className="relative py-16 lg:py-20 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,107,53,0.1),transparent_50%)]" />
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <BreadcrumbTrail />
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h1 className="font-heading text-4xl lg:text-6xl font-bold text-text-primary mb-6 tracking-wide">
                Get In Touch
              </h1>
              <p className="text-xl lg:text-2xl text-text-secondary font-body max-w-3xl mx-auto leading-relaxed">
                Ready to transform your fitness journey? We're here to help you every step of the way.
              </p>
            </motion.div>

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16"
            >
              {quickActions.map((action, index) => (
                <motion.button
                  key={action.title}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: 0.4 + index * 0.1 }}
                  onClick={action.action}
                  className="glassmorphism p-6 rounded-xl transition-smooth hover:scale-105 hover:glow-primary group"
                >
                  <div className="flex items-center space-x-4">
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                      action.color === 'success' ? 'bg-success/20' :
                      action.color === 'accent' ? 'bg-accent/20' : 'bg-primary/20'
                    }`}>
                      <Icon 
                        name={action.icon} 
                        size={24} 
                        color={
                          action.color === 'success' ? 'var(--color-success)' :
                          action.color === 'accent' ? 'var(--color-accent)' : 'var(--color-primary)'
                        }
                      />
                    </div>
                    <div className="text-left">
                      <h3 className="font-body-bold text-text-primary group-hover:text-primary transition-smooth">
                        {action.title}
                      </h3>
                      <p className="text-text-secondary font-body text-sm">
                        {action.description}
                      </p>
                    </div>
                    <Icon 
                      name="ArrowRight" 
                      size={16} 
                      className="text-text-secondary group-hover:text-primary transition-smooth" 
                    />
                  </div>
                </motion.button>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
              {/* Contact Form */}
              <div id="contact-form">
                <ContactForm />
              </div>

              {/* Location Details */}
              <div>
                <LocationDetails />
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 lg:py-20 bg-surface/30">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <FAQSection />
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 lg:py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="glassmorphism p-8 lg:p-12 rounded-2xl"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-6 glow-primary">
                <Icon name="Zap" size={32} color="#FFFFFF" strokeWidth={2.5} />
              </div>
              
              <h2 className="font-heading text-3xl lg:text-4xl font-bold text-text-primary mb-4">
                Ready to Start Your Journey?
              </h2>
              
              <p className="text-text-secondary font-body text-lg mb-8 max-w-2xl mx-auto">
                Join thousands of members who have transformed their lives at IgniteFit. 
                Your fitness goals are within reach!
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => window.location.href = '/membership-pricing-page'}
                  className="px-8 py-4 bg-primary text-primary-foreground rounded-lg font-body-bold glow-primary hover:glow-primary-strong transition-smooth flex items-center justify-center space-x-2"
                >
                  <Icon name="CreditCard" size={20} />
                  <span>View Membership Plans</span>
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => window.location.href = '/program-details-page'}
                  className="px-8 py-4 border border-primary text-primary rounded-lg font-body-bold hover:bg-primary/10 transition-smooth flex items-center justify-center space-x-2"
                >
                  <Icon name="Dumbbell" size={20} />
                  <span>Explore Programs</span>
                </motion.button>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-surface/50 border-t border-border py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                <Icon name="Zap" size={20} color="#FFFFFF" strokeWidth={2.5} />
              </div>
              <span className="font-heading text-xl font-bold text-text-primary">
                IgniteFit
              </span>
            </div>
            
            <p className="text-text-secondary font-body text-sm">
              © {new Date().getFullYear()} IgniteFit. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ContactLocationPage;