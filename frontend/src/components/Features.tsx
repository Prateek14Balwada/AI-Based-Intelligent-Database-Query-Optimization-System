import React from 'react';
import { GlassCard } from './UI';

export function FeatureCard({ title, desc, icon }: { title: string, desc: string, icon: string }) {
  return (
    <GlassCard className="p-10 hover:border-blue-500/30 transition-all group">
      <div className="text-4xl mb-6 group-hover:scale-110 transition-transform inline-block">{icon}</div>
      <h3 className="text-2xl font-bold mb-4">{title}</h3>
      <p className="text-white/50 leading-relaxed">{desc}</p>
    </GlassCard>
  );
}

export function CheckItem({ label }: { label: string }) {
  return (
    <li className="flex items-center gap-3 text-sm text-white/80">
      <span className="w-5 h-5 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center text-xs">✓</span>
      {label}
    </li>
  );
}
