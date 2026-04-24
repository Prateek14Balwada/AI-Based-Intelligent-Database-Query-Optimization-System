import React from 'react';
import { GlassCard } from './UI';

export function MetricCard({ label, value, trend }: { label: string, value: string, trend: string }) {
  return (
    <GlassCard className="p-8">
      <div className="text-[10px] font-bold text-white/30 uppercase tracking-widest mb-2">{label}</div>
      <div className="text-4xl font-extrabold mb-2">{value}</div>
      <div className="text-xs text-blue-400 font-medium">{trend}</div>
    </GlassCard>
  );
}

export function BenchmarkRow({ pattern, raw, opt, speed }: { pattern: string, raw: string, opt: string, speed: string }) {
  return (
    <tr className="hover:bg-white/[0.01] transition-colors group">
      <td className="px-8 py-5 font-medium text-white/80">{pattern}</td>
      <td className="px-8 py-5 text-red-400/60">{raw}</td>
      <td className="px-8 py-5 text-green-400 font-bold">{opt}</td>
      <td className="px-8 py-5">
        <span className="px-2 py-1 rounded bg-blue-500/10 text-blue-400 text-[10px] font-bold">{speed}</span>
      </td>
    </tr>
  );
}
