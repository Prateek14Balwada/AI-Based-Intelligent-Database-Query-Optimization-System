import React from 'react';
import { GlassCard } from '../UI';
import { Step, CodeBlock, StrategyCard, RefactorItem, Endpoint } from './DocComponents';

export function IntroContent() {
  return (
    <>
      <h1 className="text-4xl font-bold mb-6">Introduction</h1>
      <p className="text-white/60 text-lg mb-8 leading-relaxed">
        The **AI Query Optimizer** is a next-generation tool designed to bridge the gap between 
        complex database performance tuning and modern application development. By utilizing 
        advanced machine learning, we identify bottlenecks that traditional optimizers miss.
      </p>
      <h2 className="text-2xl font-bold mb-4 mt-12">Core Philosophy</h2>
      <p className="text-white/60 mb-6 leading-relaxed">
        Traditional database optimizers use rigid heuristics. Our system uses semantic understanding 
        to interpret your query's intent, allowing it to suggest refactorings that change the 
        structure of the query for 10x or even 100x speedups.
      </p>
      <GlassCard className="p-6 bg-blue-500/5 border-blue-500/20">
        <h4 className="text-blue-400 font-bold mb-2">🚀 Why use this?</h4>
        <p className="text-sm text-blue-100/60 leading-relaxed italic">
          Reduce infrastructure costs, improve user retention through speed, and free up your 
          DBAs from manual performance tuning.
        </p>
      </GlassCard>
    </>
  );
}

export function QuickStartContent() {
  return (
    <>
      <h1 className="text-4xl font-bold mb-6">Quick Start Guide</h1>
      <p className="text-white/60 text-lg mb-8">Get up and running with query optimization in under 2 minutes.</p>
      <div className="space-y-8">
        <Step number="1" title="Get your API Key">
          Create an account and navigate to settings to generate your personal access token.
        </Step>
        <Step number="2" title="Paste Your SQL">
          Go to the Dashboard and paste a query that is currently running slowly in your environment.
        </Step>
        <Step number="3" title="Review Analysis">
          Our AI will provide an execution plan visualization and a refactored SQL statement.
        </Step>
        <Step number="4" title="Deploy Changes">
          Copy the optimized SQL and apply it to your application code.
        </Step>
      </div>
    </>
  );
}

export function InstallContent() {
  return (
    <>
      <h1 className="text-4xl font-bold mb-6">Installation</h1>
      <p className="text-white/60 mb-8">Install our CLI tool to integrate optimization directly into your terminal or CI/CD.</p>
      <CodeBlock title="Shell" code="npm install -g @optimizer-ai/cli" />
      <h2 className="text-2xl font-bold mb-4 mt-12">Configuration</h2>
      <p className="text-white/60 mb-4">Initialize the CLI with your API key:</p>
      <CodeBlock title="Shell" code="optimizer-ai init --key YOUR_API_KEY" />
    </>
  );
}

export function AnalysisContent() {
  return (
    <>
      <h1 className="text-4xl font-bold mb-6">Query Analysis</h1>
      <p className="text-white/60 mb-6 leading-relaxed">
        Our analysis engine breaks down your query into a logical tree. It checks for:
      </p>
      <ul className="list-disc list-inside space-y-3 text-white/60 mb-8">
        <li>Redundant JOIN operations</li>
        <li>Sub-optimal WHERE clause ordering</li>
        <li>Missing full-text search capabilities</li>
        <li>Inefficient aggregation groupings</li>
      </ul>
      <h2 className="text-2xl font-bold mb-4">The Logic Tree</h2>
      <div className="glass-card p-12 flex items-center justify-center text-blue-400/20 italic font-mono border-dashed">
        [Interactive Tree Visualization Placeholder]
      </div>
    </>
  );
}

