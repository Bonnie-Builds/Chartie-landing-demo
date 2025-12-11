import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
}

export function Card({ children, className, hoverEffect = false }: CardProps) {
  return (
    <div 
      className={`bg-surface border border-border rounded-2xl p-8 shadow-card overflow-hidden relative ${
        hoverEffect ? 'hover:border-accent hover:shadow-[0_0_30px_rgba(59,130,246,0.1)] transition-all duration-300 hover:-translate-y-1' : ''
      } ${className || ''}`}
    >
      {children}
    </div>
  );
}
