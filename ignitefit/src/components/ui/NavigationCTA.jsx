import React, { useState } from 'react';
import Button from './Button';


const NavigationCTA = ({ className = '', variant = 'primary' }) => {
  const [isHovered, setIsHovered] = useState(false);

  const handleJoinNow = () => {
    window.location.href = '/membership-pricing-page';
  };

  const handleGetStarted = () => {
    window.location.href = '/program-details-page';
  };

  return (
    <div className={`flex items-center space-x-3 ${className}`}>
      {/* Secondary CTA - Get Started */}
      <Button
        variant="ghost"
        onClick={handleGetStarted}
        className="hidden sm:flex text-text-secondary hover:text-primary border border-border hover:border-primary transition-smooth"
        iconName="Play"
        iconPosition="left"
        size="sm"
      >
        Get Started
      </Button>

      {/* Primary CTA - Join Now */}
      <Button
        variant={variant}
        onClick={handleJoinNow}
        className="glow-primary hover:glow-primary-strong transition-smooth hover:scale-105 relative overflow-hidden group"
        iconName="ArrowRight"
        iconPosition="right"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <span className="relative z-10">Join Now</span>
        
        {/* Animated background effect */}
        <div className={`absolute inset-0 bg-gradient-to-r from-primary to-accent opacity-0 group-hover:opacity-100 transition-all duration-300 ${
          isHovered ? 'scale-110' : 'scale-100'
        }`} />
      </Button>

      {/* Mobile-only emergency contact */}
      <Button
        variant="ghost"
        onClick={() => window.location.href = '/contact-location-page'}
        className="sm:hidden p-2 text-text-secondary hover:text-primary transition-smooth"
        iconName="Phone"
        size="sm"
      />
    </div>
  );
};

export default NavigationCTA;