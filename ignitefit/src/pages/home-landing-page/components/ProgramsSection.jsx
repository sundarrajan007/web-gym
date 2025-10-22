import React, { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const ProgramsSection = () => {
  const [hoveredCard, setHoveredCard] = useState(null);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, threshold: 0.1 });

  const programs = [
    {
      id: 1,
      title: "Weightlifting",
      description: "Build strength and muscle mass with our comprehensive weightlifting programs designed for all skill levels.",
      icon: "Dumbbell",
      image: "https://images.pexels.com/photos/1552106/pexels-photo-1552106.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      features: ["Free Weights", "Olympic Lifting", "Powerlifting", "Strength Training"],
      color: "from-primary to-orange-600"
    },
    {
      id: 2,
      title: "Cardio",
      description: "Boost your cardiovascular health and endurance with our high-energy cardio workouts and equipment.",
      icon: "Heart",
      image: "https://images.pexels.com/photos/416778/pexels-photo-416778.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      features: ["Treadmills", "Cycling", "HIIT Cardio", "Endurance Training"],
      color: "from-red-500 to-primary"
    },
    {
      id: 3,
      title: "Yoga",
      description: "Find balance and flexibility through our peaceful yoga sessions led by certified instructors.",
      icon: "Flower2",
      image: "https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      features: ["Hatha Yoga", "Vinyasa Flow", "Meditation", "Flexibility Training"],
      color: "from-green-500 to-accent"
    },
    {
      id: 4,
      title: "HIIT",
      description: "Maximize your workout efficiency with High-Intensity Interval Training for rapid results.",
      icon: "Zap",
      image: "https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      features: ["Circuit Training", "Metabolic Workouts", "Fat Burning", "Quick Sessions"],
      color: "from-accent to-yellow-500"
    }
  ];

  const handleProgramClick = (programId) => {
    window.location.href = '/program-details-page';
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <section id="programs" ref={sectionRef} className="py-20 lg:py-32 bg-gradient-to-b from-background to-gray-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-text-primary mb-6">
            OUR
            <span className="block text-transparent bg-gradient-to-r from-primary to-accent bg-clip-text">
              PROGRAMS
            </span>
          </h2>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto font-body-light leading-relaxed">
            Discover our comprehensive fitness programs designed to help you achieve your goals, whether you're a beginner or an experienced athlete.
          </p>
        </motion.div>

        {/* Programs Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {programs.map((program, index) => (
            <motion.div
              key={program.id}
              variants={cardVariants}
              whileHover={{ 
                scale: 1.05,
                rotateY: 5,
                z: 50
              }}
              onHoverStart={() => setHoveredCard(program.id)}
              onHoverEnd={() => setHoveredCard(null)}
              onClick={() => handleProgramClick(program.id)}
              className="group cursor-pointer perspective-1000"
            >
              <div className={`relative glassmorphism rounded-2xl overflow-hidden transition-all duration-500 hover:glow-primary ${
                hoveredCard === program.id ? 'shadow-glow-strong' : ''
              }`}>
                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${program.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
                
                {/* Program Image */}
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={program.image}
                    alt={`${program.title} training session`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                  
                  {/* Icon Overlay */}
                  <div className="absolute top-4 right-4">
                    <motion.div
                      whileHover={{ rotate: 360, scale: 1.2 }}
                      transition={{ duration: 0.5 }}
                      className={`w-12 h-12 bg-gradient-to-br ${program.color} rounded-full flex items-center justify-center shadow-glow`}
                    >
                      <Icon name={program.icon} size={24} color="#FFFFFF" strokeWidth={2.5} />
                    </motion.div>
                  </div>
                </div>

                {/* Program Content */}
                <div className="p-6 space-y-4">
                  <h3 className="font-heading text-2xl font-bold text-text-primary group-hover:text-primary transition-colors duration-300">
                    {program.title}
                  </h3>
                  
                  <p className="text-text-secondary font-body-light leading-relaxed group-hover:text-text-primary transition-colors duration-300">
                    {program.description}
                  </p>

                  {/* Features List */}
                  <div className="space-y-2">
                    {program.features.map((feature, featureIndex) => (
                      <motion.div
                        key={featureIndex}
                        initial={{ opacity: 0, x: -20 }}
                        animate={hoveredCard === program.id ? { opacity: 1, x: 0 } : { opacity: 0.7, x: 0 }}
                        transition={{ duration: 0.3, delay: featureIndex * 0.1 }}
                        className="flex items-center space-x-2"
                      >
                        <Icon 
                          name="Check" 
                          size={16} 
                          className={`text-primary transition-colors duration-300 ${
                            hoveredCard === program.id ? 'text-accent' : ''
                          }`}
                        />
                        <span className="text-sm text-text-secondary group-hover:text-text-primary transition-colors duration-300">
                          {feature}
                        </span>
                      </motion.div>
                    ))}
                  </div>

                  {/* Action Button */}
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="pt-4"
                  >
                    <div className="flex items-center justify-between text-primary group-hover:text-accent transition-colors duration-300">
                      <span className="font-body-semibold">Learn More</span>
                      <motion.div
                        animate={hoveredCard === program.id ? { x: 5 } : { x: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <Icon name="ArrowRight" size={20} />
                      </motion.div>
                    </div>
                  </motion.div>
                </div>

                {/* Hover Border Effect */}
                <div className={`absolute inset-0 border-2 border-transparent group-hover:border-primary/50 rounded-2xl transition-all duration-500 ${
                  hoveredCard === program.id ? 'border-primary' : ''
                }`} />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
          className="text-center mt-16"
        >
          <p className="text-text-secondary font-body-light mb-6">
            Ready to start your fitness journey with us?
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.location.href = '/program-details-page'}
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-primary to-accent text-white px-8 py-4 rounded-full font-body-semibold glow-primary hover:glow-primary-strong transition-all duration-300"
          >
            <span>View All Programs</span>
            <Icon name="ArrowRight" size={20} />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default ProgramsSection;