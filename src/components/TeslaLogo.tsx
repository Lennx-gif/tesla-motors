import React from 'react';
import logo from '../assets/tn.png';

interface TeslaLogoProps {
  className?: string;
}

export const TeslaTLogo: React.FC<TeslaLogoProps> = ({ className = "w-12 h-12" }) => {
  return (
    <img 
      src={logo} 
      alt="Tesla Motors" 
      className={`object-contain ${className}`}
    />
  );
};
