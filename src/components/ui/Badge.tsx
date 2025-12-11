import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'outline' | 'accent';
  className?: string;
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  const variants = {
    default: "bg-muted text-muted-foreground",
    outline: "border border-border text-muted-foreground",
    accent: "bg-accent/10 text-accent border border-accent/20",
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[13px] font-medium uppercase tracking-wide ${variants[variant]} ${className || ''}`}>
      {children}
    </span>
  );
}
