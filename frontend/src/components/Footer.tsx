import React from 'react';

export default function Footer() {
  return (
    <footer className="py-12 border-t border-white/5 text-center bg-[#050505]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center font-bold text-xs text-white">Q</div>
            <span className="font-bold tracking-tight text-white">AI Query Optimizer</span>
          </div>
          <div className="flex gap-8 text-sm text-white/40">
            <a href="/features" className="hover:text-white transition-colors">Features</a>
            <a href="/documentation" className="hover:text-white transition-colors">Docs</a>
            <a href="/benchmarks" className="hover:text-white transition-colors">Benchmarks</a>
            <a href="/dashboard" className="hover:text-white transition-colors">Dashboard</a>
          </div>
        </div>
        <div className="text-white/20 text-xs tracking-widest uppercase">
          © {new Date().getFullYear()} AI-Based Intelligent Database Query Optimization System.
        </div>
      </div>
    </footer>
  );
}
