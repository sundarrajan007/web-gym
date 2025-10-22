import React, { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const TrainersSection = () => {
  const [hoveredTrainer, setHoveredTrainer] = useState(null);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, threshold: 0.1 });

  const trainers = [
    {
      id: 1,
      name: "Srinevash",
      specialty: "Strength & Conditioning", 
      experience: "8 Years",
      image: "/assets/images/no_image.png",
      certifications: ["NASM-CPT", "CSCS", "Nutrition Specialist"],
      bio: "Specializes in functional strength training and athletic performance enhancement.",
      socialMedia: {
        instagram: "@srinevashfitness",
        linkedin: "srinevash-trainer"
      }
    },
    {
      id: 2,
      name: "Kamalesh",
      specialty: "HIIT & Cardio",
      experience: "6 Years", 
      image: "/assets/images/no_image.png",
      certifications: ["ACE-CPT", "HIIT Specialist", "Group Fitness"],
      bio: "Expert in high-intensity training and cardiovascular conditioning programs.",
      socialMedia: {
        instagram: "@kamaleshiit",
        linkedin: "kamalesh-fitness"
      }
    },
    {
      id: 3,
      name: "Vishnu",
      specialty: "Yoga & Flexibility",
      experience: "10 Years",
      image: "/assets/images/no_image.png", 
      certifications: ["RYT-500", "Yin Yoga", "Meditation Teacher"],
      bio: "Dedicated to helping clients find balance through mindful movement and flexibility.",
      socialMedia: {
        instagram: "@vishnuyoga",
        linkedin: "vishnu-yoga"
      }
    },
    {
      id: 4,
      name: "Sundar",
      specialty: "Powerlifting",
      experience: "12 Years",
      image: "/assets/images/no_image.png",
      certifications: ["USAPL Coach", "Starting Strength", "Mobility Specialist"],
      bio: "Former competitive powerlifter focused on proper form and progressive strength building.",
      socialMedia: {
        instagram: "@sundarlifts",
        linkedin: "sundar-powerlifting"
      }
    }
  ];

  const handleTrainerClick = (trainerId) => {
    window.location.href = '/trainer-profiles-page';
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

  const trainerVariants = {
    hidden: { opacity: 0, y: 50, rotateY: -15 },
    visible: {
      opacity: 1,
      y: 0,
      rotateY: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  return (
    <section ref={sectionRef} className="py-20 lg:py-32 bg-gradient-to-b from-gray-900/50 to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-text-primary mb-6">
            MEET OUR
            <span className="block text-transparent bg-gradient-to-r from-primary to-accent bg-clip-text">
              TRAINERS
            </span>
          </h2>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto font-body-light leading-relaxed">
            Our certified fitness professionals are here to guide you every step of the way on your fitness journey.
          </p>
        </motion.div>

        {/* Trainers Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {trainers.map((trainer, index) => (
            <motion.div
              key={trainer.id}
              variants={trainerVariants}
              whileHover={{ 
                scale: 1.05,
                rotateY: 5,
                z: 50
              }}
              onHoverStart={() => setHoveredTrainer(trainer.id)}
              onHoverEnd={() => setHoveredTrainer(null)}
              onClick={() => handleTrainerClick(trainer.id)}
              className="group cursor-pointer perspective-1000"
            >
              <div className={`glassmorphism rounded-2xl overflow-hidden transition-all duration-500 hover:glow-primary ${
                hoveredTrainer === trainer.id ? 'shadow-glow-strong' : ''
              }`}>
                {/* Trainer Image */}
                <div className="relative overflow-hidden">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 2 }}
                    transition={{ duration: 0.5 }}
                    className="relative"
                  >
                    <Image
                      src={trainer.image}
                      alt={`${trainer.name} - ${trainer.specialty} trainer`}
                      className="w-full h-64 object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
                  </motion.div>

                  {/* Floating Badge */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    animate={hoveredTrainer === trainer.id ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
                    transition={{ duration: 0.3 }}
                    className="absolute top-4 left-4 bg-gradient-to-r from-primary to-accent text-white px-3 py-1 rounded-full text-xs font-body-semibold"
                  >
                    {trainer.experience}
                  </motion.div>

                  {/* Social Media Icons */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={hoveredTrainer === trainer.id ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ duration: 0.3, delay: 0.1 }}
                    className="absolute top-4 right-4 flex space-x-2"
                  >
                    <motion.div
                      whileHover={{ scale: 1.2, rotate: 15 }}
                      className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-primary/80 transition-colors duration-300"
                    >
                      <Icon name="Instagram" size={16} color="#FFFFFF" />
                    </motion.div>
                    <motion.div
                      whileHover={{ scale: 1.2, rotate: -15 }}
                      className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-primary/80 transition-colors duration-300"
                    >
                      <Icon name="Linkedin" size={16} color="#FFFFFF" />
                    </motion.div>
                  </motion.div>
                </div>

                {/* Trainer Info */}
                <div className="p-6 space-y-4">
                  <div className="text-center">
                    <h3 className="font-heading text-xl font-bold text-text-primary group-hover:text-primary transition-colors duration-300">
                      {trainer.name}
                    </h3>
                    <p className="text-accent font-body-medium">
                      {trainer.specialty}
                    </p>
                  </div>

                  <p className="text-text-secondary font-body-light text-sm leading-relaxed group-hover:text-text-primary transition-colors duration-300">
                    {trainer.bio}
                  </p>

                  {/* Certifications */}
                  <div className="space-y-2">
                    <h4 className="text-text-primary font-body-semibold text-sm">Certifications:</h4>
                    <div className="flex flex-wrap gap-2">
                      {trainer.certifications.map((cert, certIndex) => (
                        <motion.span
                          key={certIndex}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={hoveredTrainer === trainer.id ? { opacity: 1, scale: 1 } : { opacity: 0.8, scale: 0.9 }}
                          transition={{ duration: 0.3, delay: certIndex * 0.1 }}
                          className="bg-primary/20 text-primary px-2 py-1 rounded-full text-xs font-body-medium border border-primary/30"
                        >
                          {cert}
                        </motion.span>
                      ))}
                    </div>
                  </div>

                  {/* Contact Button */}
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="pt-4"
                  >
                    <div className="flex items-center justify-between text-primary group-hover:text-accent transition-colors duration-300">
                      <span className="font-body-semibold">View Profile</span>
                      <motion.div
                        animate={hoveredTrainer === trainer.id ? { x: 5, rotate: 45 } : { x: 0, rotate: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <Icon name="ArrowUpRight" size={20} />
                      </motion.div>
                    </div>
                  </motion.div>
                </div>

                {/* Hover Border Effect */}
                <div className={`absolute inset-0 border-2 border-transparent group-hover:border-primary/50 rounded-2xl transition-all duration-500 ${
                  hoveredTrainer === trainer.id ? 'border-primary' : ''
                }`} />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 1, ease: "easeOut" }}
          className="text-center mt-16"
        >
          <p className="text-text-secondary font-body-light mb-6">
            Want to work with one of our expert trainers?
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.location.href = '/trainer-profiles-page'}
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-primary to-accent text-white px-8 py-4 rounded-full font-body-semibold glow-primary hover:glow-primary-strong transition-all duration-300"
          >
            <span>Meet All Trainers</span>
            <Icon name="Users" size={20} />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default TrainersSection;