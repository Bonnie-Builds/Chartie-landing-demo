import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export function Button({ variant = 'primary', size = 'md', children, className, ...props }: ButtonProps) {
  const baseStyles = "inline-flex items-center justify-center font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 cursor-pointer";

  const variants = {
    primary: "bg-white text-black hover:bg-white/90 hover:scale-105 hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] rounded-full border border-transparent",
    secondary: "bg-white/5 text-white border border-white/10 hover:bg-white/10 hover:border-white/20 hover:scale-105 backdrop-blur-sm rounded-full",
    ghost: "hover:bg-white/5 hover:text-white rounded-lg",
    outline: "border border-white/10 bg-transparent hover:bg-white/5 hover:text-white rounded-lg",
  };

  const sizes = {
    sm: "h-9 px-3 text-sm",
    md: "h-12 px-7 text-[15px]",
    lg: "h-14 px-10 text-lg",
  };

  return (
    <button className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className || ''}`} {...props}>
      {children}
    </button>
  );
}
