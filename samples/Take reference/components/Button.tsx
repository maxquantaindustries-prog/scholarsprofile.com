
import React from 'react';
import { Link } from 'react-router-dom';

interface ButtonProps {
  label: string;
  to?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  className?: string;
}

const Button: React.FC<ButtonProps> = ({ label, to, onClick, variant = 'primary', className = '' }) => {
  const baseStyles = "px-8 py-3.5 text-sm font-medium transition-all duration-300 inline-block focus:outline-none focus:ring-2 focus:ring-offset-2";
  
  const variants = {
    primary: "bg-academic-navy text-white hover:bg-slate-800 focus:ring-academic-navy shadow-sm",
    secondary: "bg-academic-gold text-white hover:bg-[#B38F4D] focus:ring-academic-gold shadow-sm",
    outline: "border border-academic-navy text-academic-navy hover:bg-academic-navy hover:text-white focus:ring-academic-navy"
  };

  const finalStyles = `${baseStyles} ${variants[variant]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={finalStyles}>
        {label}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={finalStyles}>
      {label}
    </button>
  );
};

export default Button;
