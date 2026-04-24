import React from 'react';
import { GlassCard } from '../UI';

export function Step({ number, title, children }: { number: string, title: string, children: React.ReactNode }) {
  return (
    <div className="flex gap-4">
      <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center font-bold text-sm text-blue-400 shrink-0">
        {number}
      </div>
      <div>
        <h4 className="font-bold mb-1">{title}</h4>
        <div className="text-sm text-white/50 leading-relaxed">{children}</div>
      </div>
    </div>
  );
}

export function CodeBlock({ title, code }: { title: string, code: string }) {
  return (
    <GlassCard className="overflow-hidden border border-white/10 bg-black/40 mb-6">
      <div className="bg-white/5 px-4 py-2 border-b border-white/5 text-[10px] font-mono text-white/40 uppercase tracking-widest">{title}</div>
      <pre className="p-6 text-sm font-mono text-blue-300 overflow-x-auto">
        <code>{code}</code>
      </pre>
    </GlassCard>
  );
}

export function StrategyCard({ type, useCase }: { type: string, useCase: string }) {
  return (
    <div className="glass-card p-6 border-white/5">
      <div className="text-blue-400 font-bold mb-1">{type}</div>
      <div className="text-xs text-white/40">{useCase}</div>
    </div>
  );
}

export function RefactorItem({ title, desc }: { title: string, desc: string }) {
  return (
    <li className="flex gap-4 p-4 rounded-2xl bg-white/[0.02] border border-white/5">
      <div className="w-2 h-2 rounded-full bg-blue-500 mt-2 shrink-0" />
      <div>
        <h4 className="font-bold text-sm mb-1">{title}</h4>
        <p className="text-xs text-white/40 leading-relaxed">{desc}</p>
      </div>
    </li>
  );
}

export function Endpoint({ method, path, desc }: { method: string, path: string, desc: string }) {
  return (
    <div>
      <div className="flex items-center gap-3 mb-2">
        <span className="px-2 py-1 rounded bg-green-500/10 text-green-400 text-[10px] font-bold">{method}</span>
        <span className="font-mono text-sm text-white/80">{path}</span>
      </div>
      <p className="text-sm text-white/40 mb-4">{desc}</p>
      <div className="h-px bg-white/5" />
    </div>
  );
}
