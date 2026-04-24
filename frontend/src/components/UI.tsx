import React from 'react';

export function GlassCard({ children, className = "" }: { children: React.ReactNode, className?: string }) {
  return (
    <div className={`glass-card ${className}`}>
      {children}
    </div>
  );
}

export function GradientText({ children, className = "" }: { children: React.ReactNode, className?: string }) {
  return (
    <span className={`gradient-text ${className}`}>
      {children}
    </span>
  );
}

export function Section({ children, className = "", id }: { children: React.ReactNode, className?: string, id?: string }) {
  return (
    <section id={id} className={`py-20 px-6 max-w-7xl mx-auto ${className}`}>
      {children}
    </section>
  );
}
