import React from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import DiagnosisSection from './components/DiagnosisSection';
import StrategySection from './components/StrategySection';
import ActionPlanSection from './components/ActionPlanSection';
import ImplementationSection from './components/ImplementationSection';
import MilestoneSection from './components/MilestoneSection';
import ValuesSection from './components/ValuesSection';

function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 antialiased selection:bg-blue-200 selection:text-blue-900">
      <Navigation />
      
      <main>
        <Hero />
        <DiagnosisSection />
        <StrategySection />
        <ActionPlanSection />
        <ImplementationSection />
        <MilestoneSection />
        <ValuesSection />
      </main>
      
      <footer className="py-8 text-center text-slate-400 text-xs bg-slate-950">
        <p>&copy; 2025 罗莱软装 · 圣都组. Internal Use Only.</p>
      </footer>
    </div>
  );
}

export default App;