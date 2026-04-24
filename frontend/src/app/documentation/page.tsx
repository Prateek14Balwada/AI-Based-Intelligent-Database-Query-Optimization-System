"use client";

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Sidebar, { DocSectionId } from '@/components/documentation/Sidebar';
import * as Content from '@/components/documentation/ContentSections';

export default function Documentation() {
  const [activeSection, setActiveSection] = useState<DocSectionId>('intro');

  return (
    <main className="min-h-screen bg-[#050505] text-white">
      <Navbar activePage="documentation" />

      <div className="max-w-7xl mx-auto px-6 pt-32 pb-20 flex flex-col lg:flex-row gap-12">
        <Sidebar activeSection={activeSection} onSectionChange={setActiveSection} />

        {/* Main Content Area */}
        <section className="flex-1 max-w-3xl">
          <div className="min-h-[600px] animate-in fade-in slide-in-from-bottom-4 duration-700">
            {activeSection === 'intro' && <Content.IntroContent />}
            {activeSection === 'quickstart' && <Content.QuickStartContent />}
            {activeSection === 'install' && <Content.InstallContent />}
            {activeSection === 'analysis' && <Content.AnalysisContent />}
            {activeSection === 'indexing' && <Content.IndexingContent />}
            {activeSection === 'refactoring' && <Content.RefactoringContent />}
            {activeSection === 'auth' && <Content.AuthContent />}
            {activeSection === 'endpoints' && <Content.EndpointsContent />}
            {activeSection === 'ratelimits' && <Content.RateLimitsContent />}
          </div>
        </section>
      </div>

      <Footer />
    </main>
  );
}
