import React from 'react';
import { GlassCard, Section } from '@/components/UI';

export default function CodeDemo() {
  return (
    <Section className="max-w-5xl">
      <GlassCard className="overflow-hidden border border-white/10 shadow-2xl">
        <div className="bg-white/5 px-6 py-3 border-b border-white/5 flex items-center justify-between">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500/50" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
            <div className="w-3 h-3 rounded-full bg-green-500/50" />
          </div>
          <span className="text-xs font-mono text-white/30">optimizer-v1.sql</span>
        </div>
        <div className="p-8 font-mono text-sm overflow-x-auto">
          <div className="mb-4">
            <span className="text-pink-500">SELECT</span> * <span className="text-pink-500">FROM</span> users <br />
            <span className="text-pink-500">WHERE</span> created_at {">"} <span className="text-yellow-200">'2023-01-01'</span> <br />
            <span className="text-pink-500">AND</span> email <span className="text-pink-500">LIKE</span> <span className="text-yellow-200">'%@gmail.com'</span>;
          </div>
          <div className="h-px bg-white/5 my-6" />
          <div className="flex items-start gap-4">
            <div className="w-6 h-6 rounded-full bg-green-500/20 text-green-500 flex items-center justify-center text-xs">✓</div>
            <div className="text-white">
              <span className="text-green-400 font-bold">Optimized Suggestion:</span> <br />
              <span className="text-pink-500 mt-2 block">SELECT</span> id, name, email <span className="text-pink-500">FROM</span> users <br />
              <span className="text-pink-500">WHERE</span> created_at {">"} <span className="text-yellow-200">'2023-01-01'</span> <br />
              <span className="text-pink-500">AND</span> email <span className="text-pink-500">@@</span> <span className="text-yellow-200">to_tsquery('gmail.com')</span>;
              <div className="mt-4 text-xs text-white/40 italic">
                // Improvement: 84% reduction in execution time using GIN index.
              </div>
            </div>
          </div>
        </div>
      </GlassCard>
    </Section>
  );
}
