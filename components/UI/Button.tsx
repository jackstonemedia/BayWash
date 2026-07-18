"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  icon?: boolean;
  className?: string;
  onClick?: () => void;
  to?: string;
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  icon = false,
  className = '',
  onClick,
  to
}) => {
  const baseStyles = "relative inline-flex items-center justify-center px-6 py-3 font-medium transition-all duration-300 rounded-md group overflow-hidden tracking-wide";
  
  const variants = {
    primary: "bg-white text-slate-900 hover:bg-slate-200",
    secondary: "bg-slate-800 text-white hover:bg-slate-700 border border-slate-600",
    outline: "border border-white/30 bg-transparent text-white hover:bg-white/10"
  };

  const content = (
    <span className="relative z-10 flex items-center gap-2 whitespace-nowrap">
      {children}
      {icon && (
        <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
      )}
    </span>
  );

  if (to) {
    return (
      <Link href={to} className="w-full sm:w-auto flex-1">
        <motion.button
          whileHover={{ scale: 1.03, y: -2 }}
          whileTap={{ scale: 0.97 }}
          onClick={onClick}
          className={`${baseStyles} ${variants[variant]} ${className}`}
        >
          {content}
        </motion.button>
      </Link>
    );
  }

  return (
    <motion.button
      whileHover={{ scale: 1.03, y: -2 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {content}
    </motion.button>
  );
};

export default Button;
