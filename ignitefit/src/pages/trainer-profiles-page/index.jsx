import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import NavigationBar from '../../components/ui/NavigationBar';
import BreadcrumbTrail from '../../components/ui/BreadcrumbTrail';
import TrainerCard from './components/TrainerCard';
import FilterChips from './components/FilterChips';
import SearchBar from './components/SearchBar';
import TrainerModal from './components/TrainerModal';
import BookingModal from './components/BookingModal';
import Icon from '../../components/AppIcon';

const TrainerProfilesPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilters, setActiveFilters] = useState([]);
  const [selectedTrainer, setSelectedTrainer] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [bookingTrainer, setBookingTrainer] = useState(null);

  // Mock trainers data
  const trainers = [
    {
      id: 1,
      name: "Srinevash",
      title: "Certified Personal Trainer & Nutritionist",
      image: "/assets/images/no_image.png",
      rating: 4.9,
      reviewCount: 127,
      experience: 8,
      hourlyRate: 7055,
      totalSessions: 1250,
      isAvailable: true,
      specializations: ["Personal Training", "Nutrition Coaching", "Weight Loss", "Strength Training"],
      certifications: [
        "NASM Certified Personal Trainer",
        "Precision Nutrition Level 1",
        "TRX Suspension Training",
        "Corrective Exercise Specialist"
      ],
      biography: `Srinevash is a dedicated fitness professional with over 8 years of experience helping clients achieve their health and wellness goals. She specializes in creating personalized workout programs that combine strength training with proper nutrition guidance.\n\nHer approach focuses on sustainable lifestyle changes rather than quick fixes, ensuring long-term success for her clients. Srinevash has helped hundreds of individuals transform their bodies and minds through her comprehensive training methodology.`
    },
    {
      id: 2,
      name: "Kamalesh",
      title: "Strength & Conditioning Coach",
      image: "/assets/images/no_image.png",
      rating: 4.8,
      reviewCount: 89,
      experience: 6,
      hourlyRate: 6225,
      totalSessions: 890,
      isAvailable: true,
      specializations: ["Strength Training", "HIIT", "Athletic Performance", "Powerlifting"],
      certifications: [
        "CSCS Certified Strength & Conditioning Specialist",
        "USA Powerlifting Level 1",
        "Functional Movement Screen",
        "Olympic Weightlifting Certification"
      ],
      biography: `Kamalesh brings high-energy training sessions focused on building strength, power, and athletic performance. With a background in competitive powerlifting, he understands the mechanics of proper form and progressive overload.\n\nHis training philosophy centers around functional movements that translate to real-world strength and improved quality of life. Kamalesh has worked with athletes from various sports as well as everyday individuals looking to get stronger.`
    },
    {
      id: 3,
      name: "Vishnu",
      title: "Yoga Instructor & Mindfulness Coach",
      image: "/assets/images/no_image.png",
      rating: 4.9,
      reviewCount: 156,
      experience: 10,
      hourlyRate: 5395,
      totalSessions: 1680,
      isAvailable: false,
      specializations: ["Yoga", "Mindfulness", "Flexibility", "Stress Management"],
      certifications: [
        "RYT-500 Registered Yoga Teacher",
        "Mindfulness-Based Stress Reduction",
        "Yin Yoga Certification",
        "Meditation Teacher Training"
      ],
      biography: `Vishnu combines traditional yoga practices with modern mindfulness techniques to help clients find balance in both body and mind. His classes focus on building flexibility, strength, and mental clarity through mindful movement.\n\nWith over 10 years of experience, Vishnu has guided thousands of students through their yoga journey, from complete beginners to advanced practitioners. His gentle yet challenging approach makes yoga accessible to everyone.`
    },
    {
      id: 4,
      name: "Desrinath",
      title: "HIIT Specialist & Group Fitness Instructor",
      image: "/assets/images/no_image.png",
      rating: 4.7,
      reviewCount: 203,
      experience: 5,
      hourlyRate: 5810,
      totalSessions: 1120,
      isAvailable: true,
      specializations: ["HIIT", "Group Classes", "Cardio", "Circuit Training"],
      certifications: [
        "ACSM Certified Exercise Physiologist",
        "HIIT Certification",
        "Group Fitness Instructor",
        "CPR/AED Certified"
      ],
      biography: `Desrinath is known for his high-energy, motivating training sessions that push clients to their limits while keeping workouts fun and engaging. His HIIT programs are designed to maximize calorie burn and improve cardiovascular fitness.\n\nHis infectious enthusiasm and ability to modify exercises for all fitness levels make him a favorite among group fitness participants. Desrinath believes that fitness should be challenging but enjoyable.`
    },
    {
      id: 5,
      name: "Allwin",
      title: "Rehabilitation Specialist & Corrective Exercise Expert",
      image: "/assets/images/no_image.png",
      rating: 4.9,
      reviewCount: 94,
      experience: 12,
      hourlyRate: 7885,
      totalSessions: 1450,
      isAvailable: true,
      specializations: ["Corrective Exercise", "Injury Prevention", "Rehabilitation", "Posture Correction"],
      certifications: [
        "NASM Corrective Exercise Specialist",
        "Physical Therapy Assistant",
        "Postural Restoration Institute",
        "Functional Movement Screen Level 2"
      ],
      biography: `Allwin specializes in helping clients overcome injuries and movement dysfunctions through targeted corrective exercise programs. Her background in physical therapy provides a unique perspective on safe and effective training.\n\nShe works closely with individuals recovering from injuries or dealing with chronic pain, helping them regain strength and mobility while preventing future issues. Allwin's methodical approach ensures every client moves better and feels better.`
    },
    {
      id: 6,
      name: "Krishna",
      title: "Bodybuilding Coach & Physique Specialist",
      image: "/assets/images/no_image.png",
      rating: 4.8,
      reviewCount: 67,
      experience: 9,
      hourlyRate: 6640,
      totalSessions: 780,
      isAvailable: true,
      specializations: ["Bodybuilding", "Physique Training", "Contest Prep", "Muscle Building"],
      certifications: [
        "IFBB Pro Bodybuilder",
        "Precision Nutrition Certified",
        "Bodybuilding Contest Prep Coach",
        "Advanced Supplementation Specialist"
      ],
      biography: `Krishna brings competitive bodybuilding experience to help clients achieve their physique goals. Whether preparing for a competition or simply wanting to build muscle and improve body composition, Krishna provides expert guidance.\n\nHis detailed approach to training and nutrition has helped numerous clients achieve dramatic transformations. Krishna understands the dedication required for serious physique development and provides the support needed to succeed.`
    }
  ];

  const specializations = [
    "Personal Training",
    "Yoga",
    "HIIT",
    "Strength Training",
    "Nutrition Coaching",
    "Group Classes",
    "Corrective Exercise",
    "Bodybuilding"
  ];

  // Filter trainers based on search and filters
  const filteredTrainers = useMemo(() => {
    let filtered = trainers;

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(trainer =>
        trainer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        trainer.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        trainer.specializations.some(spec => 
          spec.toLowerCase().includes(searchTerm.toLowerCase())
        )
      );
    }

    // Apply specialization filters
    if (activeFilters.length > 0) {
      filtered = filtered.filter(trainer =>
        activeFilters.some(filter =>
          trainer.specializations.includes(filter)
        )
      );
    }

    return filtered;
  }, [searchTerm, activeFilters]);

  const handleViewProfile = (trainer) => {
    setSelectedTrainer(trainer);
    setIsModalOpen(true);
  };

  const handleBookSession = (trainer) => {
    setBookingTrainer(trainer);
    setIsBookingModalOpen(true);
  };

  const handleConfirmBooking = (bookingData) => {
    // Handle booking confirmation
    console.log('Booking confirmed:', bookingData);
    // You would typically send this to your backend API
  };

  const handleFilterChange = (filters) => {
    setActiveFilters(filters);
  };

  const handleClearFilters = () => {
    setActiveFilters([]);
  };

  const handleSearch = (term) => {
    setSearchTerm(term);
  };

  return (
    <div className="min-h-screen bg-background">
      <NavigationBar />
      
      <main className="pt-20 lg:pt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <BreadcrumbTrail />
          
          {/* Header Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-text-primary mb-4">
              Meet Our{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                Expert Trainers
              </span>
            </h1>
            <p className="text-text-secondary text-lg sm:text-xl max-w-3xl mx-auto leading-relaxed">
              Our certified fitness professionals are here to guide you on your fitness journey. 
              Each trainer brings unique expertise and passion to help you achieve your goals.
            </p>
          </motion.div>

          {/* Search and Filter Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <SearchBar onSearch={handleSearch} />
            <FilterChips
              filters={specializations}
              activeFilters={activeFilters}
              onFilterChange={handleFilterChange}
              onClearAll={handleClearFilters}
            />
          </motion.div>

          {/* Results Summary */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="mb-8"
          >
            <div className="flex items-center justify-between">
              <p className="text-text-secondary">
                Showing {filteredTrainers.length} of {trainers.length} trainers
              </p>
              
              {/* Sort Options */}
              <div className="flex items-center space-x-2">
                <span className="text-text-secondary text-sm">Sort by:</span>
                <select className="bg-surface border border-border rounded-lg px-3 py-1 text-text-primary text-sm focus:outline-none focus:border-primary">
                  <option>Rating</option>
                  <option>Experience</option>
                  <option>Price</option>
                  <option>Availability</option>
                </select>
              </div>
            </div>
          </motion.div>

          {/* Trainers Grid */}
          {filteredTrainers.length > 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredTrainers.map((trainer, index) => (
                <motion.div
                  key={trainer.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <TrainerCard
                    trainer={trainer}
                    onViewProfile={handleViewProfile}
                    onBookSession={handleBookSession}
                  />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="text-center py-16"
            >
              <div className="glassmorphism rounded-2xl p-12 max-w-md mx-auto">
                <Icon name="Search" size={48} className="text-text-secondary mx-auto mb-4" />
                <h3 className="font-heading text-xl font-bold text-text-primary mb-2">
                  No Trainers Found
                </h3>
                <p className="text-text-secondary mb-6">
                  Try adjusting your search terms or filters to find the perfect trainer for you.
                </p>
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setActiveFilters([]);
                  }}
                  className="text-primary hover:text-accent transition-colors duration-200"
                >
                  Clear all filters
                </button>
              </div>
            </motion.div>
          )}

          {/* Call to Action */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-center mt-16 glassmorphism rounded-2xl p-8"
          >
            <h2 className="font-heading text-2xl font-bold text-text-primary mb-4">
              Can't Find the Right Trainer?
            </h2>
            <p className="text-text-secondary mb-6 max-w-2xl mx-auto">
              Our team can help match you with the perfect trainer based on your specific goals, 
              schedule, and preferences. Get personalized recommendations today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => window.location.href = '/contact-location-page'}
                className="px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-all duration-300 hover:scale-105 glow-primary hover:glow-primary-strong"
              >
                Contact Us
              </button>
              <button
                onClick={() => window.location.href = '/membership-pricing-page'}
                className="px-6 py-3 border border-border text-text-primary rounded-lg hover:border-primary hover:text-primary transition-all duration-300"
              >
                View Membership Plans
              </button>
            </div>
          </motion.div>
        </div>
      </main>

      {/* Modals */}
      <TrainerModal
        trainer={selectedTrainer}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedTrainer(null);
        }}
        onBookSession={handleBookSession}
      />

      <BookingModal
        trainer={bookingTrainer}
        isOpen={isBookingModalOpen}
        onClose={() => {
          setIsBookingModalOpen(false);
          setBookingTrainer(null);
        }}
        onConfirmBooking={handleConfirmBooking}
      />
    </div>
  );
};

export default TrainerProfilesPage;