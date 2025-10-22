import React from 'react';
import { motion } from 'framer-motion';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TrainerSpotlight = ({ trainers, onViewTrainer }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6 }
    }
  };

  return (
    <section className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="font-heading text-4xl sm:text-5xl font-bold text-text-primary mb-6">
            Meet Your Trainers
          </h2>
          <p className="text-lg text-text-secondary font-body-light max-w-3xl mx-auto">
            Our certified trainers are passionate about helping you achieve your fitness goals with personalized guidance and expertise.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {trainers.map((trainer, index) => (
            <motion.div
              key={trainer.id}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="glassmorphism p-6 rounded-xl hover:border-primary/30 transition-smooth group cursor-pointer"
              onClick={() => onViewTrainer(trainer)}
            >
              {/* Trainer Image */}
              <div className="relative mb-6">
                <motion.div
                  whileHover={{ scale: 1.05, rotate: 2 }}
                  transition={{ duration: 0.3 }}
                  className="w-32 h-32 mx-auto rounded-full overflow-hidden border-4 border-primary/20 group-hover:border-primary/50 transition-smooth"
                >
                  <Image
                    src={trainer.image}
                    alt={trainer.name}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
                
                {/* Status Badge */}
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-success rounded-full border-2 border-background flex items-center justify-center">
                  <div className="w-2 h-2 bg-success-foreground rounded-full animate-pulse" />
                </div>
              </div>

              {/* Trainer Info */}
              <div className="text-center space-y-4">
                <div>
                  <h3 className="font-heading text-xl font-bold text-text-primary mb-1">
                    {trainer.name}
                  </h3>
                  <p className="text-primary font-body-medium">
                    {trainer.specialization}
                  </p>
                </div>

                {/* Experience & Certifications */}
                <div className="space-y-2">
                  <div className="flex items-center justify-center space-x-2 text-sm text-text-secondary">
                    <Icon name="Award" size={16} />
                    <span>{trainer.experience} years experience</span>
                  </div>
                  <div className="flex items-center justify-center space-x-2 text-sm text-text-secondary">
                    <Icon name="Star" size={16} />
                    <span>{trainer.rating} rating ({trainer.reviews} reviews)</span>
                  </div>
                </div>

                {/* Certifications */}
                <div className="flex flex-wrap justify-center gap-2">
                  {trainer.certifications.slice(0, 2).map((cert, certIndex) => (
                    <span
                      key={certIndex}
                      className="px-2 py-1 bg-surface rounded-full text-xs text-text-secondary font-body-normal"
                    >
                      {cert}
                    </span>
                  ))}
                  {trainer.certifications.length > 2 && (
                    <span className="px-2 py-1 bg-surface rounded-full text-xs text-text-secondary font-body-normal">
                      +{trainer.certifications.length - 2} more
                    </span>
                  )}
                </div>

                {/* Bio Preview */}
                <p className="text-text-secondary font-body-light text-sm line-clamp-3">
                  {trainer.bio}
                </p>

                {/* Specialties */}
                <div className="flex flex-wrap justify-center gap-1">
                  {trainer.specialties.slice(0, 3).map((specialty, specialtyIndex) => (
                    <span
                      key={specialtyIndex}
                      className="px-2 py-1 bg-primary/10 text-primary rounded-full text-xs font-body-medium"
                    >
                      {specialty}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-2 pt-4">
                  <Button
                    variant="primary"
                    onClick={(e) => {
                      e.stopPropagation();
                      onViewTrainer(trainer);
                    }}
                    className="flex-1 glow-primary hover:glow-primary-strong transition-smooth hover:scale-105"
                    iconName="User"
                    iconPosition="left"
                    size="sm"
                  >
                    View Profile
                  </Button>
                  <Button
                    variant="ghost"
                    onClick={(e) => {
                      e.stopPropagation();
                      // Handle book session
                    }}
                    className="flex-1 border border-border hover:border-primary transition-smooth"
                    iconName="Calendar"
                    iconPosition="left"
                    size="sm"
                  >
                    Book Session
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View All Trainers CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-center mt-12"
        >
          <Button
            variant="ghost"
            onClick={() => window.location.href = '/trainer-profiles-page'}
            className="border border-border hover:border-primary transition-smooth"
            iconName="ArrowRight"
            iconPosition="right"
            size="lg"
          >
            View All Trainers
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default TrainerSpotlight;