import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const TrainerModal = ({ trainer, isOpen, onClose, onBookSession }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Icon
        key={index}
        name="Star"
        size={16}
        className={`${
          index < Math.floor(rating)
            ? 'text-accent fill-current'
            : index < rating
            ? 'text-accent fill-current opacity-50' :'text-text-secondary'
        }`}
      />
    ));
  };

  const timeSlots = [
    '9:00 AM', '10:00 AM', '11:00 AM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM', '6:00 PM'
  ];

  if (!trainer) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-1100 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-background/95 backdrop-blur-md"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto glassmorphism rounded-2xl border border-border shadow-glow-strong"
          >
            {/* Header */}
            <div className="sticky top-0 bg-background/80 backdrop-blur-md border-b border-border p-6 flex items-center justify-between">
              <h2 className="font-heading text-2xl font-bold text-text-primary">
                Trainer Profile
              </h2>
              <button
                onClick={onClose}
                className="p-2 rounded-full hover:bg-surface transition-smooth"
              >
                <Icon name="X" size={24} className="text-text-secondary hover:text-text-primary" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column - Profile Info */}
                <div className="lg:col-span-1">
                  <div className="text-center mb-6">
                    <div className="relative inline-block mb-4">
                      <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-primary shadow-glow">
                        <Image
                          src={trainer.image}
                          alt={trainer.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className={`absolute -bottom-2 -right-2 w-8 h-8 rounded-full border-4 border-background flex items-center justify-center ${
                        trainer.isAvailable ? 'bg-success' : 'bg-error'
                      }`}>
                        <div className="w-3 h-3 bg-white rounded-full" />
                      </div>
                    </div>

                    <h3 className="font-heading text-2xl font-bold text-text-primary mb-2">
                      {trainer.name}
                    </h3>
                    <p className="text-primary font-body-medium mb-2">{trainer.title}</p>
                    
                    <div className="flex items-center justify-center space-x-1 mb-4">
                      {renderStars(trainer.rating)}
                      <span className="text-text-secondary text-sm ml-2">
                        ({trainer.reviewCount} reviews)
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-center">
                      <div className="glassmorphism rounded-lg p-3">
                        <p className="text-text-secondary text-sm">Experience</p>
                        <p className="text-text-primary font-body-medium">{trainer.experience} years</p>
                      </div>
                      <div className="glassmorphism rounded-lg p-3">
                        <p className="text-text-secondary text-sm">Sessions</p>
                        <p className="text-text-primary font-body-medium">{trainer.totalSessions}</p>
                      </div>
                      <div className="glassmorphism rounded-lg p-3">
                        <p className="text-text-secondary text-sm">Rate</p>
                        <p className="text-primary font-body-medium">${trainer.hourlyRate}/hr</p>
                      </div>
                      <div className="glassmorphism rounded-lg p-3">
                        <p className="text-text-secondary text-sm">Status</p>
                        <p className={`font-body-medium ${trainer.isAvailable ? 'text-success' : 'text-error'}`}>
                          {trainer.isAvailable ? 'Available' : 'Busy'}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Book Session Button */}
                  <Button
                    variant="primary"
                    onClick={() => onBookSession(trainer)}
                    className="w-full glow-primary hover:glow-primary-strong transition-smooth mb-4"
                    iconName="Calendar"
                    iconPosition="left"
                  >
                    Book Session Now
                  </Button>
                </div>

                {/* Right Column - Details */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Biography */}
                  <div>
                    <h4 className="font-heading text-xl font-bold text-text-primary mb-3 flex items-center">
                      <Icon name="User" size={20} className="mr-2 text-primary" />
                      About {trainer.name.split(' ')[0]}
                    </h4>
                    <p className="text-text-secondary leading-relaxed">
                      {trainer.biography}
                    </p>
                  </div>

                  {/* Specializations */}
                  <div>
                    <h4 className="font-heading text-xl font-bold text-text-primary mb-3 flex items-center">
                      <Icon name="Target" size={20} className="mr-2 text-primary" />
                      Specializations
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {trainer.specializations.map((spec, index) => (
                        <motion.span
                          key={spec}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: index * 0.1, duration: 0.3 }}
                          className="px-3 py-2 bg-primary/10 text-primary rounded-full border border-primary/20"
                        >
                          {spec}
                        </motion.span>
                      ))}
                    </div>
                  </div>

                  {/* Certifications */}
                  <div>
                    <h4 className="font-heading text-xl font-bold text-text-primary mb-3 flex items-center">
                      <Icon name="Shield" size={20} className="mr-2 text-primary" />
                      Certifications
                    </h4>
                    <div className="space-y-2">
                      {trainer.certifications.map((cert, index) => (
                        <motion.div
                          key={cert}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1, duration: 0.3 }}
                          className="flex items-center space-x-3 glassmorphism rounded-lg p-3"
                        >
                          <Icon name="Award" size={16} className="text-accent" />
                          <span className="text-text-primary">{cert}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Available Time Slots */}
                  <div>
                    <h4 className="font-heading text-xl font-bold text-text-primary mb-3 flex items-center">
                      <Icon name="Clock" size={20} className="mr-2 text-primary" />
                      Available Time Slots
                    </h4>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {timeSlots.map((time, index) => (
                        <motion.button
                          key={time}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: index * 0.05, duration: 0.3 }}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="px-3 py-2 glassmorphism rounded-lg text-text-secondary hover:text-primary hover:border-primary border border-border transition-all duration-200"
                        >
                          {time}
                        </motion.button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default TrainerModal;