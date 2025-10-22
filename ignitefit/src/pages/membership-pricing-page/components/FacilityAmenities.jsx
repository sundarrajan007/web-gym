import React from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';

const FacilityAmenities = () => {
  const amenities = [
    {
      icon: "Dumbbell",
      title: "Premium Equipment",
      description: "State-of-the-art machines and free weights from top brands"
    },
    {
      icon: "Users",
      title: "Group Classes",
      description: "Over 50 weekly classes including yoga, HIIT, and spin"
    },
    {
      icon: "Heart",
      title: "Cardio Zone",
      description: "Extensive cardio area with TVs and entertainment systems"
    },
    {
      icon: "Zap",
      title: "Personal Training",
      description: "Certified trainers for one-on-one and small group sessions"
    },
    {
      icon: "Droplets",
      title: "Spa & Sauna",
      description: "Relaxation facilities including steam room and massage"
    },
    {
      icon: "Coffee",
      title: "Juice Bar",
      description: "Fresh smoothies, protein shakes, and healthy snacks"
    },
    {
      icon: "Car",
      title: "Free Parking",
      description: "Ample parking space available 24/7 for all members"
    },
    {
      icon: "Wifi",
      title: "Free WiFi",
      description: "High-speed internet throughout the entire facility"
    },
    {
      icon: "Shield",
      title: "Secure Lockers",
      description: "Day-use and rental lockers with advanced security systems"
    }
  ];

  return (
    <section className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-heading text-3xl lg:text-4xl font-bold text-text-primary mb-4">
            World-Class Facilities
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Experience the best amenities designed to support your fitness journey and enhance your workout experience.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {amenities.map((amenity, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="glassmorphism rounded-xl p-6 text-center group hover:border-primary/50 transition-all duration-300"
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ duration: 0.3 }}
                className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center shadow-glow group-hover:shadow-glow-strong transition-all duration-300"
              >
                <Icon 
                  name={amenity.icon} 
                  size={28} 
                  className="text-white" 
                  strokeWidth={2}
                />
              </motion.div>
              
              <h3 className="font-body-medium text-text-primary text-lg mb-2 group-hover:text-primary transition-colors duration-300">
                {amenity.title}
              </h3>
              
              <p className="text-text-secondary text-sm leading-relaxed">
                {amenity.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Trust Signals */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-8"
        >
          <div className="text-center">
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              viewport={{ once: true }}
              className="text-3xl lg:text-4xl font-data font-bold text-primary mb-2"
            >
              5000+
            </motion.div>
            <p className="text-text-secondary text-sm">Happy Members</p>
          </div>
          
          <div className="text-center">
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              viewport={{ once: true }}
              className="text-3xl lg:text-4xl font-data font-bold text-primary mb-2"
            >
              15+
            </motion.div>
            <p className="text-text-secondary text-sm">Years Experience</p>
          </div>
          
          <div className="text-center">
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.7 }}
              viewport={{ once: true }}
              className="text-3xl lg:text-4xl font-data font-bold text-primary mb-2"
            >
              50+
            </motion.div>
            <p className="text-text-secondary text-sm">Weekly Classes</p>
          </div>
          
          <div className="text-center">
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              viewport={{ once: true }}
              className="text-3xl lg:text-4xl font-data font-bold text-primary mb-2"
            >
              24/7
            </motion.div>
            <p className="text-text-secondary text-sm">Access Available</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FacilityAmenities;