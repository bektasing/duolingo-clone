import React, { useState } from 'react';
import { LanguageOption, LevelChoice } from '../types/flow';

interface LevelSelectScreenProps {
  selectedLanguage: LanguageOption;
  onBack: () => void;
  onComplete: (choice: LevelChoice) => void;
  onReturnToHome: () => void;
}

const DATIVE_LANGUAGE_NAMES: Record<string, string> = {
  en: 'İngilizceye',
  de: 'Almancaya',
  fr: 'Fransızcaya',
  es: 'İspanyolcaya',
  it: 'İtalyancaya',
  ru: 'Rusçaya',
  ko: 'Koreceye',
  ja: 'Japoncaya',
  pt: 'Portekizceye',
  zh: 'Çinceye',
  chess: 'Satranca',
};

export const LevelSelectScreen: React.FC<LevelSelectScreenProps> = ({
  selectedLanguage,
  onBack,
  onComplete,
  onReturnToHome,
}) => {
  const [selectedOption, setSelectedOption] = useState<LevelChoice | null>(null);
  const [completedState, setCompletedState] = useState<LevelChoice | null>(null);

  const getQuestionText = () => {
    const dative = DATIVE_LANGUAGE_NAMES[selectedLanguage.id] || `${selectedLanguage.name} diline`;
    return `${dative} yeni mi başlıyorsun, yoksa biraz biliyor musun?`;
  };

  const handleContinue = () => {
    if (!selectedOption) return;
    setCompletedState(selectedOption);
    onComplete(selectedOption);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col font-duo justify-between">
      {/* Top Header with Progress Bar */}
      <header className="border-b-2 border-[#E5E5E5] bg-white sticky top-0 z-20">
        <div className="flex items-center justify-between h-[70px] px-[16px] md:px-[40px] max-w-[988px] mx-auto w-full gap-[20px]">
          {/* Back Button */}
          <button
            type="button"
            onClick={onBack}
            aria-label="Önceki ekrana dön"
            className="w-[40px] h-[40px] rounded-xl border-2 border-[#E5E5E5] border-b-4 hover:bg-[#F7F7F7] active:border-b-2 active:translate-y-[2px] transition-all flex items-center justify-center text-[#AFAFAF] hover:text-[#4B4B4B] cursor-pointer bg-white flex-shrink-0"
          >
            <svg className="w-[18px] h-[18px]" fill="none" viewBox="0 0 16 16">
              <path
                d="M10 2L4 8L10 14"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2.5"
              />
            </svg>
          </button>

          {/* Duolingo Progress Bar */}
          <div className="flex-1 max-w-[500px]">
            <div className="w-full bg-[#E5E5E5] h-[16px] rounded-full overflow-hidden relative">
              <div
                className="bg-[#58CC02] h-full rounded-full transition-all duration-500 relative"
                style={{ width: completedState ? '100%' : '50%' }}
              >
                {/* Shiny highlight */}
                <div className="absolute top-[3px] left-[6px] right-[6px] h-[4px] bg-white/30 rounded-full" />
              </div>
            </div>
          </div>

          {/* Selected Language Pill */}
          <div className="flex items-center gap-[8px] bg-[#F7F7F7] border-2 border-[#E5E5E5] px-[12px] py-[6px] rounded-full flex-shrink-0">
            <img
              src={selectedLanguage.flag}
              alt=""
              width={24}
              height={18}
              className="w-[24px] h-[18px] object-contain block"
            />
            <span className="text-[14px] font-bold text-[#4B4B4B] hidden sm:inline">
              {selectedLanguage.name}
            </span>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col items-center justify-center max-w-[680px] mx-auto w-full px-[20px] py-[40px]">
        {/* Duo Mascot + Speech Bubble */}
        <div className="flex flex-col sm:flex-row items-center sm:items-center gap-[20px] mb-[36px] w-full">
          {/* Duo Mascot SVG Illustration */}
          <div className="w-[104px] h-[104px] flex-shrink-0 relative flex items-center justify-center">
            <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
              {/* Feet */}
              <ellipse cx="45" cy="108" rx="10" ry="5" fill="#FF9600" />
              <ellipse cx="75" cy="108" rx="10" ry="5" fill="#FF9600" />
              {/* Body */}
              <path
                d="M25 62 C25 30, 95 30, 95 62 C95 92, 82 106, 60 106 C38 106, 25 92, 25 62 Z"
                fill="#58CC02"
              />
              {/* Ears / Tufts */}
              <path d="M28 42 C22 25, 38 22, 45 34 Z" fill="#58CC02" />
              <path d="M92 42 C98 25, 82 22, 75 34 Z" fill="#58CC02" />
              {/* Belly Feathers */}
              <ellipse cx="60" cy="85" rx="22" ry="15" fill="#89E219" />
              <path d="M50 78 Q60 83 70 78" stroke="#58CC02" strokeWidth="3" fill="none" strokeLinecap="round" />
              <path d="M53 86 Q60 91 67 86" stroke="#58CC02" strokeWidth="3" fill="none" strokeLinecap="round" />
              {/* Wings */}
              <path d="M26 58 C12 65, 14 85, 28 84 Z" fill="#58CC02" />
              <path d="M94 58 C108 65, 106 85, 92 84 Z" fill="#58CC02" />
              {/* Eye Mask */}
              <circle cx="46" cy="54" r="15" fill="#89E219" />
              <circle cx="74" cy="54" r="15" fill="#89E219" />
              {/* Eyes White */}
              <circle cx="46" cy="54" r="11" fill="#FFFFFF" />
              <circle cx="74" cy="54" r="11" fill="#FFFFFF" />
              {/* Pupils */}
              <circle cx="48" cy="54" r="5.5" fill="#4B4B4B" />
              <circle cx="72" cy="54" r="5.5" fill="#4B4B4B" />
              {/* Eye Highlights */}
              <circle cx="46" cy="51.5" r="2" fill="#FFFFFF" />
              <circle cx="70" cy="51.5" r="2" fill="#FFFFFF" />
              {/* Beak */}
              <path d="M54 59 Q60 55 66 59 L60 68 Z" fill="#FF9600" />
              <path d="M56 59 Q60 57 64 59" stroke="#FFC800" strokeWidth="2" fill="none" strokeLinecap="round" />
            </svg>
          </div>

          {/* Speech Bubble */}
          <div className="relative bg-white border-2 border-[#E5E5E5] border-b-4 rounded-[20px] p-[20px] md:p-[24px] flex-1">
            {/* Bubble pointer (tail) for desktop */}
            <div className="hidden sm:block absolute -left-[11px] top-1/2 -translate-y-1/2 w-0 h-0 border-t-[9px] border-t-transparent border-b-[9px] border-b-transparent border-r-[11px] border-r-[#E5E5E5]" />
            <div className="hidden sm:block absolute -left-[8px] top-1/2 -translate-y-1/2 w-0 h-0 border-t-[9px] border-t-transparent border-b-[9px] border-b-transparent border-r-[9px] border-r-white" />

            {/* Question Text */}
            <h1 className="text-[#4B4B4B] font-feather text-[20px] md:text-[23px] leading-[1.35] m-0">
              {getQuestionText()}
            </h1>
          </div>
        </div>

        {/* 2 Level Options */}
        <div className="flex flex-col gap-[16px] w-full">
          {/* Option 1: Sıfırdan Başla */}
          <button
            type="button"
            onClick={() => setSelectedOption('beginner')}
            className={`group relative flex items-center justify-between p-[20px] rounded-[20px] border-2 border-b-4 transition-all cursor-pointer text-left w-full outline-none select-none ${
              selectedOption === 'beginner'
                ? 'border-[#84D8FF] bg-[#DDF4FF] border-b-[#1CB0F6]'
                : 'border-[#E5E5E5] bg-white hover:border-[#84D8FF] hover:bg-[#F7FAFC] active:translate-y-[2px] active:border-b-2'
            }`}
          >
            <div className="flex items-center gap-[18px]">
              {/* Sprout / Beginner Icon */}
              <div
                className={`w-[58px] h-[58px] rounded-2xl flex items-center justify-center flex-shrink-0 transition-colors ${
                  selectedOption === 'beginner' ? 'bg-[#58CC02] text-white' : 'bg-[#EAFADC] text-[#58CC02]'
                }`}
              >
                <svg className="w-[32px] h-[32px]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.4"
                    d="M12 20V10m0 0C12 7 9.5 4.5 6 4.5c0 3.5 2.5 5.5 6 5.5zm0 0c0-3 2.5-5.5 6-5.5 0 3.5-2.5 5.5-6 5.5zM7 20h10"
                  />
                </svg>
              </div>

              {/* Text Info */}
              <div>
                <div className="flex items-center gap-[10px] mb-[4px]">
                  <span className="font-bold text-[19px] md:text-[20px] text-[#4B4B4B]">
                    Sıfırdan başla
                  </span>
                  <span className="bg-[#58CC02]/15 text-[#58A700] text-[11px] font-extrabold uppercase px-[8px] py-[2px] rounded-md tracking-wider">
                    A1 Seviyesi
                  </span>
                </div>
                <p className="text-[#777777] text-[14px] md:text-[15px] font-semibold m-0">
                  İlk defa öğreniyorum, en temel derslerle başlayalım.
                </p>
              </div>
            </div>

            {/* Custom Radio Circle */}
            <div
              className={`w-[26px] h-[26px] rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ml-[12px] ${
                selectedOption === 'beginner'
                  ? 'border-[#1CB0F6] bg-[#1CB0F6]'
                  : 'border-[#E5E5E5] bg-white group-hover:border-[#84D8FF]'
              }`}
            >
              {selectedOption === 'beginner' && (
                <svg className="w-[14px] h-[14px] text-white" fill="none" viewBox="0 0 16 16">
                  <path
                    d="M3 8L6.5 11.5L13 5"
                    stroke="currentColor"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </div>
          </button>

          {/* Option 2: Seviyeni Test Et */}
          <button
            type="button"
            onClick={() => setSelectedOption('test')}
            className={`group relative flex items-center justify-between p-[20px] rounded-[20px] border-2 border-b-4 transition-all cursor-pointer text-left w-full outline-none select-none ${
              selectedOption === 'test'
                ? 'border-[#84D8FF] bg-[#DDF4FF] border-b-[#1CB0F6]'
                : 'border-[#E5E5E5] bg-white hover:border-[#84D8FF] hover:bg-[#F7FAFC] active:translate-y-[2px] active:border-b-2'
            }`}
          >
            <div className="flex items-center gap-[18px]">
              {/* Compass / Path Icon */}
              <div
                className={`w-[58px] h-[58px] rounded-2xl flex items-center justify-center flex-shrink-0 transition-colors ${
                  selectedOption === 'test' ? 'bg-[#1CB0F6] text-white' : 'bg-[#E5F6FD] text-[#1CB0F6]'
                }`}
              >
                <svg className="w-[32px] h-[32px]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <circle cx="12" cy="12" r="9" strokeWidth="2.2" />
                  <polygon
                    points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"
                    strokeWidth="2.2"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              {/* Text Info */}
              <div>
                <div className="flex items-center gap-[10px] mb-[4px]">
                  <span className="font-bold text-[19px] md:text-[20px] text-[#4B4B4B]">
                    Seviyeni test et
                  </span>
                  <span className="bg-[#1CB0F6]/15 text-[#1899D6] text-[11px] font-extrabold uppercase px-[8px] py-[2px] rounded-md tracking-wider">
                    Hızlı Test
                  </span>
                </div>
                <p className="text-[#777777] text-[14px] md:text-[15px] font-semibold m-0">
                  Daha önce öğrendim, seviyemi belirlemek için teste gir.
                </p>
              </div>
            </div>

            {/* Custom Radio Circle */}
            <div
              className={`w-[26px] h-[26px] rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ml-[12px] ${
                selectedOption === 'test'
                  ? 'border-[#1CB0F6] bg-[#1CB0F6]'
                  : 'border-[#E5E5E5] bg-white group-hover:border-[#84D8FF]'
              }`}
            >
              {selectedOption === 'test' && (
                <svg className="w-[14px] h-[14px] text-white" fill="none" viewBox="0 0 16 16">
                  <path
                    d="M3 8L6.5 11.5L13 5"
                    stroke="currentColor"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </div>
          </button>
        </div>
      </main>

      {/* Sticky Bottom Action Bar */}
      <footer className="border-t-2 border-[#E5E5E5] bg-white sticky bottom-0 z-20 py-[18px] px-[16px]">
        <div className="max-w-[680px] mx-auto w-full flex items-center justify-end">
          <button
            type="button"
            disabled={!selectedOption}
            onClick={handleContinue}
            className={`w-full sm:w-[200px] ${
              selectedOption ? 'btn-duo-green' : 'btn-duo-disabled'
            }`}
          >
            <span>DEVAM ET</span>
          </button>
        </div>
      </footer>

      {/* Completed State Confirmation Modal */}
      {completedState && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-[16px] backdrop-blur-[2px]">
          <div className="bg-white rounded-[24px] border-2 border-[#E5E5E5] border-b-4 max-w-[460px] w-full p-[28px] md:p-[36px] flex flex-col items-center text-center shadow-2xl relative">
            {/* Header Icon */}
            <div className="w-[84px] h-[84px] mb-[20px] flex items-center justify-center">
              {completedState === 'beginner' ? (
                <div className="w-[80px] h-[80px] bg-[#EAFADC] rounded-full flex items-center justify-center border-4 border-[#58CC02]">
                  <span className="text-[40px]">🌱</span>
                </div>
              ) : (
                <div className="w-[80px] h-[80px] bg-[#E5F6FD] rounded-full flex items-center justify-center border-4 border-[#1CB0F6]">
                  <span className="text-[40px]">🧭</span>
                </div>
              )}
            </div>

            {/* Modal Heading */}
            <h2 className="font-feather text-[#4B4B4B] text-[24px] md:text-[28px] leading-[1.2] mb-[12px]">
              {completedState === 'beginner'
                ? 'Harika bir başlangıç!'
                : `${selectedLanguage.name} Seviye Testi`}
            </h2>

            {/* Modal Description */}
            <p className="text-[#777777] text-[15px] md:text-[16px] font-semibold leading-[1.4] mb-[28px]">
              {completedState === 'beginner'
                ? `${selectedLanguage.name} öğrenme yolun sıfırdan hazırlandı. İlk üniteye hemen başlayabilirsin!`
                : `Seviyeni en doğru şekilde tespit etmek için 5 dakikalık kısa bir test hazırlandı. Sana en uygun üniteden başlayalım!`}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col gap-[12px] w-full">
              <button
                type="button"
                onClick={onReturnToHome}
                className={completedState === 'beginner' ? 'btn-duo-green w-full' : 'btn-duo-blue w-full'}
              >
                <span>
                  {completedState === 'beginner' ? 'İLK DERSE BAŞLA' : 'TESTE BAŞLA'}
                </span>
              </button>

              <button
                type="button"
                onClick={onReturnToHome}
                className="btn-duo-outline w-full"
              >
                <span>ANASAYFAYA DÖN</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
