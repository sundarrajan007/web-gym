import React from 'react';
import { useLocation } from 'react-router-dom';
import Icon from '../AppIcon';

const BreadcrumbTrail = () => {
  const location = useLocation();

  const pathMapping = {
    '/home-landing-page': { label: 'Home', icon: 'Home' },
    '/program-details-page': { label: 'Programs', icon: 'Dumbbell' },
    '/trainer-profiles-page': { label: 'Trainers', icon: 'Users' },
    '/membership-pricing-page': { label: 'Membership', icon: 'CreditCard' },
    '/contact-location-page': { label: 'Contact', icon: 'MapPin' }
  };

  const currentPath = location.pathname;
  const currentPage = pathMapping[currentPath];

  // Don't show breadcrumbs on home page
  if (currentPath === '/home-landing-page' || !currentPage) {
    return null;
  }

  const handleNavigate = (path) => {
    window.location.href = path;
  };

  return (
    <nav className="flex items-center space-x-2 text-sm font-body-normal mb-6 animate-fade-in">
      {/* Home Link */}
      <button
        onClick={() => handleNavigate('/home-landing-page')}
        className="flex items-center space-x-1 text-text-secondary hover:text-primary transition-smooth group"
      >
        <Icon 
          name="Home" 
          size={16} 
          className="group-hover:scale-110 transition-smooth" 
        />
        <span>Home</span>
      </button>

      {/* Separator */}
      <Icon 
        name="ChevronRight" 
        size={16} 
        className="text-text-secondary/50" 
      />

      {/* Current Page */}
      <div className="flex items-center space-x-1 text-primary">
        <Icon 
          name={currentPage.icon} 
          size={16} 
          className="animate-scale-in" 
        />
        <span className="font-body-medium">
          {currentPage.label}
        </span>
      </div>
    </nav>
  );
};

export default BreadcrumbTrail;