export function IndexingContent() {
  return (
    <>
      <h1 className="text-4xl font-bold mb-6">Indexing Strategies</h1>
      <p className="text-white/60 mb-8 leading-relaxed">
        Not all indexes are created equal. Our system suggests specific index types based on 
        the operations detected in your workload.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <StrategyCard type="GIN" useCase="JSONB & Array searching" />
        <StrategyCard type="BRIN" useCase="Large sequential datasets" />
        <StrategyCard type="B-Tree" useCase="Equality & Range queries" />
        <StrategyCard type="Hash" useCase="Fast equality-only matching" />
      </div>
    </>
  );
}

export function RefactoringContent() {
  return (
    <>
      <h1 className="text-4xl font-bold mb-6">Refactoring Engine</h1>
      <p className="text-white/60 mb-8 leading-relaxed">
        Our engine can transform complex queries into performant ones by using:
      </p>
      <ul className="space-y-6">
        <RefactorItem 
          title="CTE to Subquery conversion" 
          desc="Sometimes CTEs (WITH statements) act as optimization fences. We identify when to inline them." 
        />
        <RefactorItem 
          title="UNION ALL vs UNION" 
          desc="Automatically detect when duplicate removal isn't needed, saving expensive sort operations." 
        />
        <RefactorItem 
          title="Window Function optimization" 
          desc="Refactor complex self-joins into efficient window functions like ROW_NUMBER() or LEAD()." 
        />
      </ul>
    </>
  );
}

export function AuthContent() {
  return (
    <>
      <h1 className="text-4xl font-bold mb-6">Authentication</h1>
      <p className="text-white/60 mb-6">We use Bearer Token authentication for all API requests.</p>
      <CodeBlock title="HTTP Header" code="Authorization: Bearer <your_api_token>" />
      <h2 className="text-2xl font-bold mb-4 mt-12">Token Scopes</h2>
      <p className="text-white/60 mb-4 text-sm font-mono">read:queries, write:optimizations, read:history</p>
    </>
  );
}

export function EndpointsContent() {
  return (
    <>
      <h1 className="text-4xl font-bold mb-6">Endpoints</h1>
      <div className="space-y-12">
        <Endpoint 
          method="POST" 
          path="/api/v1/optimize" 
          desc="Submit a raw SQL query for analysis and optimization." 
        />
        <Endpoint 
          method="GET" 
          path="/api/v1/history" 
          desc="Retrieve a list of previously analyzed queries." 
        />
        <Endpoint 
          method="GET" 
          path="/api/v1/stats" 
          desc="Get aggregate performance savings for your account." 
        />
      </div>
    </>
  );
}

export function RateLimitsContent() {
  return (
    <>
      <h1 className="text-4xl font-bold mb-6">Rate Limits</h1>
      <p className="text-white/60 mb-8 leading-relaxed">
        To ensure stability for all users, we enforce the following rate limits based on your tier:
      </p>
      <table className="w-full text-left border-collapse glass-card overflow-hidden">
        <thead>
          <tr className="bg-white/5 text-[10px] uppercase font-bold tracking-widest text-white/30 border-b border-white/10">
            <th className="px-6 py-4">Tier</th>
            <th className="px-6 py-4">Requests / Min</th>
            <th className="px-6 py-4">Max Concurrent</th>
          </tr>
        </thead>
        <tbody className="text-sm text-white/60 divide-y divide-white/5">
          <tr>
            <td className="px-6 py-4 font-bold text-white">Free</td>
            <td className="px-6 py-4">10</td>
            <td className="px-6 py-4">1</td>
          </tr>
          <tr>
            <td className="px-6 py-4 font-bold text-blue-400">Pro</td>
            <td className="px-6 py-4">100</td>
            <td className="px-6 py-4">10</td>
          </tr>
          <tr>
            <td className="px-6 py-4 font-bold text-purple-400">Enterprise</td>
            <td className="px-6 py-4">Unlimited</td>
            <td className="px-6 py-4">Custom</td>
          </tr>
        </tbody>
      </table>
    </>
  );
}
