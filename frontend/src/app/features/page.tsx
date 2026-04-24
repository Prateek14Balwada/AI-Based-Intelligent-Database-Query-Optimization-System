import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { GlassCard, GradientText, Section } from '@/components/UI';
import { FeatureCard, CheckItem } from '@/components/Features';

export default function Features() {
  return (
    <main className="min-h-screen bg-[#050505] text-white">
      <Navbar activePage="features" />

      <Section className="pt-32">
        <div className="text-center mb-20">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 tracking-tight">
            Enterprise-Grade <GradientText>Features</GradientText>
          </h1>
          <p className="text-xl text-white/50 max-w-2xl mx-auto">
            Everything you need to scale your database performance without adding more hardware.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <FeatureCard 
            title="Semantic Query Analysis" 
            desc="Our AI doesn't just look at syntax. it understands the intent of your query and finds more efficient logical paths to the same data."
            icon="🧠"
          />
          <FeatureCard 
            title="Index Recommendations" 
            desc="Identify exactly which columns need GIN, GiST, or B-Tree indexes based on real-world query patterns and data distribution."
            icon="🗂️"
          />
          <FeatureCard 
            title="Anti-Pattern Detection" 
            desc="Automatically catch N+1 queries, unnecessary JOINs, and broad SELECT * statements that leak memory and bandwidth."
            icon="🛡️"
          />
          <FeatureCard 
            title="Auto-Refactoring" 
            desc="One-click refactoring for complex subqueries, window functions, and CTEs to leverage PostgreSQL's latest optimization engines."
            icon="✨"
          />
          <FeatureCard 
            title="Cost Prediction" 
            desc="Estimate the execution cost and IO impact of your queries before they hit production, preventing system-wide slowdowns."
            icon="💰"
          />
          <FeatureCard 
            title="CI/CD Integration" 
            desc="Plug the optimizer into your deployment pipeline to ensure no slow queries ever make it to your production branch."
            icon="🔄"
          />
        </div>
      </Section>

      <Section className="bg-white/[0.02] border-y border-white/5">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-6">Real-time Performance Monitoring</h2>
            <p className="text-white/60 mb-8 leading-relaxed">
              Our dashboard provides a live feed of your query performance metrics. Track execution times, 
              buffer hits, and row scans with granular precision.
            </p>
            <ul className="space-y-4">
              <CheckItem label="Visual Execution Plan Trees" />
              <CheckItem label="Buffer Cache Hit Ratio Analysis" />
              <CheckItem label="Wait Event Monitoring" />
            </ul>
          </div>
          <GlassCard className="p-4 aspect-video flex items-center justify-center relative overflow-hidden group text-white">
            <div className="absolute inset-0 bg-blue-500/10 blur-[80px] opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="w-full h-full border border-white/10 rounded-xl bg-black/40 flex items-center justify-center font-mono text-blue-400/40 italic">
              [Visual Analytics Mockup]
            </div>
          </GlassCard>
        </div>
      </Section>

      <Footer />
    </main>
  );
}
