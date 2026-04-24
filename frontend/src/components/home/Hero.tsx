import React from 'react';
import { GradientText, Section } from '@/components/UI';

export default function Hero() {
  return (
    <Section className="pt-32 text-center">
      <div className="inline-block px-4 py-1.5 mb-6 rounded-full glass-card text-xs font-semibold tracking-wider text-blue-400 uppercase">
        Powered by Advanced AI Models
      </div>
      <h1 className="text-5xl md:text-7xl font-extrabold mb-8 tracking-tight text-white">
        Optimize Your Database <br />
        <GradientText>Queries Intelligently</GradientText>
      </h1>
      <p className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto mb-10 leading-relaxed">
        Unlock the full potential of your PostgreSQL database with AI-driven query analysis, 
        bottleneck identification, and automated performance optimization.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <a href="/dashboard" className="px-8 py-4 rounded-2xl bg-blue-600 text-white font-bold text-lg hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-500/20 transition-all active:scale-95 text-center">
          Start Optimizing Free
        </a>
        <a href="/dashboard" className="px-8 py-4 rounded-2xl glass-card font-bold text-lg hover:bg-white/5 transition-all active:scale-95 border border-white/10 text-center text-white">
          View Live Demo
        </a>
      </div>
    </Section>
  );
}
