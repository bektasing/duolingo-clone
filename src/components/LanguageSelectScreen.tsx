import React from 'react';
import { AVAILABLE_LANGUAGES, LanguageOption } from '../types/flow';

interface LanguageSelectScreenProps {
  onSelectLanguage: (language: LanguageOption) => void;
  onBackToHome: () => void;
}

export const LanguageSelectScreen: React.FC<LanguageSelectScreenProps> = ({
  onSelectLanguage,
  onBackToHome,
}) => {
  return (
    <div className="min-h-screen bg-white flex flex-col font-duo">
      {/* Top Header */}
      <header className="border-b-2 border-[#E5E5E5] bg-white sticky top-0 z-20">
        <div className="flex items-center justify-between h-[70px] px-[16px] md:px-[40px] max-w-[1090px] mx-auto w-full">
          {/* Logo & Back button */}
          <div className="flex items-center gap-[16px]">
            <button
              type="button"
              onClick={onBackToHome}
              aria-label="Anasayfaya dön"
              className="w-[40px] h-[40px] rounded-xl border-2 border-[#E5E5E5] border-b-4 hover:bg-[#F7F7F7] active:border-b-2 active:translate-y-[2px] transition-all flex items-center justify-center text-[#AFAFAF] hover:text-[#4B4B4B] cursor-pointer bg-white"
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

            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onBackToHome();
              }}
              className="inline-flex items-center cursor-pointer focus:outline-none"
            >
              <img
                src="https://d35aaqx5ub95lt.cloudfront.net/images/splash/f92d5f2f7d56636846861c458c0d0b6c.svg"
                alt="Duolingo"
                width={160}
                height={38}
                className="w-[140px] h-[33px] md:w-[160px] md:h-[38px] block"
              />
            </a>
          </div>

          {/* Site Language selector */}
          <div className="flex items-center">
            <button
              type="button"
              className="flex items-center text-[#AFAFAF] hover:brightness-90 text-[14px] md:text-[15px] font-bold tracking-[0.8px] uppercase cursor-pointer bg-transparent border-0 p-0"
            >
              <span>SİTE DİLİ: TÜRKÇE</span>
              <img
                src="https://d35aaqx5ub95lt.cloudfront.net/images/splash/c6eae48dd48246c89e415b89f9e55282.svg"
                alt=""
                width={14}
                height={14}
                className="w-[14px] h-[14px] ml-[8px] block"
              />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-[1050px] mx-auto w-full px-[16px] md:px-[32px] py-[36px] md:py-[48px] flex flex-col items-center">
        {/* Title & Subtitle */}
        <div className="text-center mb-[32px] md:mb-[48px]">
          <h1 className="font-feather text-[#4B4B4B] text-[28px] sm:text-[34px] md:text-[40px] leading-[1.2] tracking-[-0.01em] m-0">
            Ne öğrenmek istersin?
          </h1>
          <p className="text-[#777777] text-[15px] md:text-[17px] font-bold mt-[8px] md:mt-[12px] m-0">
            Türkçe konuşanlar için hazırlanmış kurslar
          </p>
        </div>

        {/* Languages Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-[16px] md:gap-[20px] w-full">
          {AVAILABLE_LANGUAGES.map((lang) => (
            <button
              key={lang.id}
              type="button"
              onClick={() => onSelectLanguage(lang)}
              className="group relative flex flex-col items-center justify-center p-[20px] pb-[24px] bg-white rounded-[16px] border-2 border-[#E5E5E5] border-b-4 hover:border-[#84D8FF] hover:bg-[#F7FAFC] active:translate-y-[2px] active:border-b-2 transition-all cursor-pointer text-center outline-none select-none min-h-[210px]"
            >
              {lang.popular && (
                <span className="absolute top-[10px] right-[10px] bg-[#58CC02] text-white text-[11px] font-extrabold uppercase px-[8px] py-[2px] rounded-full tracking-wider">
                  Popüler
                </span>
              )}

              {/* Flag Icon */}
              <div className="flex items-center justify-center mb-[16px] mt-[8px] group-hover:scale-105 transition-transform duration-200">
                <img
                  src={lang.flag}
                  alt={lang.name}
                  width={82}
                  height={66}
                  className="w-[82px] h-[66px] object-contain block"
                />
              </div>

              {/* Language Name */}
              <span className="text-[#4B4B4B] font-bold text-[18px] md:text-[19px] leading-[1.2] mb-[6px]">
                {lang.name}
              </span>

              {/* Students count */}
              <span className="text-[#777777] font-semibold text-[13px] md:text-[14px] leading-[1.3]">
                {lang.students}
              </span>
            </button>
          ))}
        </div>
      </main>
    </div>
  );
};
