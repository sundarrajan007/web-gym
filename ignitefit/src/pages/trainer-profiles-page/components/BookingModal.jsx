import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const BookingModal = ({ trainer, isOpen, onClose, onConfirmBooking }) => {
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [sessionType, setSessionType] = useState('personal');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      // Set default date to tomorrow
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      setSelectedDate(tomorrow.toISOString().split('T')[0]);
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const timeSlots = [
    '9:00 AM', '10:00 AM', '11:00 AM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM', '6:00 PM'
  ];

  const sessionTypes = [
    { id: 'personal', name: 'Personal Training', price: trainer?.hourlyRate || 75, duration: '60 min' },
    { id: 'group', name: 'Group Session', price: (trainer?.hourlyRate || 75) * 0.6, duration: '45 min' },
    { id: 'consultation', name: 'Consultation', price: (trainer?.hourlyRate || 75) * 0.5, duration: '30 min' }
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedDate || !selectedTime || !sessionType) return;

    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const bookingData = {
      trainer,
      date: selectedDate,
      time: selectedTime,
      sessionType: sessionTypes.find(type => type.id === sessionType),
      notes,
      totalPrice: sessionTypes.find(type => type.id === sessionType)?.price || 0
    };

    onConfirmBooking(bookingData);
    setIsSubmitting(false);
    onClose();
  };

  if (!trainer) return null;

  const selectedSessionType = sessionTypes.find(type => type.id === sessionType);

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
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto glassmorphism rounded-2xl border border-border shadow-glow-strong"
          >
            {/* Header */}
            <div className="sticky top-0 bg-background/80 backdrop-blur-md border-b border-border p-6 flex items-center justify-between">
              <h2 className="font-heading text-2xl font-bold text-text-primary">
                Book Session
              </h2>
              <button
                onClick={onClose}
                className="p-2 rounded-full hover:bg-surface transition-smooth"
              >
                <Icon name="X" size={24} className="text-text-secondary hover:text-text-primary" />
              </button>
            </div>

            {/* Content */}
            <form onSubmit={handleSubmit} className="p-6">
              {/* Trainer Info */}
              <div className="flex items-center space-x-4 mb-6 glassmorphism rounded-lg p-4">
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-primary">
                  <Image
                    src={trainer.image}
                    alt={trainer.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-bold text-text-primary">
                    {trainer.name}
                  </h3>
                  <p className="text-primary text-sm">{trainer.title}</p>
                  <div className="flex items-center space-x-1 mt-1">
                    <Icon name="Star" size={14} className="text-accent fill-current" />
                    <span className="text-text-secondary text-sm">{trainer.rating} ({trainer.reviewCount})</span>
                  </div>
                </div>
              </div>

              {/* Session Type */}
              <div className="mb-6">
                <label className="block text-text-primary font-body-medium mb-3">
                  Session Type
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {sessionTypes.map((type) => (
                    <motion.button
                      key={type.id}
                      type="button"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setSessionType(type.id)}
                      className={`p-4 rounded-lg border transition-all duration-300 text-left ${
                        sessionType === type.id
                          ? 'border-primary bg-primary/10 shadow-glow'
                          : 'border-border bg-surface hover:border-primary/50'
                      }`}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-body-medium text-text-primary">{type.name}</h4>
                        <div className={`w-4 h-4 rounded-full border-2 ${
                          sessionType === type.id ? 'border-primary bg-primary' : 'border-border'
                        }`}>
                          {sessionType === type.id && (
                            <div className="w-full h-full rounded-full bg-white scale-50" />
                          )}
                        </div>
                      </div>
                      <p className="text-text-secondary text-sm mb-1">{type.duration}</p>
                      <p className="text-primary font-body-medium">${type.price}</p>
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Date Selection */}
              <div className="mb-6">
                <label className="block text-text-primary font-body-medium mb-3">
                  Select Date
                </label>
                <Input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full glassmorphism"
                  required
                />
              </div>

              {/* Time Selection */}
              <div className="mb-6">
                <label className="block text-text-primary font-body-medium mb-3">
                  Select Time
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {timeSlots.map((time) => (
                    <motion.button
                      key={time}
                      type="button"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSelectedTime(time)}
                      className={`px-3 py-2 rounded-lg border transition-all duration-300 ${
                        selectedTime === time
                          ? 'border-primary bg-primary/10 text-primary shadow-glow'
                          : 'border-border bg-surface text-text-secondary hover:text-primary hover:border-primary'
                      }`}
                    >
                      {time}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Notes */}
              <div className="mb-6">
                <label className="block text-text-primary font-body-medium mb-3">
                  Additional Notes (Optional)
                </label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Any specific goals, injuries, or preferences..."
                  className="w-full h-24 px-4 py-3 glassmorphism rounded-lg border border-border focus:border-primary bg-transparent text-text-primary placeholder-text-secondary resize-none focus:outline-none transition-all duration-300"
                />
              </div>

              {/* Summary */}
              {selectedSessionType && selectedDate && selectedTime && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="glassmorphism rounded-lg p-4 mb-6 border border-primary/20"
                >
                  <h4 className="font-body-medium text-text-primary mb-3">Booking Summary</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-text-secondary">Session:</span>
                      <span className="text-text-primary">{selectedSessionType.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-text-secondary">Date:</span>
                      <span className="text-text-primary">{new Date(selectedDate).toLocaleDateString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-text-secondary">Time:</span>
                      <span className="text-text-primary">{selectedTime}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-text-secondary">Duration:</span>
                      <span className="text-text-primary">{selectedSessionType.duration}</span>
                    </div>
                    <div className="flex justify-between border-t border-border pt-2 mt-2">
                      <span className="text-text-primary font-body-medium">Total:</span>
                      <span className="text-primary font-body-medium">${selectedSessionType.price}</span>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Action Buttons */}
              <div className="flex space-x-4">
                <Button
                  type="button"
                  variant="ghost"
                  onClick={onClose}
                  className="flex-1 border border-border hover:border-primary"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="primary"
                  disabled={!selectedDate || !selectedTime || !sessionType || isSubmitting}
                  loading={isSubmitting}
                  className="flex-1 glow-primary hover:glow-primary-strong"
                  iconName="Calendar"
                  iconPosition="left"
                >
                  {isSubmitting ? 'Booking...' : 'Confirm Booking'}
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default BookingModal;