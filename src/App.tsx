import React, { useState } from 'react';
import { HeaderHero } from './components/HeaderHero';
import { FeatureBlocks } from './components/FeatureBlocks';
import { MobileAppSection } from './components/MobileAppSection';
import { SuperDuolingoSection } from './components/SuperDuolingoSection';
import { EnglishTestSection } from './components/EnglishTestSection';
import { BottomCtaSection } from './components/BottomCtaSection';
import { Footer } from './components/Footer';
import { LanguageSelectScreen } from './components/LanguageSelectScreen';
import { LevelSelectScreen } from './components/LevelSelectScreen';
import { LearningPathScreen } from './components/LearningPathScreen';
import { AVAILABLE_LANGUAGES, AppScreen, LanguageOption, LevelChoice } from './types/flow';

export function App() {
  const [currentScreen, setCurrentScreen] = useState<AppScreen>('landing');
  const [selectedLanguage, setSelectedLanguage] = useState<LanguageOption | null>(null);
  const [levelChoice, setLevelChoice] = useState<LevelChoice>('beginner');
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);

  const handleStart = () => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setCurrentScreen('language-select');
  };

  const handleSelectLanguage = (language: LanguageOption) => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setSelectedLanguage(language);
    setCurrentScreen('level-select');
  };

  const handleLanguageBarSelect = (langName: string) => {
    const match = AVAILABLE_LANGUAGES.find(
      (l) => l.name.toLowerCase() === langName.toLowerCase()
    );
    if (match) {
      handleSelectLanguage(match);
    } else {
      handleStart();
    }
  };

  const handleBackToLanding = () => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setCurrentScreen('landing');
  };

  const handleBackToLanguages = () => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setCurrentScreen('language-select');
  };

  const handleLevelComplete = (choice: LevelChoice) => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setLevelChoice(choice);
    setCurrentScreen('learning-path');
  };

  const handleStartLesson = (lessonId: string) => {
    setActiveLessonId(lessonId);
    console.log('onStartLesson tetiklendi:', {
      lessonId,
      language: selectedLanguage?.name,
      levelChoice,
    });
  };

  return (
    <div className="min-h-screen w-full bg-white text-[#4B4B4B] font-duo overflow-x-hidden">
      {currentScreen === 'landing' && (
        <>
          <HeaderHero
            onStart={handleStart}
            onSelectLanguage={handleLanguageBarSelect}
          />
          <main>
            <div className="relative bg-white">
              <FeatureBlocks />
              <MobileAppSection />
            </div>
            <SuperDuolingoSection />
            <EnglishTestSection />
            <BottomCtaSection onStart={handleStart} />
          </main>
          <Footer />
        </>
      )}

      {currentScreen === 'language-select' && (
        <LanguageSelectScreen
          onSelectLanguage={handleSelectLanguage}
          onBackToHome={handleBackToLanding}
        />
      )}

      {currentScreen === 'level-select' && selectedLanguage && (
        <LevelSelectScreen
          selectedLanguage={selectedLanguage}
          onBack={handleBackToLanguages}
          onComplete={handleLevelComplete}
          onReturnToHome={handleBackToLanding}
        />
      )}

      {currentScreen === 'learning-path' && selectedLanguage && (
        <LearningPathScreen
          selectedLanguage={selectedLanguage}
          levelChoice={levelChoice}
          onStartLesson={handleStartLesson}
          onChangeLanguage={handleBackToLanguages}
          onReturnToHome={handleBackToLanding}
        />
      )}
    </div>
  );
}

export default App;
