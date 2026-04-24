"use client";

import React, { useState } from 'react';
import DashboardSidebar from '@/components/DashboardSidebar';
import { GlassCard, Section } from '@/components/UI';

export default function Dashboard() {
  const [query, setQuery] = useState('');
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleOptimize = async () => {
    if (!query) return;
    setIsOptimizing(true);
    
    // Simulate API call
    setTimeout(() => {
      setResult({
        optimized: `SELECT id, name, email FROM users \nWHERE created_at > '2023-01-01' \nAND email @@ to_tsquery('gmail.com');`,
        improvement: '84%',
        executionTime: '12ms',
        originalTime: '75ms',
        explanation: 'The original query used a LIKE pattern with a leading wildcard, which prevents index usage. The optimized version uses a GIN index with full-text search, reducing the scan time significantly.'
      });
      setIsOptimizing(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white flex">
      <DashboardSidebar />

      {/* Main Content */}
      <main className="flex-1 p-8 lg:p-12 overflow-y-auto">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-bold mb-2">Query Optimization</h1>
            <p className="text-white/40 text-sm">Analyze and refactor your SQL for maximum performance.</p>
          </div>
          <button className="px-4 py-2 bg-blue-600 rounded-xl text-sm font-bold hover:bg-blue-500 transition-all active:scale-95">
            + New Analysis
          </button>
        </header>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
          {/* Input Section */}
          <div className="xl:col-span-7 flex flex-col gap-6">
            <GlassCard className="flex flex-col overflow-hidden h-[400px]">
              <div className="bg-white/5 px-6 py-3 border-b border-white/5 flex items-center justify-between">
                <span className="text-xs font-mono text-white/40 uppercase tracking-widest">Input SQL Query</span>
                <span className="text-[10px] text-blue-400 font-bold uppercase tracking-widest bg-blue-500/10 px-2 py-0.5 rounded">PostgreSQL</span>
              </div>
              <textarea 
                className="flex-1 bg-transparent p-6 font-mono text-sm resize-none focus:outline-none text-blue-100/90 leading-relaxed"
                placeholder="-- Paste your slow query here...
SELECT * FROM orders 
JOIN users ON orders.user_id = users.id 
WHERE users.email LIKE '%gmail.com'..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <div className="p-4 border-t border-white/5 bg-white/[0.02] flex justify-end">
                <button 
                  onClick={handleOptimize}
                  disabled={isOptimizing || !query}
                  className={`px-6 py-2 rounded-xl font-bold text-sm transition-all flex items-center gap-2 ${
                    isOptimizing ? 'bg-white/10 text-white/40 cursor-not-allowed' : 'bg-white text-black hover:bg-white/90 active:scale-95'
                  }`}
                >
                  {isOptimizing ? <Loader /> : <>🚀 Optimize Query</>}
                </button>
              </div>
            </GlassCard>

            <div className="grid grid-cols-3 gap-4">
              <StatCard label="Latency Reduc." value={result ? '84%' : '--'} active={!!result} />
              <StatCard label="Memory Opt." value={result ? '12.4MB' : '--'} active={!!result} />
              <StatCard label="Index Rec." value={result ? '2 Found' : '--'} active={!!result} />
            </div>
          </div>

          {/* Results Section */}
          <div className="xl:col-span-5">
            {!result && !isOptimizing ? (
              <EmptyState />
            ) : isOptimizing ? (
              <LoadingState />
            ) : (
              <div className="flex flex-col gap-6 h-full">
                <GlassCard className="border-blue-500/30 bg-blue-500/[0.02]">
                  <div className="p-6 border-b border-white/5">
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-xs font-bold text-green-400 uppercase tracking-widest flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                        Optimization Found
                      </span>
                      <span className="text-2xl font-bold text-white">{result.improvement} Faster</span>
                    </div>
                    <div className="flex gap-4">
                      <ComparisonMetric label="Before" value={result.originalTime} color="text-red-400" />
                      <ComparisonMetric label="After" value={result.executionTime} color="text-green-400" />
                    </div>
                  </div>
                  <div className="p-6">
                    <h4 className="text-xs font-bold text-white/40 uppercase mb-3">Optimized SQL</h4>
                    <pre className="font-mono text-sm text-blue-100/90 leading-relaxed bg-black/40 p-4 rounded-xl overflow-x-auto border border-white/5">
                      <code>{result.optimized}</code>
                    </pre>
                  </div>
                </GlassCard>

                <GlassCard className="p-6 flex-1">
                  <h4 className="text-xs font-bold text-white/40 uppercase mb-4 tracking-widest">AI Explanation</h4>
                  <p className="text-sm text-white/60 leading-relaxed italic">
                    "{result.explanation}"
                  </p>
                </GlassCard>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

// Sub-components for better organization
function Loader() {
  return (
    <>
      <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
      Analyzing...
    </>
  );
}

function StatCard({ label, value, active }: { label: string, value: string, active: boolean }) {
  return (
    <GlassCard className={`p-4 transition-all duration-500 ${active ? 'border-white/20' : 'opacity-50'}`}>
      <div className="text-[10px] text-white/40 uppercase tracking-widest mb-1">{label}</div>
      <div className={`text-xl font-bold ${active ? 'text-white' : 'text-white/20'}`}>{value}</div>
    </GlassCard>
  );
}

function EmptyState() {
  return (
    <GlassCard className="h-full flex flex-col items-center justify-center p-12 text-center border-dashed border-white/10 bg-transparent">
      <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center text-3xl mb-6">✨</div>
      <h3 className="text-xl font-bold mb-2">Ready to Optimize</h3>
      <p className="text-white/40 text-sm max-w-[280px]">Submit a query on the left to see AI-powered suggestions and performance metrics.</p>
    </GlassCard>
  );
}

function LoadingState() {
  return (
    <GlassCard className="h-full flex flex-col items-center justify-center p-12 text-center animate-pulse">
      <div className="w-16 h-16 rounded-full bg-blue-500/10 flex items-center justify-center text-3xl mb-6">🤖</div>
      <h3 className="text-xl font-bold mb-2">AI is Thinking</h3>
      <p className="text-white/40 text-sm">Generating execution plans and identifying bottlenecks...</p>
    </GlassCard>
  );
}

function ComparisonMetric({ label, value, color }: { label: string, value: string, color: string }) {
  return (
    <div className="flex-1 bg-white/5 rounded-xl p-3">
      <div className="text-[10px] text-white/30 uppercase mb-1">{label}</div>
      <div className={`text-sm font-bold ${color}`}>{value}</div>
    </div>
  );
}
