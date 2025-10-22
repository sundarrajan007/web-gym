import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const BookingModal = ({ isOpen, onClose, classItem, program }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    experience: 'beginner',
    goals: '',
    medicalConditions: '',
    emergencyContact: '',
    emergencyPhone: ''
  });
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    onClose();
    
    // Show success message (in real app, you'd handle this properly)
    alert('Class booked successfully! You will receive a confirmation email shortly.');
  };

  const nextStep = () => {
    if (currentStep < 3) setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const isStepValid = () => {
    switch (currentStep) {
      case 1:
        return formData.name && formData.email && formData.phone;
      case 2:
        return formData.experience && formData.goals;
      case 3:
        return formData.emergencyContact && formData.emergencyPhone;
      default:
        return false;
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-background/90 backdrop-blur-md"
          onClick={onClose}
        />

        {/* Modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto glassmorphism rounded-2xl shadow-glow-strong"
        >
          {/* Header */}
          <div className="sticky top-0 glassmorphism border-b border-border p-6 rounded-t-2xl">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-heading text-2xl font-bold text-text-primary">
                  Book Your Class
                </h2>
                <p className="text-text-secondary font-body-light">
                  {classItem?.name || program?.name} • Step {currentStep} of 3
                </p>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-lg hover:bg-surface transition-smooth"
              >
                <Icon name="X" size={24} className="text-text-secondary" />
              </button>
            </div>

            {/* Progress Bar */}
            <div className="mt-4 w-full bg-surface rounded-full h-2">
              <div
                className="bg-primary h-2 rounded-full transition-all duration-300"
                style={{ width: `${(currentStep / 3) * 100}%` }}
              />
            </div>
          </div>

          {/* Content */}
          <form onSubmit={handleSubmit} className="p-6">
            {/* Step 1: Personal Information */}
            {currentStep === 1 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div>
                  <h3 className="font-heading text-xl font-bold text-text-primary mb-4">
                    Personal Information
                  </h3>
                  <div className="grid gap-4">
                    <Input
                      type="text"
                      placeholder="Full Name"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      required
                    />
                    <Input
                      type="email"
                      placeholder="Email Address"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      required
                    />
                    <Input
                      type="tel"
                      placeholder="Phone Number"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      required
                    />
                  </div>
                </div>

                {/* Class Details */}
                {classItem && (
                  <div className="glassmorphism p-4 rounded-xl">
                    <h4 className="font-body-medium text-text-primary mb-2">
                      Class Details
                    </h4>
                    <div className="space-y-2 text-sm text-text-secondary">
                      <div className="flex items-center space-x-2">
                        <Icon name="Calendar" size={16} />
                        <span>{classItem.day} at {classItem.time}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Icon name="MapPin" size={16} />
                        <span>{classItem.location}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Icon name="User" size={16} />
                        <span>Trainer: {classItem.trainer.name}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Icon name="DollarSign" size={16} />
                        <span>${classItem.price} per session</span>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {/* Step 2: Fitness Information */}
            {currentStep === 2 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div>
                  <h3 className="font-heading text-xl font-bold text-text-primary mb-4">
                    Fitness Information
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-text-primary font-body-medium mb-2">
                        Experience Level
                      </label>
                      <select
                        value={formData.experience}
                        onChange={(e) => handleInputChange('experience', e.target.value)}
                        className="w-full p-3 bg-surface border border-border rounded-lg text-text-primary focus:border-primary focus:outline-none transition-smooth"
                      >
                        <option value="beginner">Beginner</option>
                        <option value="intermediate">Intermediate</option>
                        <option value="advanced">Advanced</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-text-primary font-body-medium mb-2">
                        Fitness Goals
                      </label>
                      <textarea
                        placeholder="Tell us about your fitness goals..."
                        value={formData.goals}
                        onChange={(e) => handleInputChange('goals', e.target.value)}
                        rows={3}
                        className="w-full p-3 bg-surface border border-border rounded-lg text-text-primary focus:border-primary focus:outline-none transition-smooth resize-none"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-text-primary font-body-medium mb-2">
                        Medical Conditions (Optional)
                      </label>
                      <textarea
                        placeholder="Any medical conditions or injuries we should know about?"
                        value={formData.medicalConditions}
                        onChange={(e) => handleInputChange('medicalConditions', e.target.value)}
                        rows={2}
                        className="w-full p-3 bg-surface border border-border rounded-lg text-text-primary focus:border-primary focus:outline-none transition-smooth resize-none"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 3: Emergency Contact */}
            {currentStep === 3 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div>
                  <h3 className="font-heading text-xl font-bold text-text-primary mb-4">
                    Emergency Contact
                  </h3>
                  <div className="grid gap-4">
                    <Input
                      type="text"
                      placeholder="Emergency Contact Name"
                      value={formData.emergencyContact}
                      onChange={(e) => handleInputChange('emergencyContact', e.target.value)}
                      required
                    />
                    <Input
                      type="tel"
                      placeholder="Emergency Contact Phone"
                      value={formData.emergencyPhone}
                      onChange={(e) => handleInputChange('emergencyPhone', e.target.value)}
                      required
                    />
                  </div>
                </div>

                {/* Terms and Conditions */}
                <div className="glassmorphism p-4 rounded-xl">
                  <h4 className="font-body-medium text-text-primary mb-2">
                    Terms & Conditions
                  </h4>
                  <div className="space-y-2 text-sm text-text-secondary">
                    <p>• Classes must be cancelled at least 2 hours in advance</p>
                    <p>• First-time visitors receive a complimentary trial session</p>
                    <p>• Please arrive 10 minutes early for your first class</p>
                    <p>• Bring a water bottle and towel</p>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8 pt-6 border-t border-border">
              <Button
                type="button"
                variant="ghost"
                onClick={currentStep === 1 ? onClose : prevStep}
                className="border border-border hover:border-primary transition-smooth"
                iconName={currentStep === 1 ? "X" : "ChevronLeft"}
                iconPosition="left"
              >
                {currentStep === 1 ? 'Cancel' : 'Previous'}
              </Button>

              {currentStep < 3 ? (
                <Button
                  type="button"
                  variant="primary"
                  onClick={nextStep}
                  disabled={!isStepValid()}
                  className="glow-primary hover:glow-primary-strong transition-smooth"
                  iconName="ChevronRight"
                  iconPosition="right"
                >
                  Next Step
                </Button>
              ) : (
                <Button
                  type="submit"
                  variant="primary"
                  disabled={!isStepValid() || isSubmitting}
                  loading={isSubmitting}
                  className="glow-primary hover:glow-primary-strong transition-smooth"
                  iconName="Calendar"
                  iconPosition="left"
                >
                  {isSubmitting ? 'Booking...' : 'Book Class'}
                </Button>
              )}
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default BookingModal;