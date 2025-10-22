import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../../../components/AppIcon';

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "What are your membership options and pricing?",
      answer: `We offer flexible membership plans to suit different needs and budgets:\n\n• Basic Plan ($29/month): Access to gym equipment and locker rooms\n• Premium Plan ($49/month): Includes group classes and personal training sessions\n• Elite Plan ($79/month): All-inclusive with nutrition counseling and priority booking\n\nAll memberships include free parking, Wi-Fi, and access to our mobile app.`
    },
    {
      question: "Do I need to book classes in advance?",
      answer: `Yes, we recommend booking classes in advance to secure your spot:\n\n• Online booking available 24/7 through our website or mobile app\n• Classes can be booked up to 7 days in advance\n• Cancellations must be made at least 2 hours before class time\n• Walk-ins are welcome based on availability\n\nPopular classes like HIIT and Yoga tend to fill up quickly, especially during peak hours.`
    },
    {
      question: "What should I bring for my first visit?",
      answer: `For your first visit, please bring:\n\n• Valid photo ID for membership registration\n• Comfortable workout clothes and athletic shoes\n• Water bottle (or purchase one at our juice bar)\n• Towel (complimentary towels available for Premium+ members)\n• Payment method for membership fees\n\nWe provide all necessary equipment, and our staff will give you a complete facility tour.`
    },
    {
      question: "Are personal trainers available?",
      answer: `Yes! We have certified personal trainers available:\n\n• All trainers are certified and experienced professionals\n• Available for one-on-one sessions, partner training, or small groups\n• Specializations include weight loss, strength training, sports performance, and rehabilitation\n• Sessions can be booked online or at the front desk\n• Free initial consultation included with Premium and Elite memberships\n\nOur trainers will create personalized workout plans based on your goals and fitness level.`
    },
    {
      question: "What safety measures do you have in place?",
      answer: `Your safety is our top priority:\n\n• 24/7 security cameras and emergency call buttons throughout the facility\n• Certified staff trained in CPR and first aid\n• Regular equipment maintenance and safety inspections\n• Clean and sanitized equipment after each use\n• Well-lit parking area with security patrol\n• Emergency contact system for after-hours incidents\n\nWe also provide safety orientations for new members and maintain strict cleanliness protocols.`
    },
    {
      question: "Can I freeze or cancel my membership?",
      answer: `Yes, we offer flexible membership management:\n\n• Freeze membership for up to 3 months per year (medical reasons, travel, etc.)\n• 30-day notice required for cancellations\n• No cancellation fees for annual memberships after 12 months\n• Temporary holds available for short-term situations\n• Membership transfers to family members allowed\n\nContact our member services team to discuss your specific needs and options.`
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glassmorphism p-6 lg:p-8 rounded-2xl"
    >
      <div className="mb-8">
        <h2 className="font-heading text-2xl lg:text-3xl font-bold text-text-primary mb-2">
          Frequently Asked Questions
        </h2>
        <p className="text-text-secondary font-body">
          Find answers to common questions about our gym, memberships, and services.
        </p>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            className="border border-border rounded-lg overflow-hidden"
          >
            <button
              onClick={() => toggleFAQ(index)}
              className="w-full px-6 py-4 text-left bg-surface hover:bg-surface/80 transition-smooth flex items-center justify-between group"
            >
              <h3 className="font-body-bold text-text-primary group-hover:text-primary transition-smooth">
                {faq.question}
              </h3>
              <motion.div
                animate={{ rotate: openIndex === index ? 180 : 0 }}
                transition={{ duration: 0.3 }}
                className="flex-shrink-0 ml-4"
              >
                <Icon 
                  name="ChevronDown" 
                  size={20} 
                  className="text-text-secondary group-hover:text-primary transition-smooth" 
                />
              </motion.div>
            </button>
            
            <AnimatePresence>
              {openIndex === index && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="px-6 py-4 bg-background/50 border-t border-border">
                    <div className="text-text-secondary font-body leading-relaxed whitespace-pre-line">
                      {faq.answer}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.8 }}
        className="mt-8 p-6 bg-primary/10 border border-primary/20 rounded-lg"
      >
        <div className="flex items-start space-x-4">
          <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0">
            <Icon name="HelpCircle" size={24} color="var(--color-primary)" />
          </div>
          <div className="flex-1">
            <h3 className="font-body-bold text-text-primary mb-2">
              Still have questions?
            </h3>
            <p className="text-text-secondary font-body mb-4">
              Our friendly staff is here to help! Contact us directly or visit our gym for personalized assistance.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => window.open('tel:+15551234567')}
                className="flex items-center space-x-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-smooth"
              >
                <Icon name="Phone" size={16} />
                <span className="font-body-medium">Call Us</span>
              </button>
              <button
                onClick={() => document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' })}
                className="flex items-center space-x-2 px-4 py-2 border border-primary text-primary rounded-lg hover:bg-primary/10 transition-smooth"
              >
                <Icon name="MessageSquare" size={16} />
                <span className="font-body-medium">Send Message</span>
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default FAQSection;