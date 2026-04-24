import React from 'react';

export default function DashboardSidebar() {
  return (
    <aside className="w-64 border-r border-white/5 p-6 hidden lg:flex flex-col gap-8 bg-[#050505]">
      <a href="/" className="flex items-center gap-2 mb-4 hover:opacity-80 transition-opacity">
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center font-bold text-white">Q</div>
        <span className="font-bold tracking-tight text-white">Optimizer AI</span>
      </a>
      
      <nav className="flex flex-col gap-2">
        <NavItem icon="🏠" label="Overview" active />
        <NavItem icon="⚡" label="Optimization" />
        <NavItem icon="📜" label="History" />
        <NavItem icon="⚙️" label="Settings" />
      </nav>

      <div className="mt-auto glass-card p-4 text-xs text-white/40 leading-relaxed">
        Logged in as <br />
        <span className="text-white/80 font-medium">demo-user@postgres.ai</span>
      </div>
    </aside>
  );
}

function NavItem({ icon, label, active = false }: { icon: string, label: string, active?: boolean }) {
  return (
    <a href="#" className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
      active ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' : 'text-white/50 hover:text-white hover:bg-white/5'
    }`}>
      <span className="text-lg">{icon}</span>
      <span className="text-sm font-medium">{label}</span>
    </a>
  );
}
