import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import NavigationBar from '../../components/ui/NavigationBar';
import BreadcrumbTrail from '../../components/ui/BreadcrumbTrail';
import ProgramHero from './components/ProgramHero';
import ProgramOverview from './components/ProgramOverview';
import ClassSchedule from './components/ClassSchedule';
import TrainerSpotlight from './components/TrainerSpotlight';
import ProgramTestimonials from './components/ProgramTestimonials';
import RelatedPrograms from './components/RelatedPrograms';
import BookingModal from './components/BookingModal';

const ProgramDetailsPage = () => {
  const [selectedProgram, setSelectedProgram] = useState(null);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [selectedClass, setSelectedClass] = useState(null);

  // Mock data for programs
  const programs = [
    {
      id: 'weightlifting',
      name: 'Weightlifting',
      subtitle: 'Build strength and muscle with our comprehensive weightlifting program',
      category: 'Strength Training',
      icon: 'Dumbbell',
      heroImage: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: `Our weightlifting program is designed to help you build strength, muscle mass, and confidence. Whether you're a complete beginner or looking to refine your technique, our certified trainers will guide you through proper form and progressive overload principles.\n\nThe program focuses on compound movements like squats, deadlifts, bench press, and overhead press, while also incorporating accessory exercises to target specific muscle groups. You'll learn proper breathing techniques, safety protocols, and how to create effective workout routines.`,
      duration: '60 minutes',
      difficulty: 4,
      difficultyLabel: 'Intermediate',
      rating: 4.9,
      stats: [
        { value: '500+', label: 'Members' },
        { value: '95%', label: 'Success Rate' },
        { value: '12', label: 'Week Program' }
      ],
      benefits: [
        'Increased muscle strength and mass',
        'Improved bone density',
        'Enhanced metabolic rate',
        'Better posture and stability',
        'Increased confidence and mental toughness',
        'Injury prevention through proper form'
      ],
      features: [
        {
          icon: 'Target',
          title: 'Progressive Overload',
          description: 'Systematic increase in weight, reps, or sets to ensure continuous progress'
        },
        {
          icon: 'Users',
          title: 'Small Group Training',
          description: 'Maximum 8 people per class for personalized attention'
        },
        {
          icon: 'BookOpen',
          title: 'Technique Focus',
          description: 'Emphasis on proper form and safety protocols'
        },
        {
          icon: 'TrendingUp',
          title: 'Progress Tracking',
          description: 'Regular assessments and workout logging'
        }
      ],
      schedule: {
        Monday: [
          {
            name: 'Morning Power',
            time: '6:00 AM - 7:00 AM',
            location: 'Weight Room A',
            capacity: 8,
            level: 'Intermediate',
            duration: 60,
            price: 2075,
            trainer: {
              name: 'Kamalesh',
              image: '/assets/images/no_image.png',
              specialization: 'Strength & Conditioning'
            }
          },
          {
            name: 'Evening Strength',
            time: '7:00 PM - 8:00 PM',
            location: 'Weight Room B',
            capacity: 8,
            level: 'Beginner',
            duration: 60,
            price: 2075,
            trainer: {
              name: 'Srinevash',
              image: '/assets/images/no_image.png',
              specialization: 'Powerlifting'
            }
          }
        ],
        Wednesday: [
          {
            name: 'Midweek Muscle',
            time: '12:00 PM - 1:00 PM',
            location: 'Weight Room A',
            capacity: 8,
            level: 'Intermediate',
            duration: 60,
            price: 2075,
            trainer: {
              name: 'Kamalesh',
              image: '/assets/images/no_image.png',
              specialization: 'Strength & Conditioning'
            }
          }
        ],
        Friday: [
          {
            name: 'Friday Finisher',
            time: '6:30 PM - 7:30 PM',
            location: 'Weight Room B',
            capacity: 8,
            level: 'Advanced',
            duration: 60,
            price: 2490,
            trainer: {
              name: 'Desrinath',
              image: '/assets/images/no_image.png',
              specialization: 'Olympic Lifting'
            }
          }
        ]
      }
    },
    {
      id: 'cardio',
      name: 'Cardio Blast',
      subtitle: 'High-energy cardiovascular workouts to boost your endurance',
      category: 'Cardiovascular',
      icon: 'Heart',
      heroImage: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: `Our Cardio Blast program combines high-intensity interval training with fun, energetic music to create an unforgettable workout experience. This program is designed to improve cardiovascular health, burn calories, and boost your overall fitness level.\n\nEach session includes a dynamic warm-up, high-intensity intervals, active recovery periods, and a proper cool-down. You'll use various equipment including treadmills, bikes, rowing machines, and bodyweight exercises.`,duration: '45 minutes',
      difficulty: 3,
      difficultyLabel: 'Intermediate',
      rating: 4.8,
      stats: [
        { value: '400+', label: 'Members' },
        { value: '600+', label: 'Calories Burned' },
        { value: '8', label: 'Week Program' }
      ],
      benefits: [
        'Improved cardiovascular health','Increased calorie burn','Enhanced endurance','Better mood and energy','Stress reduction','Improved sleep quality'
      ],
      features: [
        {
          icon: 'Zap',title: 'HIIT Training',description: 'High-intensity intervals for maximum calorie burn'
        },
        {
          icon: 'Music',title: 'Energetic Music',description: 'Motivating playlists to keep you moving'
        },
        {
          icon: 'Activity',title: 'Heart Rate Monitoring',description: 'Track your intensity zones throughout the workout'
        },
        {
          icon: 'Flame',title: 'Calorie Torching',description: 'Burn calories during and after your workout'
        }
      ],
      schedule: {
        Tuesday: [
          {
            name: 'Morning Cardio Blast',time: '7:00 AM - 7:45 AM',location: 'Cardio Studio',capacity: 15,level: 'Beginner',
            duration: 45,
            price: 1660,
            trainer: {
              name: 'Raj',image: '/assets/images/no_image.png',specialization: 'HIIT & Cardio'
            }
          }
        ],
        Thursday: [
          {
            name: 'Lunch Break Burn',time: '12:30 PM - 1:15 PM',location: 'Cardio Studio',capacity: 15,level: 'Intermediate',
            duration: 45,
            price: 1660,
            trainer: {
              name: 'Shaju',image: '/assets/images/no_image.png',specialization: 'Endurance Training'
            }
          }
        ],
        Saturday: [
          {
            name: 'Weekend Warrior',time: '9:00 AM - 9:45 AM',location: 'Cardio Studio',capacity: 15,level: 'Advanced',
            duration: 45,
            price: 2075,
            trainer: {
              name: 'Raj',image: '/assets/images/no_image.png',specialization: 'HIIT & Cardio'
            }
          }
        ]
      }
    },
    {
      id: 'yoga',name: 'Yoga Flow',subtitle: 'Find balance and flexibility through mindful movement',category: 'Mind & Body',icon: 'Flower',heroImage: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: `Our Yoga Flow program combines traditional yoga poses with flowing movements to create a practice that builds strength, flexibility, and mindfulness. Suitable for all levels, this program focuses on proper alignment, breathing techniques, and meditation.\n\nEach class includes centering, warm-up sequences, flowing vinyasas, peak poses, and relaxation. You'll learn various yoga styles including Hatha, Vinyasa, and restorative practices.`,
      duration: '75 minutes',
      difficulty: 2,
      difficultyLabel: 'Beginner',
      rating: 4.9,
      stats: [
        { value: '300+', label: 'Members' },
        { value: '90%', label: 'Stress Reduction' },
        { value: '10', label: 'Week Program' }
      ],
      benefits: [
        'Increased flexibility and mobility',
        'Improved strength and balance',
        'Stress reduction and relaxation',
        'Better posture and alignment',
        'Enhanced mind-body connection',
        'Improved sleep and focus'
      ],
      features: [
        {
          icon: 'Leaf',
          title: 'Mindful Movement',
          description: 'Connect breath with movement for deeper awareness'
        },
        {
          icon: 'Sun',
          title: 'All Levels Welcome',
          description: 'Modifications provided for every pose'
        },
        {
          icon: 'Heart',
          title: 'Stress Relief',
          description: 'Focus on relaxation and mental well-being'
        },
        {
          icon: 'Compass',
          title: 'Proper Alignment',
          description: 'Learn safe and effective pose techniques'
        }
      ],
      schedule: {
        Monday: [
          {
            name: 'Morning Flow',
            time: '8:00 AM - 9:15 AM',
            location: 'Yoga Studio',
            capacity: 20,
            level: 'Beginner',
            duration: 75,
            price: 1826,
            trainer: {
              name: 'Allwin',
              image: '/assets/images/no_image.png',
              specialization: 'Hatha & Vinyasa Yoga'
            }
          }
        ],
        Wednesday: [
          {
            name: 'Midweek Zen',
            time: '6:00 PM - 7:15 PM',
            location: 'Yoga Studio',
            capacity: 20,
            level: 'Intermediate',
            duration: 75,
            price: 1826,
            trainer: {
              name: 'Vishnu',
              image: '/assets/images/no_image.png',
              specialization: 'Power Yoga'
            }
          }
        ],
        Sunday: [
          {
            name: 'Sunday Restore',
            time: '10:00 AM - 11:15 AM',
            location: 'Yoga Studio',
            capacity: 20,
            level: 'Beginner',
            duration: 75,
            price: 1826,
            trainer: {
              name: 'Allwin',
              image: '/assets/images/no_image.png',
              specialization: 'Hatha & Vinyasa Yoga'
            }
          }
        ]
      }
    },
    {
      id: 'hiit',
      name: 'HIIT Training',
      subtitle: 'Maximum results in minimum time with high-intensity intervals',
      category: 'High Intensity',
      icon: 'Zap',
      heroImage: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: `Our HIIT Training program delivers maximum results in minimum time through scientifically-designed high-intensity intervals. This program combines strength, cardio, and functional movements to create a comprehensive workout that continues burning calories long after you finish.\n\nEach session includes dynamic warm-up, multiple high-intensity circuits, active recovery periods, and cool-down stretching. You'll use various equipment including kettlebells, battle ropes, medicine balls, and bodyweight exercises.`,duration: '30 minutes',
      difficulty: 5,
      difficultyLabel: 'Advanced',
      rating: 4.8,
      stats: [
        { value: '250+', label: 'Members' },
        { value: '24hrs', label: 'Afterburn Effect' },
        { value: '6', label: 'Week Program' }
      ],
      benefits: [
        'Maximum calorie burn in minimal time','Improved cardiovascular fitness','Increased metabolic rate','Enhanced athletic performance','Time-efficient workouts','Improved insulin sensitivity'
      ],
      features: [
        {
          icon: 'Timer',title: 'Time Efficient',description: 'Get maximum results in just 30 minutes'
        },
        {
          icon: 'Flame',title: 'Afterburn Effect',description: 'Continue burning calories for hours after workout'
        },
        {
          icon: 'Target',title: 'Functional Movements',description: 'Exercises that translate to real-life activities'
        },
        {
          icon: 'TrendingUp',title: 'Progressive Intensity',description: 'Workouts adapt to your fitness level'
        }
      ],
      schedule: {
        Tuesday: [
          {
            name: 'Morning HIIT',time: '6:30 AM - 7:00 AM',location: 'HIIT Studio',capacity: 12,level: 'Intermediate',
            duration: 30,
            price: 2324,
            trainer: {
              name: 'Krishna',image: '/assets/images/no_image.png',specialization: 'HIIT & Functional Training'
            }
          }
        ],
        Thursday: [
          {
            name: 'Express HIIT',time: '5:30 PM - 6:00 PM',location: 'HIIT Studio',capacity: 12,level: 'Advanced',
            duration: 30,
            price: 2324,
            trainer: {
              name: 'Sundar',image: '/assets/images/no_image.png',specialization: 'CrossFit & HIIT'
            }
          }
        ],
        Saturday: [
          {
            name: 'Weekend Warrior HIIT',time: '11:00 AM - 11:30 AM',location: 'HIIT Studio',capacity: 12,level: 'Intermediate',
            duration: 30,
            price: 2324,
            trainer: {
              name: 'Krishna',image: '/assets/images/no_image.png',specialization: 'HIIT & Functional Training'
            }
          }
        ]
      }
    }
  ];

  // Mock trainers data
  const trainers = [
    {
      id: 1,
      name: 'Kamalesh',
      specialization: 'Strength & Conditioning',
      image: '/assets/images/no_image.png',
      experience: 8,
      rating: 4.9,
      reviews: 156,
      certifications: ['NASM-CPT', 'CSCS', 'FMS'],
      specialties: ['Powerlifting', 'Olympic Lifting', 'Strength Training'],
      bio: 'Kamalesh has been transforming lives through strength training for over 8 years. His expertise in powerlifting and Olympic lifting helps clients achieve their strength goals safely and effectively.'
    },
    {
      id: 2,
      name: 'Srinevash',
      specialization: 'Powerlifting',
      image: '/assets/images/no_image.png',
      experience: 6,
      rating: 4.8,
      reviews: 134,
      certifications: ['NSCA-CPT', 'Powerlifting Coach'],
      specialties: ['Powerlifting', 'Strength Training', 'Form Correction'],
      bio: 'Srinevash specializes in powerlifting and has helped numerous clients achieve personal records while maintaining perfect form and preventing injuries.'
    },
    {
      id: 3,
      name: 'Raj',
      specialization: 'HIIT & Cardio',
      image: '/assets/images/no_image.png',
      experience: 5,
      rating: 4.9,
      reviews: 189,
      certifications: ['ACE-CPT', 'HIIT Specialist'],
      specialties: ['HIIT', 'Cardio', 'Weight Loss'],
      bio: 'Raj brings high energy and motivation to every HIIT session. Her dynamic workouts are designed to maximize calorie burn and improve cardiovascular fitness.'
    }
  ];

  // Mock testimonials data
  const testimonials = [
    {
      id: 1,
      name: 'Shaju',
      image: '/assets/images/no_image.png',
      content: 'The weightlifting program completely transformed my relationship with fitness. I went from being intimidated by the gym to confidently lifting heavier than I ever imagined possible.',
      rating: 5,
      program: 'Weightlifting Program',
      duration: '6 months',
      results: [
        { value: '45lbs', label: 'Deadlift PR' },
        { value: '15lbs', label: 'Muscle Gained' },
        { value: '100%', label: 'Confidence Boost' }
      ]
    },
    {
      id: 2,
      name: 'Sundar',
      image: '/assets/images/no_image.png',
      content: 'HIIT training gave me the results I was looking for in half the time. The trainers push you to your limits while keeping the workouts fun and engaging.',
      rating: 5,
      program: 'HIIT Training',
      duration: '4 months',
      results: [
        { value: '25lbs', label: 'Weight Lost' },
        { value: '30%', label: 'Endurance Increase' },
        { value: '3', label: 'Clothing Sizes' }
      ]
    },
    {
      id: 3,
      name: 'Raj',
      image: '/assets/images/no_image.png',
      content: 'Yoga Flow has been a game-changer for my mental health and flexibility. The instructors create such a peaceful environment that makes every session feel like a retreat.',
      rating: 5,
      program: 'Yoga Flow',
      duration: '8 months',
      results: [
        { value: '80%', label: 'Stress Reduction' },
        { value: '50%', label: 'Flexibility Increase' },
        { value: '90%', label: 'Better Sleep' }
      ]
    }
  ];

  useEffect(() => {
    // Get program from URL or default to weightlifting
    const urlParams = new URLSearchParams(window.location.search);
    const programId = urlParams.get('program') || 'weightlifting';
    const program = programs.find(p => p.id === programId) || programs[0];
    setSelectedProgram(program);
  }, []);

  const handleBookClass = (classItem = null) => {
    setSelectedClass(classItem);
    setIsBookingModalOpen(true);
  };

  const handleViewTrainer = (trainer) => {
    window.location.href = `/trainer-profiles-page?trainer=${trainer.id}`;
  };

  const handleViewProgram = (program) => {
    window.location.href = `/program-details-page?program=${program.id}`;
  };

  if (!selectedProgram) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-text-secondary">Loading program details...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <NavigationBar />
      
      <main className="pt-16 lg:pt-20">
        {/* Breadcrumb */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
          <BreadcrumbTrail />
        </div>

        {/* Page Content */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <ProgramHero 
            program={selectedProgram} 
            onBookClass={handleBookClass}
          />
          
          <ProgramOverview 
            program={selectedProgram}
          />
          
          <ClassSchedule 
            program={selectedProgram}
            onBookClass={handleBookClass}
          />
          
          <TrainerSpotlight 
            trainers={trainers}
            onViewTrainer={handleViewTrainer}
          />
          
          <ProgramTestimonials 
            testimonials={testimonials}
          />
          
          <RelatedPrograms 
            programs={programs}
            currentProgramId={selectedProgram.id}
            onViewProgram={handleViewProgram}
          />
        </motion.div>
      </main>

      {/* Booking Modal */}
      <BookingModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        classItem={selectedClass}
        program={selectedProgram}
      />
    </div>
  );
};

export default ProgramDetailsPage;