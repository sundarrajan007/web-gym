import React, { useEffect } from 'react';
import Icon from '../AppIcon';
import Button from './Button';

const MobileMenuOverlay = ({ isOpen, onClose, navigationItems, onNavigate, currentPath }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleNavigate = (path) => {
    onNavigate(path);
    onClose();
  };

  const isActivePath = (path) => {
    return currentPath === path;
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-1100 lg:hidden">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-background/95 backdrop-blur-md"
        onClick={onClose}
      />
      
      {/* Menu Panel */}
      <div className="fixed inset-y-0 right-0 w-full max-w-sm glassmorphism shadow-glow-strong animate-slide-in">
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-border">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                <Icon name="Zap" size={20} color="#FFFFFF" strokeWidth={2.5} />
              </div>
              <span className="font-heading text-xl font-heading-bold text-text-primary">
                IgniteFit
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-md text-text-secondary hover:text-text-primary hover:bg-surface transition-smooth"
            >
              <Icon name="X" size={24} />
            </button>
          </div>

          {/* Navigation Items */}
          <div className="flex-1 px-6 py-8">
            <nav className="space-y-4">
              {navigationItems.map((item, index) => (
                <button
                  key={item.path}
                  onClick={() => handleNavigate(item.path)}
                  className={`w-full flex items-center space-x-4 px-4 py-3 rounded-lg transition-smooth hover:bg-surface group ${
                    isActivePath(item.path) 
                      ? 'bg-primary/10 text-primary border border-primary/20' :'text-text-primary hover:text-primary'
                  }`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <Icon 
                    name={item.icon} 
                    size={20} 
                    className={`transition-smooth ${
                      isActivePath(item.path) ? 'text-primary' : 'text-text-secondary group-hover:text-primary'
                    }`}
                  />
                  <span className="font-body-medium text-left flex-1">
                    {item.label}
                  </span>
                  {isActivePath(item.path) && (
                    <div className="w-2 h-2 bg-primary rounded-full" />
                  )}
                </button>
              ))}
            </nav>
          </div>

          {/* CTA Section */}
          <div className="p-6 border-t border-border">
            <Button
              variant="primary"
              onClick={() => handleNavigate('/membership-pricing-page')}
              className="w-full glow-primary hover:glow-primary-strong transition-smooth"
              iconName="ArrowRight"
              iconPosition="right"
            >
              Join Now
            </Button>
            
            <div className="mt-4 text-center">
              <p className="text-text-secondary text-sm font-body-light">
                Ready to transform your fitness journey?
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MobileMenuOverlay;