import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Icon from '../../../components/AppIcon';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    inquiryType: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const inquiryTypes = [
    { value: '', label: 'Select inquiry type' },
    { value: 'membership', label: 'Membership Information' },
    { value: 'personal-training', label: 'Personal Training' },
    { value: 'group-classes', label: 'Group Classes' },
    { value: 'facilities', label: 'Facilities & Equipment' },
    { value: 'general', label: 'General Inquiry' }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\+?[\d\s\-\(\)]{10,}$/.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    if (!formData.inquiryType) {
      newErrors.inquiryType = 'Please select an inquiry type';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.length < 10) {
      newErrors.message = 'Message must be at least 10 characters long';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      setSubmitStatus('success');
      setFormData({
        name: '',
        email: '',
        phone: '',
        inquiryType: '',
        message: ''
      });
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus(null), 5000);
    }
  };

  const messageLength = formData.message.length;
  const maxLength = 500;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glassmorphism p-6 lg:p-8 rounded-2xl"
    >
      <div className="mb-6">
        <h2 className="font-heading text-2xl lg:text-3xl font-bold text-text-primary mb-2">
          Get In Touch
        </h2>
        <p className="text-text-secondary font-body">
          Ready to start your fitness journey? Send us a message and we'll get back to you within 24 hours.
        </p>
      </div>

      {submitStatus && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className={`mb-6 p-4 rounded-lg flex items-center space-x-3 ${
            submitStatus === 'success' ?'bg-success/10 border border-success/20 text-success' :'bg-error/10 border border-error/20 text-error'
          }`}
        >
          <Icon 
            name={submitStatus === 'success' ? 'CheckCircle' : 'AlertCircle'} 
            size={20} 
          />
          <span className="font-body-medium">
            {submitStatus === 'success' ?'Message sent successfully! We\'ll get back to you soon.' :'Failed to send message. Please try again or call us directly.'}
          </span>
        </motion.div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <label className="block text-text-primary font-body-medium mb-2">
              Full Name *
            </label>
            <Input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Enter your full name"
              className={`transition-smooth ${errors.name ? 'border-error' : 'focus:border-primary'}`}
            />
            {errors.name && (
              <p className="mt-1 text-error text-sm font-body flex items-center space-x-1">
                <Icon name="AlertCircle" size={14} />
                <span>{errors.name}</span>
              </p>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <label className="block text-text-primary font-body-medium mb-2">
              Email Address *
            </label>
            <Input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="Enter your email address"
              className={`transition-smooth ${errors.email ? 'border-error' : 'focus:border-primary'}`}
            />
            {errors.email && (
              <p className="mt-1 text-error text-sm font-body flex items-center space-x-1">
                <Icon name="AlertCircle" size={14} />
                <span>{errors.email}</span>
              </p>
            )}
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <label className="block text-text-primary font-body-medium mb-2">
              Phone Number *
            </label>
            <Input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              placeholder="Enter your phone number"
              className={`transition-smooth ${errors.phone ? 'border-error' : 'focus:border-primary'}`}
            />
            {errors.phone && (
              <p className="mt-1 text-error text-sm font-body flex items-center space-x-1">
                <Icon name="AlertCircle" size={14} />
                <span>{errors.phone}</span>
              </p>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <label className="block text-text-primary font-body-medium mb-2">
              Inquiry Type *
            </label>
            <select
              name="inquiryType"
              value={formData.inquiryType}
              onChange={handleInputChange}
              className={`w-full px-4 py-3 bg-surface border rounded-lg text-text-primary font-body transition-smooth focus:outline-none focus:ring-2 focus:ring-primary/20 ${
                errors.inquiryType ? 'border-error' : 'border-border focus:border-primary'
              }`}
            >
              {inquiryTypes.map(type => (
                <option key={type.value} value={type.value} className="bg-surface text-text-primary">
                  {type.label}
                </option>
              ))}
            </select>
            {errors.inquiryType && (
              <p className="mt-1 text-error text-sm font-body flex items-center space-x-1">
                <Icon name="AlertCircle" size={14} />
                <span>{errors.inquiryType}</span>
              </p>
            )}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <label className="block text-text-primary font-body-medium mb-2">
            Message *
          </label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleInputChange}
            placeholder="Tell us about your fitness goals, questions, or how we can help you..."
            rows={5}
            maxLength={maxLength}
            className={`w-full px-4 py-3 bg-surface border rounded-lg text-text-primary font-body transition-smooth focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none ${
              errors.message ? 'border-error' : 'border-border focus:border-primary'
            }`}
          />
          <div className="flex justify-between items-center mt-2">
            {errors.message ? (
              <p className="text-error text-sm font-body flex items-center space-x-1">
                <Icon name="AlertCircle" size={14} />
                <span>{errors.message}</span>
              </p>
            ) : (
              <div />
            )}
            <span className={`text-sm font-body ${
              messageLength > maxLength * 0.9 ? 'text-warning' : 'text-text-secondary'
            }`}>
              {messageLength}/{maxLength}
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <Button
            type="submit"
            variant="primary"
            disabled={isSubmitting}
            loading={isSubmitting}
            className="w-full glow-primary hover:glow-primary-strong transition-smooth"
            iconName={isSubmitting ? undefined : "Send"}
            iconPosition="right"
          >
            {isSubmitting ? 'Sending Message...' : 'Send Message'}
          </Button>
        </motion.div>
      </form>
    </motion.div>
  );
};

export default ContactForm;