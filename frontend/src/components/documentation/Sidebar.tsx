import React from 'react';

export type DocSectionId = 
  | 'intro' | 'quickstart' | 'install' 
  | 'analysis' | 'indexing' | 'refactoring' 
  | 'auth' | 'endpoints' | 'ratelimits';

interface SidebarProps {
  activeSection: DocSectionId;
  onSectionChange: (id: DocSectionId) => void;
}

export default function Sidebar({ activeSection, onSectionChange }: SidebarProps) {
  return (
    <aside className="w-full lg:w-64 flex flex-col gap-8 shrink-0">
      <DocNavGroup title="Getting Started">
        <DocLink 
          label="Introduction" 
          active={activeSection === 'intro'} 
          onClick={() => onSectionChange('intro')} 
        />
        <DocLink 
          label="Quick Start Guide" 
          active={activeSection === 'quickstart'} 
          onClick={() => onSectionChange('quickstart')} 
        />
        <DocLink 
          label="Installation" 
          active={activeSection === 'install'} 
          onClick={() => onSectionChange('install')} 
        />
      </DocNavGroup>
      
      <DocNavGroup title="Core Concepts">
        <DocLink 
          label="Query Analysis" 
          active={activeSection === 'analysis'} 
          onClick={() => onSectionChange('analysis')} 
        />
        <DocLink 
          label="Indexing Strategies" 
          active={activeSection === 'indexing'} 
          onClick={() => onSectionChange('indexing')} 
        />
        <DocLink 
          label="Refactoring Engine" 
          active={activeSection === 'refactoring'} 
          onClick={() => onSectionChange('refactoring')} 
        />
      </DocNavGroup>
      
      <DocNavGroup title="API Reference">
        <DocLink 
          label="Authentication" 
          active={activeSection === 'auth'} 
          onClick={() => onSectionChange('auth')} 
        />
        <DocLink 
          label="Endpoints" 
          active={activeSection === 'endpoints'} 
          onClick={() => onSectionChange('endpoints')} 
        />
        <DocLink 
          label="Rate Limits" 
          active={activeSection === 'ratelimits'} 
          onClick={() => onSectionChange('ratelimits')} 
        />
      </DocNavGroup>
    </aside>
  );
}

function DocNavGroup({ title, children }: { title: string, children: React.ReactNode }) {
  return (
    <div>
      <h4 className="text-xs font-bold text-white/30 uppercase tracking-widest mb-4">{title}</h4>
      <nav className="flex flex-col gap-2">
        {children}
      </nav>
    </div>
  );
}

function DocLink({ label, active, onClick }: { label: string, active: boolean, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`text-sm py-1 text-left transition-colors ${active ? 'text-blue-400 font-bold' : 'text-white/40 hover:text-white'}`}
    >
      {label}
    </button>
  );
}
