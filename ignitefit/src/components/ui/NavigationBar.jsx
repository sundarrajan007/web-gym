import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';
import MobileMenuOverlay from './MobileMenuOverlay';

const NavigationBar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const navigationItems = [
    { label: 'Home', path: '/home-landing-page', icon: 'Home' },
    { label: 'Programs', path: '/program-details-page', icon: 'Dumbbell' },
    { label: 'Trainers', path: '/trainer-profiles-page', icon: 'Users' },
    { label: 'Membership', path: '/membership-pricing-page', icon: 'CreditCard' },
    { label: 'Contact', path: '/contact-location-page', icon: 'MapPin' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const handleNavigate = (path) => {
    window.location.href = path;
    setMobileMenuOpen(false);
  };

  const isActivePath = (path) => {
    return location.pathname === path;
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-1000 transition-all duration-300 ${
        scrolled ? 'glassmorphism shadow-glow' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <div className="flex-shrink-0">
              <button
                onClick={() => handleNavigate('/home-landing-page')}
                className="flex items-center space-x-2 group transition-smooth hover:scale-105"
              >
                <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center shadow-glow group-hover:shadow-glow-strong transition-smooth">
                  <Icon name="Zap" size={24} color="#FFFFFF" strokeWidth={2.5} />
                </div>
                <span className="font-heading text-2xl lg:text-3xl font-heading-bold text-text-primary tracking-wider">
                  IgniteFit
                </span>
              </button>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:block">
              <div className="ml-10 flex items-baseline space-x-8">
                {navigationItems.map((item) => (
                  <button
                    key={item.path}
                    onClick={() => handleNavigate(item.path)}
                    className={`px-3 py-2 text-sm font-body-medium transition-smooth hover:scale-105 relative group ${
                      isActivePath(item.path)
                        ? 'text-primary' :'text-text-primary hover:text-primary'
                    }`}
                  >
                    {item.label}
                    <span className={`absolute bottom-0 left-0 w-full h-0.5 bg-primary transform transition-smooth origin-left ${
                      isActivePath(item.path) ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`} />
                  </button>
                ))}
              </div>
            </div>

            {/* Desktop CTA */}
            <div className="hidden lg:block">
              <Button
                variant="primary"
                onClick={() => handleNavigate('/membership-pricing-page')}
                className="glow-primary hover:glow-primary-strong transition-smooth hover:scale-105"
                iconName="ArrowRight"
                iconPosition="right"
              >
                Join Now
              </Button>
            </div>

            {/* Mobile menu button */}
            <div className="lg:hidden">
              <button
                onClick={toggleMobileMenu}
                className="inline-flex items-center justify-center p-2 rounded-md text-text-primary hover:text-primary hover:bg-surface transition-smooth"
                aria-expanded="false"
              >
                <span className="sr-only">Open main menu</span>
                <Icon 
                  name={mobileMenuOpen ? "X" : "Menu"} 
                  size={24} 
                  className="transition-smooth" 
                />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <MobileMenuOverlay
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        navigationItems={navigationItems}
        onNavigate={handleNavigate}
        currentPath={location.pathname}
      />
    </>
  );
};

export default NavigationBar;