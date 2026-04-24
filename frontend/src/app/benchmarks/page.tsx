import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { GlassCard, GradientText, Section } from '@/components/UI';
import { MetricCard, BenchmarkRow } from '@/components/Benchmarks';

export default function Benchmarks() {
  return (
    <main className="min-h-screen bg-[#050505] text-white">
      <Navbar activePage="benchmarks" />

      <Section className="pt-32">
        <div className="text-center mb-20">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 tracking-tight">
            Performance <GradientText>Benchmarks</GradientText>
          </h1>
          <p className="text-xl text-white/50 max-w-2xl mx-auto">
            Quantifying the impact of AI-driven optimization on real-world database workloads.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
          <MetricCard label="Avg. Latency Reduction" value="72%" trend="+12% vs v1" />
          <MetricCard label="Queries Optimized" value="1.2M+" trend="Last 30 days" />
          <MetricCard label="Resources Saved" value="4.5TB" trend="Bandwidth / Mo" />
        </div>

        <GlassCard className="overflow-hidden">
          <div className="p-8 border-b border-white/5">
            <h2 className="text-2xl font-bold mb-2">Query Type Comparison</h2>
            <p className="text-white/40 text-sm">Improvement metrics across different SQL patterns.</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-white/[0.02] text-[10px] font-bold uppercase tracking-widest text-white/30 border-b border-white/5">
                  <th className="px-8 py-4">Query Pattern</th>
                  <th className="px-8 py-4">Raw Time</th>
                  <th className="px-8 py-4">Optimized Time</th>
                  <th className="px-8 py-4">Speedup</th>
                </tr>
              </thead>
              <tbody className="text-sm text-white/60 divide-y divide-white/5">
                <BenchmarkRow pattern="Deep JOINs (5+ Tables)" raw="450ms" opt="55ms" speed="8.1x" />
                <BenchmarkRow pattern="Pattern Matching (LIKE %)" raw="1.2s" opt="12ms" speed="100x" />
                <BenchmarkRow pattern="Aggregations on 10M+ rows" raw="2.4s" opt="180ms" speed="13.3x" />
                <BenchmarkRow pattern="JSONB Search" raw="320ms" opt="8ms" speed="40x" />
                <BenchmarkRow pattern="Recursive CTEs" raw="890ms" opt="120ms" speed="7.4x" />
              </tbody>
            </table>
          </div>
        </GlassCard>
      </Section>

      <Footer />
    </main>
  );
}
