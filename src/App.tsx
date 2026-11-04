import React from 'react';
import { HeaderHero } from './components/HeaderHero';
import { FeatureBlocks } from './components/FeatureBlocks';
import { MobileAppSection } from './components/MobileAppSection';
import { SuperDuolingoSection } from './components/SuperDuolingoSection';
import { EnglishTestSection } from './components/EnglishTestSection';
import { BottomCtaSection } from './components/BottomCtaSection';
import { Footer } from './components/Footer';

export function App() {
  return (
    <div className="min-h-screen w-full bg-white text-[#4B4B4B] font-duo overflow-x-hidden">
      <HeaderHero />
      <main>
        <div className="relative bg-white">
          <FeatureBlocks />
          <MobileAppSection />
        </div>
        <SuperDuolingoSection />
        <EnglishTestSection />
        <BottomCtaSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
