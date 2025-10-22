import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const TrainerCard = ({ trainer, onViewProfile, onBookSession }) => {
  const [isHovered, setIsHovered] = useState(false);

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <motion.div
        key={index}
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: index * 0.1, duration: 0.3 }}
      >
        <Icon
          name="Star"
          size={16}
          className={`${
            index < Math.floor(rating)
              ? 'text-accent fill-current'
              : index < rating
              ? 'text-accent fill-current opacity-50' :'text-text-secondary'
          }`}
        />
      </motion.div>
    ));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ scale: 1.05 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className={`glassmorphism rounded-xl p-6 transition-all duration-500 ease-in-out cursor-pointer ${
        isHovered ? 'border-primary shadow-glow-strong' : 'border-border'
      }`}
      onClick={() => onViewProfile(trainer)}
    >
      {/* Profile Image */}
      <div className="relative mb-4 flex justify-center">
        <motion.div
          animate={{
            rotate: isHovered ? 360 : 0,
            scale: isHovered ? 1.1 : 1
          }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className="relative"
        >
          <div className={`w-24 h-24 rounded-full overflow-hidden border-4 transition-all duration-500 ${
            isHovered ? 'border-primary shadow-glow' : 'border-border'
          }`}>
            <Image
              src={trainer.image}
              alt={trainer.name}
              className="w-full h-full object-cover"
            />
          </div>
          
          {/* Availability Indicator */}
          <div className={`absolute -bottom-1 -right-1 w-6 h-6 rounded-full border-2 border-background flex items-center justify-center ${
            trainer.isAvailable ? 'bg-success' : 'bg-error'
          }`}>
            <div className="w-2 h-2 bg-white rounded-full" />
          </div>
        </motion.div>
      </div>

      {/* Trainer Info */}
      <div className="text-center mb-4">
        <h3 className="font-heading text-xl font-bold text-text-primary mb-1">
          {trainer.name}
        </h3>
        <p className="text-text-secondary text-sm font-body-normal mb-2">
          {trainer.title}
        </p>
        
        {/* Rating */}
        <div className="flex items-center justify-center space-x-1 mb-2">
          {renderStars(trainer.rating)}
          <span className="text-text-secondary text-sm ml-2">
            ({trainer.reviewCount})
          </span>
        </div>

        {/* Experience */}
        <div className="flex items-center justify-center space-x-1 text-text-secondary text-sm">
          <Icon name="Award" size={14} />
          <span>{trainer.experience} years experience</span>
        </div>
      </div>

      {/* Specializations */}
      <div className="mb-4">
        <div className="flex flex-wrap gap-2 justify-center">
          {trainer.specializations.slice(0, 3).map((spec, index) => (
            <motion.span
              key={spec}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1, duration: 0.3 }}
              className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full border border-primary/20"
            >
              {spec}
            </motion.span>
          ))}
          {trainer.specializations.length > 3 && (
            <span className="px-2 py-1 bg-surface text-text-secondary text-xs rounded-full">
              +{trainer.specializations.length - 3}
            </span>
          )}
        </div>
      </div>

      {/* Certifications */}
      <div className="mb-4">
        <div className="flex items-center justify-center space-x-2 text-text-secondary text-sm">
          <Icon name="Shield" size={14} />
          <span>{trainer.certifications.length} Certifications</span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-2">
        <Button
          variant="primary"
          onClick={(e) => {
            e.stopPropagation();
            onBookSession(trainer);
          }}
          className="w-full glow-primary hover:glow-primary-strong transition-smooth"
          iconName="Calendar"
          iconPosition="left"
        >
          Book Session
        </Button>
        
        <Button
          variant="ghost"
          onClick={(e) => {
            e.stopPropagation();
            onViewProfile(trainer);
          }}
          className="w-full text-text-secondary hover:text-primary border border-border hover:border-primary transition-smooth"
          iconName="User"
          iconPosition="left"
        >
          View Profile
        </Button>
      </div>

      {/* Quick Info on Hover */}
      <motion.div
        initial={{ opacity: 0, height: 0 }}
        animate={{ 
          opacity: isHovered ? 1 : 0, 
          height: isHovered ? 'auto' : 0 
        }}
        transition={{ duration: 0.3 }}
        className="overflow-hidden mt-4 pt-4 border-t border-border"
      >
        <div className="grid grid-cols-2 gap-4 text-center">
          <div>
            <p className="text-text-secondary text-xs">Sessions</p>
            <p className="text-text-primary font-body-medium">{trainer.totalSessions}</p>
          </div>
          <div>
            <p className="text-text-secondary text-xs">Rate</p>
            <p className="text-primary font-body-medium">${trainer.hourlyRate}/hr</p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default TrainerCard;