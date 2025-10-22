import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../../../components/AppIcon';

const FAQSection = () => {
  const [openFAQ, setOpenFAQ] = useState(0);

  const faqs = [
    {
      question: "What\'s included in the membership?",
      answer: `All memberships include access to our state-of-the-art equipment, locker rooms, and group fitness classes.\nPremium and Elite members get additional perks like personal training sessions and nutrition consultations.`
    },
    {
      question: "Can I cancel my membership anytime?",
      answer: `Yes, you can cancel your membership with 30 days notice. No cancellation fees apply.\nWe believe in flexibility and want you to feel comfortable with your commitment.`
    },
    {
      question: "Are there any hidden fees?",
      answer: `No hidden fees! The price you see is what you pay. This includes all equipment usage, group classes, and facility access.\nThe only additional costs would be for premium services like personal training or massage therapy.`
    },
    {
      question: "Do you offer student or senior discounts?",
      answer: `Yes! We offer 15% discount for students with valid ID and 20% discount for seniors (65+).\nMilitary personnel also receive a 10% discount with proper identification.`
    },
    {
      question: "What are your operating hours?",
      answer: `We're open 24/7 for Premium and Elite members. Basic members have access from 5 AM to 11 PM daily.\nStaff is available from 6 AM to 10 PM for assistance and equipment orientation.`
    },
    {
      question: "Can I bring guests?",
      answer: `Premium and Elite members can bring up to 2 guests per month. Basic members can purchase day passes for guests at $15 each.\nAll guests must sign a waiver and be accompanied by the member.`
    }
  ];

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? -1 : index);
  };

  return (
    <section className="py-16 lg:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-heading text-3xl lg:text-4xl font-bold text-text-primary mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Got questions? We've got answers. Find everything you need to know about our memberships.
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glassmorphism rounded-xl overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-surface/50 transition-all duration-300"
              >
                <h3 className="font-body-medium text-text-primary text-lg pr-4">
                  {faq.question}
                </h3>
                <motion.div
                  animate={{ rotate: openFAQ === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex-shrink-0"
                >
                  <Icon 
                    name="ChevronDown" 
                    size={20} 
                    className={`transition-colors duration-300 ${
                      openFAQ === index ? 'text-primary' : 'text-text-secondary'
                    }`}
                  />
                </motion.div>
              </button>
              
              <AnimatePresence>
                {openFAQ === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-4 border-t border-border">
                      <p className="text-text-secondary leading-relaxed pt-4 whitespace-pre-line">
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;