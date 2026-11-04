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

type NavTab = 'learn' | 'practice' | 'leaderboards' | 'quests' | 'shop' | 'profile';

interface PathNode {
  id: string;
  title: string;
  subtitle: string;
  lessonNumber: string;
  status: 'active' | 'locked';
  type: 'star' | 'chest' | 'dumbbell' | 'book' | 'trophy';
  offsetX: number; // px horizontal offset for curved zigzag path
}

const UNIT_1_NODES: PathNode[] = [
  {
    id: 'unit-1-lesson-1',
    title: 'Ders 1',
    subtitle: 'Temel ifadeleri kullanın • 1/4',
    lessonNumber: 'Ders 1',
    status: 'active',
    type: 'star',
    offsetX: 0,
  },
  {
    id: 'unit-1-lesson-2',
    title: 'Ders 2',
    subtitle: 'Selamlaşma ve tanışma • 2/4',
    lessonNumber: 'Ders 2',
    status: 'locked',
    type: 'star',
    offsetX: -52,
  },
  {
    id: 'unit-1-chest',
    title: 'Hazine Sandığı',
    subtitle: 'Bonus mücevher ödülü',
    lessonNumber: 'Ödül',
    status: 'locked',
    type: 'chest',
    offsetX: -80,
  },
  {
    id: 'unit-1-lesson-3',
    title: 'Ders 3',
    subtitle: 'Kişisel gelişim alıştırması • 3/4',
    lessonNumber: 'Ders 3',
    status: 'locked',
    type: 'dumbbell',
    offsetX: -44,
  },
  {
    id: 'unit-1-lesson-4',
    title: 'Ders 4',
    subtitle: 'Kısa diyalog okuması • 4/4',
    lessonNumber: 'Ders 4',
    status: 'locked',
    type: 'book',
    offsetX: 16,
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

export const LearningPathScreen: React.FC<LearningPathScreenProps> = ({
  selectedLanguage,
  levelChoice,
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
        <svg viewBox="0 0 32 32" className="w-[30px] h-[30px]">
          <path
            d="M4 15.5L16 5l12 10.5v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-11z"
            fill="#58CC02"
          />
          <path
            d="M12 28.5v-8a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v8H12z"
            fill="#FFC800"
          />
          <path
            d="M16 5L4 15.5h3.5L16 8.1l8.5 7.4H28L16 5z"
            fill="#89E219"
          />
        </svg>
      ),
    },
    {
      id: 'practice',
      label: 'ALIŞTIRMA',
      icon: (
        <svg viewBox="0 0 32 32" className="w-[30px] h-[30px]">
          <rect x="3" y="10" width="5" height="12" rx="2.5" fill="#1CB0F6" />
          <rect x="24" y="10" width="5" height="12" rx="2.5" fill="#1CB0F6" />
          <rect x="7" y="7" width="5" height="18" rx="2.5" fill="#84D8FF" />
          <rect x="20" y="7" width="5" height="18" rx="2.5" fill="#84D8FF" />
          <rect x="12" y="13.5" width="8" height="5" rx="1.5" fill="#AFAFAF" />
        </svg>
      ),
    },
    {
      id: 'leaderboards',
      label: 'LİDERLİK TABLOSU',
      icon: (
        <svg viewBox="0 0 32 32" className="w-[30px] h-[30px]">
          <path
            d="M6 6h20v9c0 7.5-4.5 12-10 14-5.5-2-10-6.5-10-14V6z"
            fill="#FFC800"
          />
          <path
            d="M16 6h10v9c0 7.5-4.5 12-10 14V6z"
            fill="#FF9600"
          />
          <polygon
            points="16,10 17.8,13.6 21.8,14.2 18.9,17 19.6,21 16,19.1 12.4,21 13.1,17 10.2,14.2 14.2,13.6"
            fill="#FFFFFF"
          />
        </svg>
      ),
    },
    {
      id: 'quests',
      label: 'GÖREVLER',
      icon: (
        <svg viewBox="0 0 32 32" className="w-[30px] h-[30px]">
          <rect x="4" y="13" width="24" height="14" rx="3" fill="#FF9600" />
          <path
            d="M4 13c0-4 3-7 7-7h10c4 0 7 3 7 7H4z"
            fill="#FFC800"
          />
          <rect x="4" y="13" width="24" height="3" fill="#CC7800" />
          <rect x="13" y="11" width="6" height="7" rx="2" fill="#FFFFFF" />
          <circle cx="16" cy="14.5" r="1.5" fill="#FF9600" />
        </svg>
      ),
    },
    {
      id: 'shop',
      label: 'MAĞAZA',
      icon: (
        <svg viewBox="0 0 32 32" className="w-[30px] h-[30px]">
          <rect x="5" y="14" width="22" height="14" rx="2" fill="#FF4B4B" />
          <path d="M3 14L6 6h20l3 8H3z" fill="#FF7878" />
          <rect x="12" y="19" width="8" height="9" rx="1.5" fill="#FFFFFF" />
          <path d="M3 14a4.5 4.5 0 0 0 9 0 4.5 4.5 0 0 0 8 0 4.5 4.5 0 0 0 9 0H3z" fill="#CC3C3C" />
        </svg>
      ),
    },
    {
      id: 'profile',
      label: 'PROFİL',
      icon: (
        <svg viewBox="0 0 32 32" className="w-[30px] h-[30px]">
          <circle cx="16" cy="16" r="13" fill="#CE82FF" />
          <circle cx="16" cy="12.5" r="5" fill="#FFFFFF" />
          <path
            d="M8.5 25c1.5-4 4.2-6 7.5-6s6 2 7.5 6"
            stroke="#FFFFFF"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      ),
    },
  ];

  const renderNodeIcon = (node: PathNode) => {
    const isLocked = node.status === 'locked';
    const iconColor = isLocked ? '#AFAFAF' : '#FFFFFF';

    if (node.type === 'star') {
      return (
        <svg viewBox="0 0 36 36" className="w-[34px] h-[34px]">
          {/* Crown / Star Icon */}
          <path
            d="M18 5.5l3.8 7.7 8.5 1.2-6.1 6 1.4 8.5L18 24.9l-7.6 4 1.4-8.5-6.1-6 8.5-1.2L18 5.5z"
            fill={iconColor}
            stroke={iconColor}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );
    }

    if (node.type === 'chest') {
      return (
        <svg viewBox="0 0 40 40" className="w-[38px] h-[38px]">
          <rect x="6" y="17" width="28" height="16" rx="3" fill={isLocked ? '#CFCFCF' : '#FF9600'} />
          <path d="M6 17c0-5 4-8 9-8h10c5 0 9 3 9 8H6z" fill={isLocked ? '#DFDFDF' : '#FFC800'} />
          <rect x="6" y="16" width="28" height="3" fill={isLocked ? '#B7B7B7' : '#CC7800'} />
          <rect x="16" y="14" width="8" height="8" rx="2" fill={isLocked ? '#AFAFAF' : '#FFFFFF'} />
        </svg>
      );
    }

    if (node.type === 'dumbbell') {
      return (
        <svg viewBox="0 0 36 36" className="w-[32px] h-[32px]">
          <rect x="5" y="12" width="4" height="12" rx="2" fill={iconColor} />
          <rect x="27" y="12" width="4" height="12" rx="2" fill={iconColor} />
          <rect x="9" y="9" width="4" height="18" rx="2" fill={iconColor} />
          <rect x="23" y="9" width="4" height="18" rx="2" fill={iconColor} />
          <rect x="13" y="15.5" width="10" height="5" rx="1" fill={iconColor} />
        </svg>
      );
    }

    if (node.type === 'book') {
      return (
        <svg viewBox="0 0 36 36" className="w-[30px] h-[30px]">
          <path
            d="M8 7h17a3 3 0 0 1 3 3v18a2 2 0 0 1-2 2H9a3 3 0 0 1-3-3V9a2 2 0 0 1 2-2z"
            fill={iconColor}
          />
          <rect x="11" y="11" width="12" height="2.5" rx="1.2" fill="#E5E5E5" />
          <rect x="11" y="16" width="9" height="2.5" rx="1.2" fill="#E5E5E5" />
        </svg>
      );
    }

    return (
      <svg viewBox="0 0 36 36" className="w-[32px] h-[32px]">
        <path
          d="M10 8h16v7a8 8 0 0 1-16 0V8zm-4 2h4v4a4 4 0 0 1-4-4zm24 0h-4v4a4 4 0 0 0 4-4zM15 23h6v4h-6v-4zm-4 4h14v3H11v-3z"
          fill={iconColor}
        />
      </svg>
    );
  };

  const renderUserStats = () => (
    <div className="flex items-center justify-between lg:justify-end gap-[12px] sm:gap-[20px] w-full">
      {/* 1. Selected Language Flag */}
      <button
        type="button"
        onClick={onChangeLanguage}
        title="Dil değiştir"
        className="flex items-center gap-[8px] px-[10px] py-[6px] rounded-xl hover:bg-[#F7F7F7] transition-colors cursor-pointer bg-transparent border-0"
      >
        <img
          src={selectedLanguage.flag}
          alt={selectedLanguage.name}
          width={32}
          height={24}
          className="w-[32px] h-[24px] object-contain block rounded-sm"
        />
      </button>

      {/* 2. Streak (Ateş İkonu - 0) */}
      <div
        className="flex items-center gap-[6px] px-[10px] py-[6px] rounded-xl hover:bg-[#F7F7F7] transition-colors cursor-pointer select-none"
        title="Günlük Seri"
      >
        <svg viewBox="0 0 28 28" className="w-[24px] h-[24px]">
          <path
            d="M14.5 2C14.5 2 22 9 22 16.5C22 21.5 18.2 25.5 13.5 25.5C8.8 25.5 5 21.5 5 16.5C5 13 7.2 9.5 9.5 7.5C9.5 7.5 9 11 11.5 12C11.5 9 13 5 14.5 2Z"
            fill="#FF9600"
          />
          <path
            d="M13.5 25.5C16.2 25.5 18 23.3 18 20.5C18 17.8 14.5 14.5 14.5 14.5C14.5 14.5 11 17.8 11 20.5C11 23.3 11.8 25.5 13.5 25.5Z"
            fill="#FFC800"
          />
        </svg>
        <span className="font-extrabold text-[16px] text-[#FF9600]">0</span>
      </div>

      {/* 3. Gems / Diamonds (Mavi Taş - 500) */}
      <div
        className="flex items-center gap-[6px] px-[10px] py-[6px] rounded-xl hover:bg-[#F7F7F7] transition-colors cursor-pointer select-none"
        title="Mücevherler"
      >
        <svg viewBox="0 0 28 28" className="w-[24px] h-[24px]">
          <polygon points="14,2 24,9 20,25 8,25 4,9" fill="#1CB0F6" />
          <polygon points="14,2 24,9 14,13 4,9" fill="#84D8FF" />
          <polygon points="14,13 24,9 20,25" fill="#1899D6" />
        </svg>
        <span className="font-extrabold text-[16px] text-[#1CB0F6]">500</span>
      </div>

      {/* 4. Hearts / Lives (Kırmızı Kalp - 5) */}
      <div
        className="flex items-center gap-[6px] px-[10px] py-[6px] rounded-xl hover:bg-[#F7F7F7] transition-colors cursor-pointer select-none"
        title="Canlar"
      >
        <svg viewBox="0 0 28 28" className="w-[24px] h-[24px]">
          <path
            d="M14 24.5C14 24.5 3.5 17.8 3.5 10.2C3.5 6.4 6.5 3.5 10 3.5C12.1 3.5 13.5 4.6 14 5.8C14.5 4.6 15.9 3.5 18 3.5C21.5 3.5 24.5 6.4 24.5 10.2C24.5 17.8 14 24.5 14 24.5Z"
            fill="#FF4B4B"
          />
          <circle cx="9.5" cy="8.5" r="2" fill="#FF7878" />
        </svg>
        <span className="font-extrabold text-[16px] text-[#FF4B4B]">{userHearts}</span>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-white text-[#4B4B4B] font-duo flex flex-col lg:flex-row">
      {/* =====================================================================
          1. LEFT SIDEBAR (Desktop)
      ===================================================================== */}
      <aside className="hidden lg:flex lg:flex-col w-[256px] fixed top-0 left-0 bottom-0 border-r-2 border-[#E5E5E5] bg-white px-[16px] py-[24px] z-30 select-none">
        {/* Duolingo Brand Logo */}
        <div className="px-[16px] mb-[32px]">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              onReturnToHome();
            }}
            className="inline-flex items-center focus:outline-none"
            title="Anasayfaya dön"
          >
            <img
              src="https://d35aaqx5ub95lt.cloudfront.net/images/splash/f92d5f2f7d56636846861c458c0d0b6c.svg"
              alt="Duolingo"
              width={136}
              height={32}
              className="w-[136px] h-[32px] block"
            />
          </a>
        </div>

        {/* Navigation Links */}
        <nav className="flex flex-col gap-[8px] flex-1">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-[18px] px-[16px] py-[10px] rounded-[14px] border-2 text-left transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#DDF4FF] border-[#84D8FF] text-[#1CB0F6]'
                    : 'bg-transparent border-transparent text-[#777777] hover:bg-[#F7F7F7]'
                }`}
              >
                <span className="flex-shrink-0">{item.icon}</span>
                <span className="font-extrabold text-[15px] tracking-[0.8px] uppercase truncate">
                  {item.label}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Bottom Course / Level Info Badge */}
        <div className="mt-auto pt-[16px] border-t-2 border-[#E5E5E5] px-[12px] flex items-center justify-between text-[13px] text-[#777777] font-bold">
          <span>Mod: {levelChoice === 'beginner' ? 'Sıfırdan (A1)' : 'Seviye Testi'}</span>
          <button
            type="button"
            onClick={onChangeLanguage}
            className="text-[#1CB0F6] hover:underline font-extrabold bg-transparent border-0 p-0 cursor-pointer text-[13px]"
          >
            Dil Değiştir
          </button>
        </div>
      </aside>

      {/* =====================================================================
          MOBILE TOP STATS BAR (Visible on <lg)
      ===================================================================== */}
      <header className="flex lg:hidden sticky top-0 z-30 bg-white border-b-2 border-[#E5E5E5] h-[60px] px-[16px] items-center justify-between">
        {renderUserStats()}
      </header>

      {/* =====================================================================
          MAIN WORKSPACE CONTAINER (Center Path + Right Widgets)
      ===================================================================== */}
      <div className="flex-1 lg:pl-[256px] pb-[88px] lg:pb-[48px]">
        <div className="max-w-[1056px] mx-auto px-[16px] sm:px-[24px] pt-[24px] flex flex-col lg:flex-row justify-center gap-[48px]">
          {/* =================================================================
              3. CENTER COLUMN: LEARNING PATH (DERS AĞACI)
          ================================================================= */}
          <main className="flex-1 max-w-[600px] mx-auto lg:mx-0 w-full flex flex-col items-center">
            {/* Unit 1 Header Banner */}
            <div className="w-full bg-[#58CC02] border-b-4 border-[#46A302] rounded-[18px] p-[20px] sm:p-[24px] text-white flex items-center justify-between gap-[16px] mb-[44px] shadow-sm">
              <div>
                <div className="text-[#D7FFB8] font-extrabold text-[13px] sm:text-[14px] tracking-[1px] uppercase mb-[4px]">
                  1. BÖLÜM, 1. ÜNİTE • ÜNİTE 1
                </div>
                <h1 className="font-feather text-white text-[20px] sm:text-[24px] leading-[1.25] m-0">
                  Temel ifadeleri kullanın
                </h1>
              </div>

              {/* Guidebook Button */}
              <button
                type="button"
                onClick={() => setGuideOpen(!guideOpen)}
                className="flex items-center gap-[10px] bg-[#58CC02] hover:bg-[#61E002] active:translate-y-[2px] text-white border-2 border-[#46A302] border-b-4 active:border-b-2 px-[16px] py-[10px] rounded-[14px] font-extrabold text-[14px] tracking-[0.8px] uppercase cursor-pointer transition-all flex-shrink-0"
              >
                <svg viewBox="0 0 24 24" className="w-[22px] h-[22px]" fill="none" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.4"
                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                  />
                </svg>
                <span className="hidden sm:inline">REHBER</span>
              </button>
            </div>

            {/* Optional Guidebook Expandable Preview */}
            {guideOpen && (
              <div className="w-full bg-[#F7FAFC] border-2 border-[#E5E5E5] border-b-4 rounded-[16px] p-[20px] mb-[36px] text-left">
                <div className="flex items-center justify-between mb-[10px]">
                  <span className="font-extrabold text-[15px] text-[#58CC02] uppercase tracking-wider">
                    Ünite 1 Rehberi • Önemli İfadeler
                  </span>
                  <button
                    type="button"
                    onClick={() => setGuideOpen(false)}
                    className="text-[#AFAFAF] hover:text-[#4B4B4B] font-bold text-[14px] bg-transparent border-0 cursor-pointer"
                  >
                    Kapat ✕
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-[10px] text-[14px]">
                  <div className="bg-white p-[12px] rounded-xl border border-[#E5E5E5]">
                    <div className="font-bold text-[#4B4B4B]">Hello! / Hi!</div>
                    <div className="text-[#777777]">Merhaba! / Selam!</div>
                  </div>
                  <div className="bg-white p-[12px] rounded-xl border border-[#E5E5E5]">
                    <div className="font-bold text-[#4B4B4B]">Coffee and tea, please.</div>
                    <div className="text-[#777777]">Kahve ve çay, lütfen.</div>
                  </div>
                </div>
              </div>
            )}

            {/* ===============================================================
                CURVED / ZIGZAG LESSON NODES (DERS TAŞLARI)
            =============================================================== */}
            <div className="relative flex flex-col items-center w-full py-[12px]">
              {/* Side Mascot Decoration (Duo encouraging the user) */}
              <div className="hidden sm:flex flex-col items-center absolute right-[36px] top-[155px] pointer-events-none select-none">
                <div className="w-[118px] h-[118px]">
                  <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-sm">
                    <ellipse cx="60" cy="112" rx="34" ry="6" fill="#E5E5E5" />
                    <ellipse cx="45" cy="106" rx="10" ry="5" fill="#FF9600" />
                    <ellipse cx="75" cy="106" rx="10" ry="5" fill="#FF9600" />
                    <path
                      d="M25 60 C25 28, 95 28, 95 60 C95 90, 82 104, 60 104 C38 104, 25 90, 25 60 Z"
                      fill="#58CC02"
                    />
                    <path d="M28 40 C22 23, 38 20, 45 32 Z" fill="#58CC02" />
                    <path d="M92 40 C98 23, 82 20, 75 32 Z" fill="#58CC02" />
                    <ellipse cx="60" cy="83" rx="22" ry="15" fill="#89E219" />
                    <path d="M50 76 Q60 81 70 76" stroke="#58CC02" strokeWidth="3" fill="none" strokeLinecap="round" />
                    <path d="M53 84 Q60 89 67 84" stroke="#58CC02" strokeWidth="3" fill="none" strokeLinecap="round" />
                    {/* Raised cheering left wing */}
                    <path d="M26 56 C8 38, 10 24, 26 42 Z" fill="#58CC02" />
                    <path d="M94 56 C108 63, 106 83, 92 82 Z" fill="#58CC02" />
                    <circle cx="46" cy="52" r="15" fill="#89E219" />
                    <circle cx="74" cy="52" r="15" fill="#89E219" />
                    <circle cx="46" cy="52" r="11" fill="#FFFFFF" />
                    <circle cx="74" cy="52" r="11" fill="#FFFFFF" />
                    <circle cx="48" cy="52" r="5.5" fill="#4B4B4B" />
                    <circle cx="72" cy="52" r="5.5" fill="#4B4B4B" />
                    <circle cx="46" cy="49.5" r="2" fill="#FFFFFF" />
                    <circle cx="70" cy="49.5" r="2" fill="#FFFFFF" />
                    <path d="M54 57 Q60 53 66 57 L60 66 Z" fill="#FF9600" />
                  </svg>
                </div>
              </div>

              {UNIT_1_NODES.map((node, index) => {
                const isActive = node.status === 'active';
                const isPopoverOpen = activePopoverNodeId === node.id;
                const nextNode = UNIT_1_NODES[index + 1];

                return (
                  <div
                    key={node.id}
                    className="relative flex flex-col items-center"
                    style={{
                      transform: `translateX(${node.offsetX}px)`,
                      zIndex: isPopoverOpen ? 30 : 20 - index,
                    }}
                  >
                    {/* Floating "BAŞLAT" Callout Bubble above the Active Node */}
                    {isActive && (
                      <button
                        type="button"
                        onClick={() =>
                          setActivePopoverNodeId(isPopoverOpen ? null : node.id)
                        }
                        className="mb-[12px] animate-bounce cursor-pointer bg-transparent border-0 p-0 focus:outline-none"
                      >
                        <div className="relative bg-white border-2 border-[#E5E5E5] px-[14px] py-[7px] rounded-[12px] shadow-sm hover:bg-[#F7F7F7] transition-colors">
                          <span className="font-extrabold text-[14px] tracking-[0.8px] text-[#FFC800] uppercase">
                            BAŞLAT
                          </span>
                          <div className="absolute left-1/2 -translate-x-1/2 -bottom-[8px] w-0 h-0 border-l-[7px] border-l-transparent border-r-[7px] border-r-transparent border-t-[8px] border-t-[#E5E5E5]" />
                          <div className="absolute left-1/2 -translate-x-1/2 -bottom-[6px] w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[7px] border-t-white" />
                        </div>
                      </button>
                    )}

                    {/* Node Button Wrapper */}
                    <div className="relative flex items-center justify-center">
                      {/* Outer Progress Ring for Active Node */}
                      {isActive && (
                        <div className="w-[94px] h-[88px] rounded-full border-[6px] border-[#FFF0B3] flex items-center justify-center animate-bounce">
                          <button
                            type="button"
                            data-test="active-lesson-node"
                            onClick={() =>
                              setActivePopoverNodeId(isPopoverOpen ? null : node.id)
                            }
                            aria-label={node.title}
                            className="w-[72px] h-[66px] rounded-full bg-[#FFC800] shadow-[0_8px_0_#E5A400] hover:brightness-105 active:translate-y-[4px] active:shadow-[0_4px_0_#E5A400] transition-all flex items-center justify-center cursor-pointer border-0 relative overflow-hidden"
                          >
                            {/* Top gloss shine */}
                            <div className="absolute top-[6px] left-[14px] w-[22px] h-[8px] bg-white/35 rounded-full -rotate-12 pointer-events-none" />
                            {renderNodeIcon(node)}
                          </button>
                        </div>
                      )}

                      {/* Locked Grey Node */}
                      {!isActive && (
                        <button
                          type="button"
                          disabled
                          aria-label={`${node.title} (Kilitli)`}
                          className="w-[72px] h-[66px] rounded-full bg-[#E5E5E5] shadow-[0_8px_0_#B7B7B7] flex items-center justify-center cursor-not-allowed border-0 relative select-none"
                        >
                          {renderNodeIcon(node)}
                        </button>
                      )}

                      {/* =====================================================
                          INTERACTIVE POPOVER / TOOLTIP FOR ACTIVE NODE
                      ===================================================== */}
                      {isActive && isPopoverOpen && (
                        <div
                          className="absolute top-[102px] left-1/2 -translate-x-1/2 w-[280px] sm:w-[300px] bg-[#FFC800] border-2 border-[#E5A400] rounded-[20px] p-[20px] text-white shadow-xl z-40"
                          style={{
                            marginLeft: `${-node.offsetX / 2}px`,
                          }}
                        >
                          {/* Top pointer triangle */}
                          <div
                            className="absolute -top-[10px] left-1/2 -translate-x-1/2 w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-b-[10px] border-b-[#FFC800]"
                            style={{
                              marginLeft: `${node.offsetX / 2}px`,
                            }}
                          />

                          <div className="flex items-center justify-between mb-[4px]">
                            <span className="text-[12px] font-extrabold uppercase tracking-[0.8px] text-[#FFF8D6]">
                              {node.lessonNumber} • AKTİF DERS
                            </span>
                            <span className="bg-black/15 text-white text-[11px] font-extrabold px-[8px] py-[2px] rounded-full">
                              +10 XP
                            </span>
                          </div>

                          <h3 className="font-feather text-[19px] text-white leading-[1.25] m-0 mb-[6px]">
                            {node.title}: Temel ifadeleri kullanın
                          </h3>
                          <p className="text-[#FFFDF0] text-[14px] font-bold m-0 mb-[16px]">
                            {node.subtitle}
                          </p>

                          {/* 3D Green "BAŞLA" Button */}
                          <button
                            type="button"
                            onClick={() => onStartLesson(node.id)}
                            data-test="start-lesson-btn"
                            className="btn-duo-green w-full"
                          >
                            <span>BAŞLA</span>
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Curved Connector Path Line to the Next Node */}
                    {nextNode && (
                      <svg
                        width="140"
                        height="44"
                        viewBox="0 0 140 44"
                        className="overflow-visible pointer-events-none my-[4px]"
                      >
                        <path
                          d={`M 70 0 Q ${70 + (nextNode.offsetX - node.offsetX) * 0.5} 22, ${
                            70 + (nextNode.offsetX - node.offsetX)
                          } 44`}
                          stroke="#E5E5E5"
                          strokeWidth="10"
                          strokeLinecap="round"
                          fill="none"
                        />
                      </svg>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Unit 2 Locked Divider */}
            <div className="w-full mt-[48px] pt-[32px] border-t-2 border-[#E5E5E5] flex flex-col items-center text-center">
              <div className="bg-[#F7F7F7] border-2 border-[#E5E5E5] rounded-[18px] p-[20px] w-full flex items-center justify-between gap-[16px]">
                <div className="text-left">
                  <div className="text-[#AFAFAF] font-extrabold text-[13px] tracking-[1px] uppercase mb-[2px]">
                    ÜNİTE 2 • KİLİTLİ
                  </div>
                  <h2 className="font-feather text-[#AFAFAF] text-[18px] sm:text-[20px] m-0">
                    Kendini tanıt ve selamlaş
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => onStartLesson('unit-2-jump')}
                  className="btn-duo-outline px-[16px] h-[44px] text-[13px] flex-shrink-0"
                >
                  <span>BURAYA ATLA</span>
                </button>
              </div>
            </div>
          </main>

          {/* =================================================================
              2. RIGHT SIDEBAR (Desktop Only: Stats + Widgets)
          ================================================================= */}
          <aside className="hidden lg:flex lg:flex-col w-[368px] flex-shrink-0 gap-[24px]">
            {/* Top User Stats Bar */}
            <div className="sticky top-[16px] z-20 bg-white py-[8px]">
              {renderUserStats()}
            </div>

            {/* Widget 1: Super Duolingo Card */}
            <div className="border-2 border-[#E5E5E5] rounded-[18px] p-[20px] bg-white">
              <div className="flex items-start gap-[14px] mb-[16px]">
                <div className="w-[48px] h-[48px] rounded-2xl bg-gradient-to-br from-[#58CC02] via-[#1CB0F6] to-[#CE82FF] flex items-center justify-center flex-shrink-0 text-white font-feather text-[22px] shadow-sm">
                  S
                </div>
                <div>
                  <span className="inline-block bg-gradient-to-r from-[#1CB0F6] to-[#CE82FF] text-white text-[11px] font-extrabold uppercase px-[8px] py-[2px] rounded-md tracking-wider mb-[4px]">
                    SUPER DUOLINGO
                  </span>
                  <h3 className="font-feather text-[#4B4B4B] text-[18px] leading-[1.25] m-0 mb-[4px]">
                    Süper&apos;i ücretsiz dene
                  </h3>
                  <p className="text-[#777777] text-[14px] font-semibold leading-[1.4] m-0">
                    Reklamsız öğrenim, sınırsız can ve kişiselleştirilmiş alıştırmalar!
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {}}
                className="btn-duo-blue w-full"
              >
                <span>2 HAFTA ÜCRETSİZ DENE</span>
              </button>
            </div>

            {/* Widget 2: Leaderboards Unlock Card */}
            <div className="border-2 border-[#E5E5E5] rounded-[18px] p-[20px] bg-white">
              <h3 className="font-feather text-[#4B4B4B] text-[18px] m-0 mb-[12px]">
                Liderlik Tablosunun kilidini aç!
              </h3>
              <div className="flex items-center gap-[16px]">
                <div className="w-[52px] h-[52px] rounded-2xl bg-[#F7F7F7] border-2 border-[#E5E5E5] flex items-center justify-center flex-shrink-0">
                  <svg viewBox="0 0 32 32" className="w-[30px] h-[30px]">
                    <path
                      d="M6 6h20v9c0 7.5-4.5 12-10 14-5.5-2-10-6.5-10-14V6z"
                      fill="#E5E5E5"
                    />
                    <rect x="12" y="14" width="8" height="7" rx="1.5" fill="#AFAFAF" />
                    <path
                      d="M13.5 14v-2a2.5 2.5 0 0 1 5 0v2"
                      stroke="#AFAFAF"
                      strokeWidth="2"
                      fill="none"
                    />
                  </svg>
                </div>
                <p className="text-[#777777] text-[14px] font-semibold leading-[1.4] m-0">
                  Rekabete katılmak ve sıralamaya girmek için 10 ders daha tamamla.
                </p>
              </div>
            </div>

            {/* Widget 3: Daily Quests Card */}
            <div className="border-2 border-[#E5E5E5] rounded-[18px] p-[20px] bg-white">
              <div className="flex items-center justify-between mb-[16px]">
                <h3 className="font-feather text-[#4B4B4B] text-[18px] m-0">
                  Günlük Görevler
                </h3>
                <button
                  type="button"
                  onClick={() => setActiveTab('quests')}
                  className="text-[#1CB0F6] font-extrabold text-[13px] uppercase tracking-wider bg-transparent border-0 p-0 cursor-pointer hover:underline"
                >
                  TÜMÜNÜ GÖR
                </button>
              </div>

              <div className="flex items-center gap-[14px]">
                {/* Lightning Bolt Icon */}
                <div className="w-[44px] h-[44px] rounded-xl bg-[#FFF5CC] flex items-center justify-center flex-shrink-0">
                  <svg viewBox="0 0 24 24" className="w-[26px] h-[26px]">
                    <polygon points="13,2 4,14 11,14 10,22 20,10 13,10" fill="#FFC800" />
                  </svg>
                </div>

                <div className="flex-1">
                  <div className="flex items-center justify-between mb-[6px]">
                    <span className="font-bold text-[15px] text-[#4B4B4B]">10 XP kazan</span>
                    <span className="font-extrabold text-[13px] text-[#AFAFAF]">
                      {Math.min(10, userXp)} / 10
                    </span>
                  </div>
                  <div className="w-full h-[14px] bg-[#E5E5E5] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#FFC800] rounded-full transition-all duration-500"
                      style={{ width: `${Math.max(8, Math.min(100, (userXp / 10) * 100))}%` }}
                    />
                  </div>
                </div>

                {/* Reward Chest Icon */}
                <div className="w-[36px] h-[36px] flex items-center justify-center flex-shrink-0">
                  <svg viewBox="0 0 32 32" className="w-[28px] h-[28px]">
                    <rect x="4" y="13" width="24" height="14" rx="3" fill="#FF9600" />
                    <path d="M4 13c0-4 3-7 7-7h10c4 0 7 3 7 7H4z" fill="#FFC800" />
                    <rect x="13" y="11" width="6" height="7" rx="2" fill="#FFFFFF" />
                  </svg>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* =====================================================================
          MOBILE BOTTOM NAVIGATION BAR (Visible on <lg, icons only)
      ===================================================================== */}
      <nav className="flex lg:hidden fixed bottom-0 left-0 right-0 h-[68px] bg-white border-t-2 border-[#E5E5E5] items-center justify-around px-[8px] z-30">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              aria-label={item.label}
              className={`w-[48px] h-[48px] rounded-xl flex items-center justify-center border-2 transition-all cursor-pointer ${
                isActive
                  ? 'bg-[#DDF4FF] border-[#84D8FF]'
                  : 'bg-transparent border-transparent hover:bg-[#F7F7F7]'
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
