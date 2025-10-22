/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        // Primary Colors
        'primary': '#FF6B35', // orange-500
        'primary-foreground': '#FFFFFF', // white
        
        // Secondary Colors
        'secondary': '#1A1A1A', // gray-900
        'secondary-foreground': '#FFFFFF', // white
        
        // Accent Colors
        'accent': '#FFB627', // amber-400
        'accent-foreground': '#1A1A1A', // gray-900
        
        // Background Colors
        'background': '#0F0F0F', // gray-950
        'surface': '#262626', // gray-800
        
        // Text Colors
        'text-primary': '#FFFFFF', // white
        'text-secondary': '#B3B3B3', // gray-400
        
        // Status Colors
        'success': '#4ADE80', // green-400
        'success-foreground': '#1A1A1A', // gray-900
        
        'warning': '#FBBF24', // amber-400
        'warning-foreground': '#1A1A1A', // gray-900
        
        'error': '#EF4444', // red-500
        'error-foreground': '#FFFFFF', // white
        
        // Border Colors
        'border': 'rgba(255, 255, 255, 0.1)', // white with opacity
        'border-active': '#FF6B35', // orange-500
      },
      fontFamily: {
        'heading': ['Bebas Neue', 'cursive'],
        'body': ['Poppins', 'sans-serif'],
        'caption': ['Inter', 'sans-serif'],
        'data': ['JetBrains Mono', 'monospace'],
      },
      fontWeight: {
        'heading-normal': '400',
        'heading-bold': '700',
        'body-light': '300',
        'body-normal': '400',
        'body-medium': '500',
        'body-semibold': '600',
        'caption-normal': '400',
        'caption-medium': '500',
        'data-normal': '400',
        'data-semibold': '600',
      },
      boxShadow: {
        'subtle': '0 4px 6px rgba(0, 0, 0, 0.1)',
        'glow': '0 0 20px rgba(255, 107, 53, 0.3)',
        'glow-strong': '0 0 30px rgba(255, 107, 53, 0.5)',
      },
      backdropBlur: {
        'xs': '2px',
        'sm': '4px',
        'md': '12px',
        'lg': '16px',
        'xl': '24px',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-in': 'slideIn 0.5s ease-in-out',
        'scale-in': 'scaleIn 0.3s ease-out',
        'glow-pulse': 'glowPulse 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideIn: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(255, 107, 53, 0.3)' },
          '50%': { boxShadow: '0 0 30px rgba(255, 107, 53, 0.5)' },
        },
      },
      transitionDuration: {
        '300': '300ms',
        '500': '500ms',
      },
      transitionTimingFunction: {
        'ease-out': 'cubic-bezier(0, 0, 0.2, 1)',
        'ease-in-out': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      zIndex: {
        '1000': '1000',
        '1100': '1100',
        '1200': '1200',
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
    require('tailwindcss-animate'),
  ],
}