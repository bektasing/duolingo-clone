import React, { useState } from 'react';
import { LanguageOption, LevelChoice } from '../types/flow';

interface LearningPathScreenProps {
  selectedLanguage: LanguageOption;
  levelChoice: LevelChoice;
  userHearts?: number;
  userXp?: number;
  onStartLesson: (lessonId: string) => void;
  onChangeLanguage: () => void;
  onReturnToHome: () => void;
}

type NavTab =
  | 'learn'
  | 'sounds'
  | 'leaderboards'
  | 'quests'
  | 'shop'
  | 'profile'
  | 'more';

interface PathNode {
  id: string;
  title: string;
  subtitle: string;
  lessonNumber: string;
  status: 'active' | 'locked';
  type: 'star' | 'chest' | 'trophy';
  offsetX: number;
}

const UNIT_1_NODES: PathNode[] = [
  {
    id: 'unit-1-lesson-1',
    title: 'Ders 1',
    subtitle: 'İçecek teklif et ve kabul et • 1/4',
    lessonNumber: 'Ders 1',
    status: 'active',
    type: 'star',
    offsetX: 0,
  },
  {
    id: 'unit-1-lesson-2',
    title: 'Ders 2',
    subtitle: 'İçecek teklif et ve kabul et • 2/4',
    lessonNumber: 'Ders 2',
    status: 'locked',
    type: 'star',
    offsetX: -44,
  },
  {
    id: 'unit-1-chest',
    title: 'Hazine Sandığı',
    subtitle: 'Bonus mücevher ödülü',
    lessonNumber: 'Ödül',
    status: 'locked',
    type: 'chest',
    offsetX: -56,
  },
  {
    id: 'unit-1-lesson-3',
    title: 'Ders 3',
    subtitle: 'İçecek teklif et ve kabul et • 3/4',
    lessonNumber: 'Ders 3',
    status: 'locked',
    type: 'star',
    offsetX: -28,
  },
  {
    id: 'unit-1-trophy',
    title: '1. Ünite Kupası',
    subtitle: 'Üniteyi tamamla ve kupayı kazan',
    lessonNumber: 'Ünite Sonu',
    status: 'locked',
    type: 'trophy',
    offsetX: 0,
  },
];

const FOOTER_LINKS_ROW_1 = ['HAKKINDA', 'MAĞAZA', 'VERİM', 'KARİYER'];
const FOOTER_LINKS_ROW_2 = ['YATIRIMCILAR', 'ŞARTLAR', 'GİZLİLİK'];

