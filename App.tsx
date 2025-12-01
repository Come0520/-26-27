import React from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import DiagnosisSection from './components/DiagnosisSection';
import StrategySection from './components/StrategySection';
import OrgChartSection from './components/OrgChartSection';
import ActionPlanSection from './components/ActionPlanSection';
import ImplementationSection from './components/ImplementationSection';
import MilestoneSection from './components/MilestoneSection';
import ValuesSection from './components/ValuesSection';

function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 antialiased selection:bg-cyan-200 selection:text-cyan-900 relative">
      
      {/* GLOBAL BACKGROUND - Continuous Gradient */}
      <div className="fixed inset-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        {/* Base Gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-50 via-blue-50/30 to-slate-100"></div>
        
        {/* Animated Blobs */}
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-purple-200/40 rounded-full mix-blend-multiply filter blur-[80px] opacity-40 animate-blob"></div>
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-cyan-200/40 rounded-full mix-blend-multiply filter blur-[80px] opacity-40 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-0 left-1/3 w-[600px] h-[600px] bg-blue-200/40 rounded-full mix-blend-multiply filter blur-[80px] opacity-40 animate-blob animation-delay-4000"></div>
        
        {/* Noise Texture */}
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'url("https://grainy-gradients.vercel.app/noise.svg")' }}></div>
      </div>

      <Navigation />
      
      <main className="relative z-10">
        <Hero />
        <DiagnosisSection />
        <StrategySection />
        <OrgChartSection />
        <ActionPlanSection />
        <ImplementationSection />
        <MilestoneSection />
        <ValuesSection />
      </main>
      
      <footer className="relative z-10 py-8 text-center text-slate-500 text-xs bg-slate-950/90 border-t border-slate-900 backdrop-blur-md">
        <p>&copy; 2025 罗莱软装 · 圣都组. Internal Use Only.</p>
      </footer>
    </div>
  );
}

export default App;