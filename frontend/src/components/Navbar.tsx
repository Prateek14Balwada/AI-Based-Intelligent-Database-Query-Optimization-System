import React from 'react';

interface NavbarProps {
  activePage?: 'home' | 'features' | 'documentation' | 'benchmarks' | 'dashboard';
}

export default function Navbar({ activePage }: NavbarProps) {
  return (
    <nav className="fixed top-0 w-full z-50 px-6 py-4 flex justify-between items-center backdrop-blur-md border-b border-white/5">
      <a href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
        <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center font-bold text-white shadow-lg shadow-blue-500/20">
          Q
        </div>
        <span className="text-xl font-bold tracking-tight text-white">AI Query Optimizer</span>
      </a>
      
      <div className="hidden md:flex gap-8 text-sm font-medium">
        <NavLink href="/features" label="Features" active={activePage === 'features'} />
        <NavLink href="/documentation" label="Documentation" active={activePage === 'documentation'} />
        <NavLink href="/benchmarks" label="Benchmarks" active={activePage === 'benchmarks'} />
      </div>

      <div className="flex items-center gap-4">
        <a 
          href="/dashboard" 
          className={`px-5 py-2 rounded-full text-sm font-bold transition-all active:scale-95 ${
            activePage === 'dashboard' 
              ? 'bg-blue-600 text-white' 
              : 'bg-white text-black hover:bg-white/90'
          }`}
        >
          {activePage === 'dashboard' ? 'Dashboard' : 'Get Started'}
        </a>
      </div>
    </nav>
  );
}

function NavLink({ href, label, active }: { href: string; label: string; active?: boolean }) {
  return (
    <a 
      href={href} 
      className={`transition-colors ${
        active ? 'text-white' : 'text-white/60 hover:text-white'
      }`}
    >
      {label}
    </a>
  );
}