export const LearningPathScreen: React.FC<LearningPathScreenProps> = ({
  selectedLanguage,
  userHearts = 5,
  userXp = 0,
  onStartLesson,
  onChangeLanguage,
  onReturnToHome,
}) => {
  const [activeTab, setActiveTab] = useState<NavTab>('learn');
  const [activePopoverNodeId, setActivePopoverNodeId] = useState<string | null>(null);
  const [guideOpen, setGuideOpen] = useState(false);

  const navItems: { id: NavTab; label: string; icon: React.ReactNode }[] = [
    {
      id: 'learn',
      label: 'ÖĞREN',
      icon: (
        <svg viewBox="0 0 32 32" className="w-[32px] h-[32px]">
          {/* Birdhouse body */}
          <path
            d="M6 15.5L16 6l10 9.5v11a2.5 2.5 0 0 1-2.5 2.5h-15A2.5 2.5 0 0 1 6 26.5v-11z"
            fill="#FFC800"
          />
          {/* Red roof */}
          <path
            d="M16 4L3.5 15.5a1.5 1.5 0 0 0 1 2.6h2.2L16 9.6l9.3 8.5h2.2a1.5 1.5 0 0 0 1-2.6L16 4z"
            fill="#FF4B4B"
          />
          {/* Circular entrance */}
          <circle cx="16" cy="20" r="4" fill="#9E5400" />
          <rect x="13" y="25" width="6" height="2.5" rx="1.2" fill="#E5A400" />
        </svg>
      ),
    },
    {
      id: 'sounds',
      label: 'SESLER',
      icon: (
        <svg viewBox="0 0 32 32" className="w-[32px] h-[32px]">
          {/* Mouth / Lips outer */}
          <path
            d="M4 14c2.5-4.5 7-6.5 12-6.5S25.5 9.5 28 14c-1.5 6.5-6 10.5-12 10.5S5.5 20.5 4 14z"
            fill="#D9534F"
          />
          {/* Inner mouth cavity */}
          <path
            d="M6.5 14.2c2-3 5.5-4.5 9.5-4.5s7.5 1.5 9.5 4.5c-1.2 4.8-4.8 7.8-9.5 7.8s-8.3-3-9.5-7.8z"
            fill="#6B1D1D"
          />
          {/* White top teeth */}
          <path
            d="M8.5 12.5h15c-.5 2.2-2.2 3.2-7.5 3.2s-7-1-7.5-3.2z"
            fill="#FFFFFF"
          />
          {/* Pink tongue */}
          <path
            d="M11 19.5c1.2-2 3-3 5-3s3.8 1 5 3c-1.5 1.6-3.2 2.5-5 2.5s-3.5-.9-5-2.5z"
            fill="#FF85A2"
          />
        </svg>
      ),
    },
    {
      id: 'leaderboards',
      label: 'PUAN TABLOLARI',
      icon: (
        <svg viewBox="0 0 32 32" className="w-[32px] h-[32px]">
          <path
            d="M6 5h20v10c0 7.5-4.5 12-10 14-5.5-2-10-6.5-10-14V5z"
            fill="#FFC800"
          />
          <path
            d="M16 5h10v10c0 7.5-4.5 12-10 14V5z"
            fill="#FF9600"
          />
          <path
            d="M9 8h14v7c0 5.2-3.2 8.5-7 10-3.8-1.5-7-4.8-7-10V8z"
            fill="#FFD83D"
          />
        </svg>
      ),
    },
    {
      id: 'quests',
      label: 'GÖREVLER',
      icon: (
        <svg viewBox="0 0 32 32" className="w-[32px] h-[32px]">
          <rect x="4" y="13" width="24" height="14" rx="3" fill="#CC7800" />
          <rect x="6" y="14" width="20" height="11" rx="2" fill="#FF9600" />
          <path
            d="M4 13c0-4.5 3-7.5 7-7.5h10c4 0 7 3 7 7.5H4z"
            fill="#FFC800"
          />
          <rect x="4" y="12.5" width="24" height="3" fill="#E5A400" />
          <rect x="13" y="10.5" width="6" height="7" rx="2" fill="#FFF5CC" />
          <circle cx="16" cy="14" r="1.5" fill="#9E5400" />
        </svg>
      ),
    },
    {
      id: 'shop',
      label: 'MAĞAZA',
      icon: (
        <svg viewBox="0 0 32 32" className="w-[32px] h-[32px]">
          {/* Shop base */}
          <rect x="6" y="14" width="20" height="13" rx="2" fill="#84D8FF" />
          <rect x="12" y="18" width="8" height="9" rx="1.5" fill="#1CB0F6" />
          {/* Striped awning */}
          <path d="M4 14L7 6h18l3 8H4z" fill="#FF4B4B" />
          <path d="M10 6h4l-1 8H8.5L10 6zm8 0h4l1.5 8H19l-1-8z" fill="#FFFFFF" />
          <path
            d="M4 14a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0H4z"
            fill="#EA2B2B"
          />
        </svg>
      ),
    },
    {
      id: 'profile',
      label: 'PROFİL',
      icon: (
        <svg viewBox="0 0 32 32" className="w-[32px] h-[32px]">
          <circle cx="16" cy="17" r="11" fill="#CE82FF" />
          {/* Face */}
          <circle cx="16" cy="16" r="5.5" fill="#FF9600" />
          {/* Hair */}
          <path
            d="M9 16c0-5 3-8.5 7-8.5s7 3.5 7 8.5c0-2-2-3.5-7-3.5s-7 1.5-7 3.5z"
            fill="#6B2FBF"
          />
          {/* Notification badge */}
          <circle cx="24" cy="9" r="4" fill="#FF4B4B" />
        </svg>
      ),
    },
    {
      id: 'more',
      label: 'DAHA FAZLA',
      icon: (
        <svg viewBox="0 0 32 32" className="w-[32px] h-[32px]">
          <circle cx="16" cy="16" r="12" fill="#CE82FF" />
          <circle cx="10.5" cy="16" r="2" fill="#FFFFFF" />
          <circle cx="16" cy="16" r="2" fill="#FFFFFF" />
          <circle cx="21.5" cy="16" r="2" fill="#FFFFFF" />
        </svg>
      ),
    },
  ];

  const renderNodeIcon = (node: PathNode) => {
    const isLocked = node.status === 'locked';
    const iconColor = isLocked ? '#52656D' : '#FFFFFF';

    if (node.type === 'star') {
      return (
        <svg viewBox="0 0 36 36" className="w-[34px] h-[34px]">
          <path
            d="M18 5.5l3.8 7.7 8.5 1.2-6.1 6 1.4 8.5L18 24.9l-7.6 4 1.4-8.5-6.1-6 8.5-1.2L18 5.5z"
            fill={iconColor}
            stroke={iconColor}
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      );
    }

    if (node.type === 'trophy') {
      return (
        <svg viewBox="0 0 36 36" className="w-[32px] h-[32px]">
          <path
            d="M10 8h16v7a8 8 0 0 1-16 0V8zm-4 2h4v4a4 4 0 0 1-4-4zm24 0h-4v4a4 4 0 0 0 4-4zM15 23h6v4h-6v-4zm-4 4h14v3H11v-3z"
            fill={iconColor}
          />
        </svg>
      );
    }

    return null;
  };

  const renderUserStats = () => (
    <div className="flex items-center justify-between lg:justify-between gap-[12px] w-full px-[4px]">
      {/* 1. Selected Language Flag */}
      <button
        type="button"
        onClick={onChangeLanguage}
        title="Dil değiştir"
        className="flex items-center gap-[8px] px-[10px] py-[6px] rounded-xl hover:bg-[#202F36] transition-colors cursor-pointer bg-transparent border-0"
      >
        <img
          src={selectedLanguage.flag}
          alt={selectedLanguage.name}
          width={32}
          height={24}
          className="w-[32px] h-[24px] object-contain block rounded-[4px]"
        />
      </button>

      {/* 2. Streak (Ateş İkonu - 0, muted in dark mode when 0) */}
      <div
        className="flex items-center gap-[6px] px-[10px] py-[6px] rounded-xl hover:bg-[#202F36] transition-colors cursor-pointer select-none"
        title="Günlük Seri"
      >
        <svg viewBox="0 0 28 28" className="w-[24px] h-[24px]">
          <path
            d="M14.5 2C14.5 2 22 9 22 16.5C22 21.5 18.2 25.5 13.5 25.5C8.8 25.5 5 21.5 5 16.5C5 13 7.2 9.5 9.5 7.5C9.5 7.5 9 11 11.5 12C11.5 9 13 5 14.5 2Z"
            fill="#37464F"
          />
          <path
            d="M13.5 25.5C16.2 25.5 18 23.3 18 20.5C18 17.8 14.5 14.5 14.5 14.5C14.5 14.5 11 17.8 11 20.5C11 23.3 11.8 25.5 13.5 25.5Z"
            fill="#131F24"
          />
        </svg>
        <span className="font-extrabold text-[15px] text-[#52656D]">0</span>
      </div>

      {/* 3. Gems / Diamonds (Mavi Taş - 500) */}
      <div
        className="flex items-center gap-[6px] px-[10px] py-[6px] rounded-xl hover:bg-[#202F36] transition-colors cursor-pointer select-none"
        title="Mücevherler"
      >
        <svg viewBox="0 0 28 28" className="w-[24px] h-[24px]">
          <polygon points="14,2 24,9 20,25 8,25 4,9" fill="#1CB0F6" />
          <polygon points="14,2 24,9 14,13 4,9" fill="#84D8FF" />
          <polygon points="14,13 24,9 20,25" fill="#1899D6" />
        </svg>
        <span className="font-extrabold text-[15px] text-[#49C0F8]">500</span>
      </div>

      {/* 4. Hearts / Lives (Kırmızı Kalp - 5) */}
      <div
        className="flex items-center gap-[6px] px-[10px] py-[6px] rounded-xl hover:bg-[#202F36] transition-colors cursor-pointer select-none"
        title="Canlar"
      >
        <svg viewBox="0 0 28 28" className="w-[24px] h-[24px]">
          <path
            d="M14 24.5C14 24.5 3.5 17.8 3.5 10.2C3.5 6.4 6.5 3.5 10 3.5C12.1 3.5 13.5 4.6 14 5.8C14.5 4.6 15.9 3.5 18 3.5C21.5 3.5 24.5 6.4 24.5 10.2C24.5 17.8 14 24.5 14 24.5Z"
            fill="#FF4B4B"
          />
          <circle cx="9.5" cy="8.5" r="2" fill="#FF7878" />
        </svg>
        <span className="font-extrabold text-[15px] text-[#FF4B4B]">{userHearts}</span>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#131F24] text-[#F1F7FB] font-duo flex flex-col lg:flex-row">
      {/* =====================================================================
          1. LEFT SIDEBAR (Desktop - Dark Mode)
      ===================================================================== */}
      <aside className="hidden lg:flex lg:flex-col w-[256px] fixed top-0 left-0 bottom-0 border-r-2 border-[#37464F] bg-[#131F24] px-[16px] py-[28px] z-30 select-none">
        {/* Green "duolingo" Wordmark ONLY (Without Owl Icon) */}
        <div className="px-[16px] mb-[30px]">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              onReturnToHome();
            }}
            className="inline-flex items-center focus:outline-none no-underline"
            title="Anasayfaya dön"
          >
            <span className="font-feather text-[32px] tracking-[-0.5px] text-[#58CC02] leading-none">
              duolingo
            </span>
          </a>
        </div>

        {/* Navigation Links */}
        <nav className="flex flex-col gap-[6px] flex-1">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-[18px] px-[16px] py-[10px] rounded-[14px] border-2 text-left transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#202F36] border-[#3F85A7] text-[#49C0F8]'
                    : 'bg-transparent border-transparent text-[#F1F7FB] hover:bg-[#202F36]/60'
                }`}
              >
                <span className="flex-shrink-0">{item.icon}</span>
                <span className="font-extrabold text-[14px] tracking-[0.8px] uppercase truncate">
                  {item.label}
                </span>
              </button>
            );
          })}
        </nav>
      </aside>

      {/* =====================================================================
          MOBILE TOP STATS BAR (Visible on <lg)
      ===================================================================== */}
      <header className="flex lg:hidden sticky top-0 z-30 bg-[#131F24] border-b-2 border-[#37464F] h-[60px] px-[16px] items-center justify-between">
        {renderUserStats()}
      </header>

      {/* =====================================================================
          MAIN WORKSPACE CONTAINER (Center Path + Right Widgets)
      ===================================================================== */}
      <div className="flex-1 lg:pl-[256px] pb-[88px] lg:pb-[64px]">
        <div className="max-w-[1056px] mx-auto px-[16px] sm:px-[28px] pt-[24px] flex flex-col lg:flex-row justify-center gap-[48px]">
          {/* =================================================================
              3. CENTER COLUMN: LEARNING PATH (DERS AĞACI)
          ================================================================= */}
          <main className="flex-1 max-w-[600px] mx-auto lg:mx-0 w-full flex flex-col items-center">
            {/* Unit 1 Green Header Banner */}
            <div className="w-full bg-[#58CC02] border-b-4 border-[#46A302] rounded-[16px] px-[20px] py-[18px] sm:px-[24px] sm:py-[20px] text-white flex items-center justify-between gap-[16px] mb-[36px]">
              <div>
                <div className="flex items-center gap-[8px] text-[#D7FFB8] font-extrabold text-[13px] tracking-[0.8px] uppercase mb-[4px]">
                  <svg viewBox="0 0 20 20" className="w-[16px] h-[16px]" fill="none" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2.5"
                      d="M15 10H5m0 0l4-4m-4 4l4 4"
                    />
                  </svg>
                  <span>1. KISIM, 1. ÜNİTE</span>
                </div>
                <h1 className="font-feather text-white text-[19px] sm:text-[22px] leading-[1.25] m-0">
                  İçecek teklif et ve kabul et
                </h1>
              </div>

              {/* REHBER Button */}
              <button
                type="button"
                onClick={() => setGuideOpen(!guideOpen)}
                className="flex items-center gap-[10px] bg-[#58CC02] hover:bg-[#61E002] active:translate-y-[2px] text-white border-2 border-[#46A302] border-b-4 active:border-b-2 px-[16px] py-[11px] rounded-[14px] font-extrabold text-[14px] tracking-[0.8px] uppercase cursor-pointer transition-all flex-shrink-0"
              >
                <svg viewBox="0 0 24 24" className="w-[20px] h-[20px]" fill="currentColor">
                  <path d="M6 3h13a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm2 4v2h9V7H8zm0 4v2h9v-2H8zm0 4v2h6v-2H8z" />
                </svg>
                <span className="hidden sm:inline">REHBER</span>
              </button>
            </div>

            {/* Optional Guidebook Expandable Preview */}
            {guideOpen && (
              <div className="w-full bg-[#202F36] border-2 border-[#37464F] rounded-[16px] p-[20px] mb-[32px] text-left">
                <div className="flex items-center justify-between mb-[10px]">
                  <span className="font-extrabold text-[14px] text-[#58CC02] uppercase tracking-wider">
                    1. Ünite Rehberi • Anahtar İfadeler
                  </span>
                  <button
                    type="button"
                    onClick={() => setGuideOpen(false)}
                    className="text-[#778994] hover:text-white font-bold text-[14px] bg-transparent border-0 cursor-pointer"
                  >
                    Kapat ✕
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-[10px] text-[14px]">
                  <div className="bg-[#131F24] p-[12px] rounded-xl border border-[#37464F]">
                    <div className="font-bold text-white">Coffee, please!</div>
                    <div className="text-[#AFAFAF]">Kahve, lütfen!</div>
                  </div>
                  <div className="bg-[#131F24] p-[12px] rounded-xl border border-[#37464F]">
                    <div className="font-bold text-white">Tea or water?</div>
                    <div className="text-[#AFAFAF]">Çay mı su mu?</div>
                  </div>
                </div>
              </div>
            )}

            {/* ===============================================================
                CURVED / ZIGZAG LESSON NODES (DERS TAŞLARI)
            =============================================================== */}
            <div className="relative flex flex-col items-center w-full gap-[20px] py-[6px]">
              {/* Side Mascot Decoration (Duo on dark circular pedestal) */}
              <div className="hidden sm:flex flex-col items-center absolute right-[56px] top-[200px] pointer-events-none select-none">
                <div className="w-[126px] h-[126px]">
                  <svg viewBox="0 0 120 120" className="w-full h-full">
                    {/* Dark pedestal ellipse */}
                    <ellipse cx="60" cy="96" rx="38" ry="18" fill="#37464F" />
                    <ellipse cx="60" cy="93" rx="34" ry="15" fill="#28343B" />
                    {/* Body */}
                    <path
                      d="M28 58 C28 28, 92 28, 92 58 C92 84, 80 96, 60 96 C40 96, 28 84, 28 58 Z"
                      fill="#58CC02"
                    />
                    {/* Ears/Tufts */}
                    <path d="M32 38 C26 22, 42 20, 48 32 Z" fill="#58CC02" />
                    <path d="M88 38 C94 22, 78 20, 72 32 Z" fill="#58CC02" />
                    {/* Belly */}
                    <ellipse cx="60" cy="78" rx="20" ry="13" fill="#89E219" />
                    <path d="M51 73 Q60 77 69 73" stroke="#58CC02" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                    {/* Wings */}
                    <path d="M28 56 C18 62, 20 78, 30 78 Z" fill="#58CC02" />
                    <path d="M92 56 C102 62, 100 78, 90 78 Z" fill="#58CC02" />
                    {/* Eyes */}
                    <circle cx="46" cy="54" r="14" fill="#89E219" />
                    <circle cx="74" cy="54" r="14" fill="#89E219" />
                    <circle cx="46" cy="54" r="10.5" fill="#FFFFFF" />
                    <circle cx="74" cy="54" r="10.5" fill="#FFFFFF" />
                    <circle cx="48" cy="54" r="5.5" fill="#131F24" />
                    <circle cx="72" cy="54" r="5.5" fill="#131F24" />
                    <circle cx="46" cy="51.5" r="2" fill="#FFFFFF" />
                    <circle cx="70" cy="51.5" r="2" fill="#FFFFFF" />
                    {/* Beak & Feet */}
                    <path d="M55 59 Q60 55 65 59 L60 67 Z" fill="#FF9600" />
                    <ellipse cx="48" cy="96" rx="7" ry="4" fill="#FF9600" />
                    <ellipse cx="72" cy="96" rx="7" ry="4" fill="#FF9600" />
                  </svg>
                </div>
              </div>

              {UNIT_1_NODES.map((node, index) => {
                const isActive = node.status === 'active';
                const isPopoverOpen = activePopoverNodeId === node.id;

                return (
                  <div
                    key={node.id}
                    className="relative flex flex-col items-center"
                    style={{
                      transform: `translateX(${node.offsetX}px)`,
                      zIndex: isPopoverOpen ? 30 : 20 - index,
                    }}
                  >
                    {/* Floating "BAŞLAT" Callout Bubble above Active Node */}
                    {isActive && (
                      <button
                        type="button"
                        onClick={() =>
                          setActivePopoverNodeId(isPopoverOpen ? null : node.id)
                        }
                        className="mb-[10px] animate-bounce cursor-pointer bg-transparent border-0 p-0 focus:outline-none"
                      >
                        <div className="relative bg-[#131F24] border-2 border-[#37464F] px-[14px] py-[8px] rounded-[12px] shadow-md">
                          <span className="font-extrabold text-[14px] tracking-[0.8px] text-[#58CC02] uppercase">
                            BAŞLAT
                          </span>
                          <div className="absolute left-1/2 -translate-x-1/2 -bottom-[8px] w-0 h-0 border-l-[7px] border-l-transparent border-r-[7px] border-r-transparent border-t-[8px] border-t-[#37464F]" />
                          <div className="absolute left-1/2 -translate-x-1/2 -bottom-[6px] w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[7px] border-t-[#131F24]" />
                        </div>
                      </button>
                    )}

                    {/* Node Wrapper */}
                    <div className="relative flex items-center justify-center">
                      {/* 1. ACTIVE NODE (Green #58CC02 with dark slate ring #37464F) */}
                      {isActive && (
                        <div className="w-[96px] h-[90px] rounded-full border-[7px] border-[#37464F] flex items-center justify-center">
                          <button
                            type="button"
                            data-test="active-lesson-node"
                            onClick={() =>
                              setActivePopoverNodeId(isPopoverOpen ? null : node.id)
                            }
                            aria-label={node.title}
                            className="w-[70px] h-[62px] rounded-full bg-[#58CC02] shadow-[0_6px_0_#46A302] hover:brightness-105 active:translate-y-[3px] active:shadow-[0_3px_0_#46A302] transition-all flex items-center justify-center cursor-pointer border-0 relative overflow-hidden"
                          >
                            {renderNodeIcon(node)}
                          </button>
                        </div>
                      )}

                      {/* 2. LOCKED TREASURE CHEST NODE */}
                      {!isActive && node.type === 'chest' && (
                        <div
                          aria-label={`${node.title} (Kilitli)`}
                          className="w-[84px] h-[74px] flex items-center justify-center select-none opacity-95"
                        >
                          <svg viewBox="0 0 84 74" className="w-full h-full">
                            {/* Chest base shadow */}
                            <rect x="8" y="58" width="68" height="10" rx="5" fill="#202B30" />
                            {/* Chest body */}
                            <rect x="10" y="28" width="64" height="34" rx="5" fill="#37464F" />
                            {/* Chest lid */}
                            <path
                              d="M10 28c0-10 6-16 14-16h36c8 0 14 6 14 16H10z"
                              fill="#52656D"
                            />
                            {/* Side metal bands */}
                            <rect x="16" y="12" width="8" height="50" rx="2" fill="#778994" />
                            <rect x="60" y="12" width="8" height="50" rx="2" fill="#778994" />
                            {/* Horizontal seam */}
                            <rect x="10" y="28" width="64" height="5" fill="#28343B" />
                            {/* Center lock plate */}
                            <rect x="33" y="22" width="18" height="20" rx="4" fill="#778994" />
                            <circle cx="42" cy="30" r="3" fill="#28343B" />
                            <path d="M40.5 31h3l1 6h-5l1-6z" fill="#28343B" />
                          </svg>
                        </div>
                      )}

                      {/* 3. LOCKED CIRCULAR NODES (Star & Trophy) */}
                      {!isActive && node.type !== 'chest' && (
                        <button
                          type="button"
                          disabled
                          aria-label={`${node.title} (Kilitli)`}
                          className="w-[70px] h-[62px] rounded-full bg-[#37464F] shadow-[0_6px_0_#28343B] flex items-center justify-center cursor-not-allowed border-0 relative select-none"
                        >
                          {renderNodeIcon(node)}
                        </button>
                      )}

                      {/* =====================================================
                          INTERACTIVE POPOVER / TOOLTIP FOR ACTIVE NODE
                      ===================================================== */}
                      {isActive && isPopoverOpen && (
                        <div
                          className="absolute top-[100px] left-1/2 -translate-x-1/2 w-[280px] sm:w-[300px] bg-[#58CC02] border-2 border-[#46A302] rounded-[20px] p-[20px] text-white shadow-2xl z-40"
                          style={{
                            marginLeft: `${-node.offsetX / 2}px`,
                          }}
                        >
                          {/* Top pointer triangle */}
                          <div
                            className="absolute -top-[10px] left-1/2 -translate-x-1/2 w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-b-[10px] border-b-[#58CC02]"
                            style={{
                              marginLeft: `${node.offsetX / 2}px`,
                            }}
                          />

                          <div className="flex items-center justify-between mb-[4px]">
                            <span className="text-[12px] font-extrabold uppercase tracking-[0.8px] text-[#D7FFB8]">
                              {node.lessonNumber} • AKTİF DERS
                            </span>
                            <span className="bg-black/15 text-white text-[11px] font-extrabold px-[8px] py-[2px] rounded-full">
                              +10 XP
                            </span>
                          </div>

                          <h3 className="font-feather text-[19px] text-white leading-[1.25] m-0 mb-[6px]">
                            {node.title}: İçecek teklif et ve kabul et
                          </h3>
                          <p className="text-[#E8FFD1] text-[14px] font-bold m-0 mb-[16px]">
                            {node.subtitle}
                          </p>

                          {/* 3D White/Green "BAŞLA" Button */}
                          <button
                            type="button"
                            onClick={() => onStartLesson(node.id)}
                            data-test="start-lesson-btn"
                            className="w-full h-[48px] rounded-2xl bg-white text-[#58CC02] font-extrabold text-[15px] tracking-[0.8px] uppercase shadow-[0_4px_0_#D7FFB8] hover:brightness-95 active:translate-y-[2px] transition-all cursor-pointer border-0"
                          >
                            <span>BAŞLA</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* ===============================================================
                BOTTOM SECTION: "Nereli olduğunu söyle" DIVIDER & "BURAYA ATLA!"
            =============================================================== */}
            <div className="w-full mt-[36px] flex flex-col items-center">
              {/* Horizontal Lines + Centered Text */}
              <div className="w-full flex items-center gap-[16px] mb-[24px]">
                <div className="h-[2px] bg-[#37464F] flex-1" />
                <span className="text-[#778994] font-bold text-[17px] whitespace-nowrap">
                  Nereli olduğunu söyle
                </span>
                <div className="h-[2px] bg-[#37464F] flex-1" />
              </div>

              {/* 3D Purple "BURAYA ATLA!" Button */}
              <button
                type="button"
                onClick={() => onStartLesson('unit-2-jump')}
                className="bg-[#131F24] hover:bg-[#202F36] text-[#CE82FF] font-extrabold text-[14px] tracking-[0.8px] uppercase px-[24px] h-[48px] rounded-[14px] border-2 border-[#37464F] shadow-[0_4px_0_#37464F] active:translate-y-[2px] active:shadow-[0_2px_0_#37464F] transition-all cursor-pointer"
              >
                BURAYA ATLA!
              </button>
            </div>
          </main>

          {/* =================================================================
              4. RIGHT SIDEBAR (Desktop Only: Stats + 3 Cards + Footer Links)
          ================================================================= */}
          <aside className="hidden lg:flex lg:flex-col w-[368px] flex-shrink-0 gap-[20px]">
            {/* Top User Stats Bar */}
            <div className="sticky top-[16px] z-20 bg-[#131F24] py-[6px]">
              {renderUserStats()}
            </div>

            {/* Card 1: Puan Tablolarının kilidini aç! */}
            <div className="border-2 border-[#37464F] rounded-[16px] p-[20px] bg-[#131F24]">
              <h3 className="font-feather text-[#F1F7FB] text-[18px] m-0 mb-[16px]">
                Puan Tablolarının kilidini aç!
              </h3>
              <div className="flex items-center gap-[18px]">
                <div className="w-[52px] h-[56px] flex items-center justify-center flex-shrink-0">
                  <svg viewBox="0 0 48 52" className="w-full h-full">
                    <path
                      d="M6 6h36v18c0 13-8 21-18 25C14 45 6 37 6 24V6z"
                      fill="#C6D8E1"
                    />
                    <path
                      d="M10 10h28v14c0 10-6 16.5-14 19.5-8-3-14-9.5-14-19.5V10z"
                      fill="#DCE8EE"
                    />
                    {/* Keyhole */}
                    <circle cx="24" cy="22" r="4" fill="#778994" />
                    <path d="M22 24h4l1 7h-6l1-7z" fill="#778994" />
                  </svg>
                </div>
                <p className="text-[#AFAFAF] text-[15px] font-semibold leading-[1.4] m-0">
                  Yarışmaya başlamak için 3 ders daha tamamla
                </p>
              </div>
            </div>

            {/* Card 2: Günlük Görevler */}
            <div className="border-2 border-[#37464F] rounded-[16px] p-[20px] bg-[#131F24]">
              <div className="flex items-center justify-between mb-[18px]">
                <h3 className="font-feather text-[#F1F7FB] text-[18px] m-0">
                  Günlük Görevler
                </h3>
                <button
                  type="button"
                  onClick={() => setActiveTab('quests')}
                  className="text-[#49C0F8] font-extrabold text-[13px] uppercase tracking-[0.8px] bg-transparent border-0 p-0 cursor-pointer hover:brightness-110"
                >
                  TÜMÜNÜ GÖSTER
                </button>
              </div>

              <div className="flex items-center gap-[16px]">
                {/* Large Lightning Bolt Icon */}
                <div className="w-[44px] h-[48px] flex items-center justify-center flex-shrink-0">
                  <svg viewBox="0 0 36 40" className="w-[38px] h-[42px]">
                    <polygon
                      points="21,2 6,22 17,22 14,38 30,17 19,17"
                      fill="#FFC800"
                    />
                  </svg>
                </div>

                {/* Progress Bar + Chest */}
                <div className="flex-1">
                  <div className="font-bold text-[15px] text-[#F1F7FB] mb-[10px]">
                    10 Puan kazan
                  </div>

                  <div className="flex items-center">
                    <div className="relative flex-1 h-[18px] bg-[#37464F] rounded-l-full overflow-hidden flex items-center justify-center">
                      {userXp > 0 && (
                        <div
                          className="absolute left-0 top-0 bottom-0 bg-[#FFC800] transition-all duration-500"
                          style={{ width: `${Math.min(100, (userXp / 10) * 100)}%` }}
                        />
                      )}
                      <span className="relative z-10 font-extrabold text-[12px] text-[#AFAFAF]">
                        {Math.min(10, userXp)} / 10
                      </span>
                    </div>

                    {/* Attached Brown/Gold Chest on the Right */}
                    <div className="w-[30px] h-[28px] -ml-[2px] flex items-center justify-center flex-shrink-0">
                      <svg viewBox="0 0 32 30" className="w-full h-full">
                        <rect x="2" y="11" width="28" height="17" rx="3" fill="#D9822B" />
                        <path d="M2 11c0-5 3.5-8 8-8h12c4.5 0 8 3 8 8H2z" fill="#EAA04B" />
                        <rect x="2" y="11" width="28" height="3" fill="#8B5A2B" />
                        <rect x="13" y="9" width="6" height="7" rx="1.5" fill="#FFF5CC" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 3: İlerlemeni kaydetmek için bir profil oluştur! */}
            <div className="border-2 border-[#37464F] rounded-[16px] p-[20px] bg-[#131F24]">
              <h3 className="font-feather text-[#F1F7FB] text-[18px] leading-[1.35] m-0 mb-[20px]">
                İlerlemeni kaydetmek için bir profil oluştur!
              </h3>

              <div className="flex flex-col gap-[12px]">
                {/* Full-width Green Button: BİR PROFİL OLUŞTUR */}
                <button
                  type="button"
                  onClick={() => {}}
                  className="w-full h-[48px] rounded-[14px] bg-[#93D333] hover:bg-[#9FE03B] shadow-[0_4px_0_#6CA518] active:translate-y-[2px] active:shadow-[0_2px_0_#6CA518] text-[#131F24] font-extrabold text-[14px] tracking-[0.8px] uppercase border-0 cursor-pointer transition-all"
                >
                  BİR PROFİL OLUŞTUR
                </button>

                {/* Full-width Blue Button: GİRİŞ YAP */}
                <button
                  type="button"
                  onClick={() => {}}
                  className="w-full h-[48px] rounded-[14px] bg-[#49C0F8] hover:bg-[#5CC9FA] shadow-[0_4px_0_#1899D6] active:translate-y-[2px] active:shadow-[0_2px_0_#1899D6] text-[#131F24] font-extrabold text-[14px] tracking-[0.8px] uppercase border-0 cursor-pointer transition-all"
                >
                  GİRİŞ YAP
                </button>
              </div>
            </div>

            {/* Bottom Footer Links */}
            <div className="pt-[6px] flex flex-col items-center gap-[10px] select-none">
              <div className="flex flex-wrap items-center justify-center gap-x-[18px] gap-y-[6px]">
                {FOOTER_LINKS_ROW_1.map((link) => (
                  <a
                    key={link}
                    href={`#${link.toLowerCase()}`}
                    onClick={(e) => e.preventDefault()}
                    className="text-[#52656D] hover:text-[#778994] font-extrabold text-[12px] tracking-[0.6px] uppercase no-underline transition-colors"
                  >
                    {link}
                  </a>
                ))}
              </div>
              <div className="flex flex-wrap items-center justify-center gap-x-[18px] gap-y-[6px]">
                {FOOTER_LINKS_ROW_2.map((link) => (
                  <a
                    key={link}
                    href={`#${link.toLowerCase()}`}
                    onClick={(e) => e.preventDefault()}
                    className="text-[#52656D] hover:text-[#778994] font-extrabold text-[12px] tracking-[0.6px] uppercase no-underline transition-colors"
                  >
                    {link}
                  </a>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* =====================================================================
          MOBILE BOTTOM NAVIGATION BAR (Visible on <lg, icons only, Dark Mode)
      ===================================================================== */}
      <nav className="flex lg:hidden fixed bottom-0 left-0 right-0 h-[68px] bg-[#131F24] border-t-2 border-[#37464F] items-center justify-around px-[8px] z-30">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              aria-label={item.label}
              className={`w-[46px] h-[46px] rounded-xl flex items-center justify-center border-2 transition-all cursor-pointer ${
                isActive
                  ? 'bg-[#202F36] border-[#3F85A7]'
                  : 'bg-transparent border-transparent hover:bg-[#202F36]/60'
              }`}
            >
              {item.icon}
            </button>
          );
        })}
      </nav>
    </div>
  );
};
