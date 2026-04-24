import React from 'react';
import { GlassCard, Section } from '@/components/UI';

export default function FeaturePreview() {
  return (
    <Section>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <FeaturePreviewCard 
          title="Smart Indexing" 
          desc="Automatically detect missing indexes and redundant ones that slow down your writes."
          icon="🔍"
        />
        <FeaturePreviewCard 
          title="Query Refactoring" 
          desc="Get AI-generated suggestions to rewrite complex JOINs and subqueries for speed."
          icon="⚡"
        />
        <FeaturePreviewCard 
          title="Real-time Insights" 
          desc="Monitor execution plans and performance metrics in a beautiful dashboard."
          icon="📊"
        />
      </div>
    </Section>
  );
}

function FeaturePreviewCard({ title, desc, icon }: { title: string, desc: string, icon: string }) {
  return (
    <GlassCard className="p-8 group hover:border-blue-500/50 transition-all hover:translate-y-[-4px]">
      <div className="text-4xl mb-6">{icon}</div>
      <h3 className="text-xl font-bold mb-3 text-white">{title}</h3>
      <p className="text-white/50 leading-relaxed">{desc}</p>
    </GlassCard>
  );
}
