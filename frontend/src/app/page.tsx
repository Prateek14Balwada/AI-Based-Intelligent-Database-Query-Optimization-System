import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Hero from '@/components/home/Hero';
import FeaturePreview from '@/components/home/FeaturePreview';
import CodeDemo from '@/components/home/CodeDemo';

export default function Home() {
  return (
    <main className="min-h-screen bg-mesh relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-500/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/20 blur-[120px] rounded-full pointer-events-none" />

      <Navbar activePage="home" />
      
      <Hero />
      <FeaturePreview />
      <CodeDemo />

      <Footer />
    </main>
  );
}
