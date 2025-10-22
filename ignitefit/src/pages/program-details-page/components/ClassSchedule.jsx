import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ClassSchedule = ({ program, onBookClass }) => {
  const [selectedDay, setSelectedDay] = useState('Monday');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 }
    }
  };

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const selectedSchedule = program.schedule[selectedDay] || [];

  return (
    <section className="py-16 lg:py-24 bg-surface/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="font-heading text-4xl sm:text-5xl font-bold text-text-primary mb-6">
            Class Schedule
          </h2>
          <p className="text-lg text-text-secondary font-body-light max-w-3xl mx-auto">
            Choose from our flexible schedule designed to fit your lifestyle. All classes are led by certified trainers.
          </p>
        </motion.div>

        {/* Day Selector */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {days.map((day) => (
            <motion.button
              key={day}
              variants={itemVariants}
              onClick={() => setSelectedDay(day)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-4 py-2 rounded-lg font-body-medium transition-smooth ${
                selectedDay === day
                  ? 'bg-primary text-primary-foreground glow-primary'
                  : 'glassmorphism text-text-secondary hover:text-text-primary hover:border-primary/30'
              }`}
            >
              {day}
            </motion.button>
          ))}
        </motion.div>

        {/* Schedule Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid gap-4 md:gap-6"
        >
          {selectedSchedule.length > 0 ? (
            selectedSchedule.map((classItem, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.02 }}
                className="glassmorphism p-6 rounded-xl hover:border-primary/30 transition-smooth group"
              >
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                  {/* Class Info */}
                  <div className="flex-1 space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                      <h3 className="font-heading text-xl font-bold text-text-primary">
                        {classItem.name}
                      </h3>
                      <div className="flex items-center space-x-4 text-sm text-text-secondary">
                        <div className="flex items-center space-x-1">
                          <Icon name="Clock" size={16} />
                          <span>{classItem.time}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Icon name="MapPin" size={16} />
                          <span>{classItem.location}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Icon name="Users" size={16} />
                          <span>{classItem.capacity} spots</span>
                        </div>
                      </div>
                    </div>

                    {/* Trainer Info */}
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-full overflow-hidden">
                        <img
                          src={classItem.trainer.image}
                          alt={classItem.trainer.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <p className="font-body-medium text-text-primary">
                          {classItem.trainer.name}
                        </p>
                        <p className="text-sm text-text-secondary">
                          {classItem.trainer.specialization}
                        </p>
                      </div>
                    </div>

                    {/* Class Level */}
                    <div className="flex items-center space-x-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-body-medium ${
                        classItem.level === 'Beginner' ?'bg-success/20 text-success'
                          : classItem.level === 'Intermediate' ?'bg-warning/20 text-warning' :'bg-error/20 text-error'
                      }`}>
                        {classItem.level}
                      </span>
                      <span className="text-sm text-text-secondary">
                        {classItem.duration} minutes
                      </span>
                    </div>
                  </div>

                  {/* Booking Section */}
                  <div className="flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
                    <div className="text-center lg:text-right">
                      <div className="text-2xl font-heading font-bold text-primary">
                        ${classItem.price}
                      </div>
                      <div className="text-sm text-text-secondary">
                        per session
                      </div>
                    </div>
                    <Button
                      variant="primary"
                      onClick={() => onBookClass(classItem)}
                      className="glow-primary hover:glow-primary-strong transition-smooth hover:scale-105"
                      iconName="Calendar"
                      iconPosition="left"
                      size="sm"
                    >
                      Book Now
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))
          ) : (
            <motion.div
              variants={itemVariants}
              className="text-center py-12 glassmorphism rounded-xl"
            >
              <Icon name="Calendar" size={48} className="text-text-secondary mx-auto mb-4" />
              <h3 className="font-heading text-xl font-bold text-text-primary mb-2">
                No Classes Scheduled
              </h3>
              <p className="text-text-secondary font-body-light">
                Check back later or contact us for private sessions.
              </p>
            </motion.div>
          )}
        </motion.div>

        {/* Schedule Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <div className="glassmorphism p-6 rounded-xl max-w-2xl mx-auto">
            <div className="flex items-center justify-center space-x-2 mb-3">
              <Icon name="Info" size={20} className="text-primary" />
              <h4 className="font-body-medium text-text-primary">
                Booking Information
              </h4>
            </div>
            <p className="text-text-secondary font-body-light text-sm">
              Classes can be booked up to 7 days in advance. Cancellations must be made at least 2 hours before class time. 
              First-time visitors get a complimentary trial session.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ClassSchedule;