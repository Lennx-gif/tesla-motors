import React from 'react';

interface HamburgerButtonProps {
  isOpen: boolean;
  onClick: () => void;
  className?: string;
}

/**
 * Hamburger menu button component with smooth animation and optimized touch targets
 * Toggles between hamburger and X states with mobile-friendly sizing
 * Requirements: 1.1, 1.2, 1.5, 4.5
 */
const HamburgerButton: React.FC<HamburgerButtonProps> = ({ 
  isOpen, 
  onClick, 
  className = '' 
}) => {
  return (
    <button
      onClick={onClick}
      className={`
        relative min-w-touch min-h-touch flex flex-col justify-center items-center
        rounded-lg hover:bg-tesla-gray-700 active:bg-tesla-gray-600
        focus:outline-none focus:ring-2 focus:ring-tesla-red-primary focus:ring-opacity-50
        transition-all duration-300 ease-in-out
        touch-manipulation
        ${className}
      `}
      aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
      aria-expanded={isOpen}
    >
      {/* Top line */}
      <span
        className={`
          block w-6 h-0.5 bg-white transition-all duration-300 ease-in-out
          ${isOpen 
            ? 'rotate-45 translate-y-1.5' 
            : 'rotate-0 translate-y-0'
          }
        `}
      />
      
      {/* Middle line */}
      <span
        className={`
          block w-6 h-0.5 bg-white transition-all duration-300 ease-in-out
          my-1
          ${isOpen ? 'opacity-0' : 'opacity-100'}
        `}
      />
      
      {/* Bottom line */}
      <span
        className={`
          block w-6 h-0.5 bg-white transition-all duration-300 ease-in-out
          ${isOpen 
            ? '-rotate-45 -translate-y-1.5' 
            : 'rotate-0 translate-y-0'
          }
        `}
      />
    </button>
  );
};

export default HamburgerButton;