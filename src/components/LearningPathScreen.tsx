import React, { useState } from 'react';
import { LanguageOption, LevelChoice } from '../types/flow';
import { LottieIllustration } from './LottieIllustration';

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
  iconSrc: string;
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
    iconSrc: '/learn-assets/node-star-active.svg',
    offsetX: 0,
  },
  {
    id: 'unit-1-lesson-2',
    title: 'Ders 2',
    subtitle: 'İçecek teklif et ve kabul et • 2/4',
    lessonNumber: 'Ders 2',
    status: 'locked',
    type: 'star',
    iconSrc: '/learn-assets/node-star-locked.svg',
    offsetX: -45,
  },
  {
    id: 'unit-1-chest',
    title: 'Hazine Sandığı',
    subtitle: 'Bonus mücevher ödülü',
    lessonNumber: 'Ödül',
    status: 'locked',
    type: 'chest',
    iconSrc: '/learn-assets/node-chest-locked.svg',
    offsetX: -70,
  },
  {
    id: 'unit-1-lesson-3',
    title: 'Ders 3',
    subtitle: 'İçecek teklif et ve kabul et • 3/4',
    lessonNumber: 'Ders 3',
    status: 'locked',
    type: 'star',
    iconSrc: '/learn-assets/node-star-locked.svg',
    offsetX: -45,
  },
  {
    id: 'unit-1-trophy',
    title: '1. Ünite Kupası',
    subtitle: 'Üniteyi tamamla ve kupayı kazan',
    lessonNumber: 'Ünite Sonu',
    status: 'locked',
    type: 'trophy',
    iconSrc: '/learn-assets/node-trophy-locked.svg',
    offsetX: 0,
  },
];

const FOOTER_LINKS_ROW_1 = [
  { label: 'HAKKINDA', href: 'https://about.duolingo.com' },
  { label: 'MAĞAZA', href: 'https://store.duolingo.com/' },
  { label: 'VERİM', href: 'https://tr.duolingo.com/efficacy' },
  { label: 'KARİYER', href: 'https://careers.duolingo.com' },
];
const FOOTER_LINKS_ROW_2 = [
  { label: 'YATIRIMCILAR', href: 'https://investors.duolingo.com' },
  { label: 'ŞARTLAR', href: 'https://tr.duolingo.com/terms' },
  { label: 'GİZLİLİK', href: 'https://tr.duolingo.com/privacy' },
];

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

  const navItems: { id: NavTab; label: string; iconSrc: string }[] = [
    {
      id: 'learn',
      label: 'ÖĞREN',
      iconSrc: '/learn-assets/nav-learn.svg',
    },
    {
      id: 'sounds',
      label: 'SESLER',
      iconSrc: '/learn-assets/nav-sounds.svg',
    },
    {
      id: 'leaderboards',
      label: 'PUAN TABLOLARI',
      iconSrc: '/learn-assets/nav-leaderboards.svg',
    },
    {
      id: 'quests',
      label: 'GÖREVLER',
      iconSrc: '/learn-assets/nav-quests.svg',
    },
    {
      id: 'shop',
      label: 'MAĞAZA',
      iconSrc: '/learn-assets/nav-shop.svg',
    },
    {
      id: 'profile',
      label: 'PROFİL',
      iconSrc: '/learn-assets/nav-profile.svg',
    },
    {
      id: 'more',
      label: 'DAHA FAZLA',
      iconSrc: '/learn-assets/nav-more.svg',
    },
  ];

  const renderUserStats = () => (
    <div className="flex items-center justify-between w-full px-[6px]">
      {/* 1. Selected Language Flag */}
      <button
        type="button"
        onClick={onChangeLanguage}
        title="Dil değiştir"
        className="flex items-center gap-[8px] px-[10px] py-[6px] rounded-xl hover:bg-[#202F36] transition-colors cursor-pointer bg-transparent border-0"
      >
        <img
          src={selectedLanguage.flag || '/learn-assets/stat-flag-en.svg'}
          alt={selectedLanguage.name}
          width={31}
          height={24}
          className="w-[31px] h-[24px] object-cover block rounded-[6px] border-2 border-white"
        />
      </button>

      {/* 2. Streak (Ateş İkonu - 0) */}
      <div
        className="flex items-center gap-[8px] px-[10px] py-[6px] rounded-xl hover:bg-[#202F36] transition-colors cursor-pointer select-none"
        title="Günlük Seri"
      >
        <img
          src="/learn-assets/stat-streak-zero.svg"
          alt="Seri"
          width={23}
          height={28}
          className="w-[23px] h-[28px] block"
        />
        <span className="font-extrabold text-[15px] text-[#37464F]">0</span>
      </div>

      {/* 3. Gems / Diamonds (Mavi Taş - 500) */}
      <div
        className="flex items-center gap-[8px] px-[10px] py-[6px] rounded-xl hover:bg-[#202F36] transition-colors cursor-pointer select-none"
        title="Mücevherler"
      >
        <img
          src="/learn-assets/stat-gems.svg"
          alt="Mücevher"
          width={22}
          height={28}
          className="w-[22px] h-[28px] block"
        />
        <span className="font-extrabold text-[15px] text-[#49C0F8]">500</span>
      </div>

      {/* 4. Hearts / Lives (Kırmızı Kalp - 5) */}
      <div
        className="flex items-center gap-[8px] px-[10px] py-[6px] rounded-xl hover:bg-[#202F36] transition-colors cursor-pointer select-none"
        title="Canlar"
      >
        <img
          src="/learn-assets/stat-hearts.svg"
          alt="Can"
          width={28}
          height={28}
          className="w-[28px] h-[28px] block"
        />
        <span className="font-extrabold text-[15px] text-[#FF4B4B]">{userHearts}</span>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#131F24] text-[#F1F7FB] font-duo flex flex-col lg:flex-row">
      {/* =====================================================================
          1. LEFT SIDEBAR (Desktop - Exact 256px width & real Duolingo SVGs)
      ===================================================================== */}
      <aside className="hidden lg:flex lg:flex-col w-[256px] fixed top-0 left-0 bottom-0 border-r-2 border-[#37464F] bg-[#131F24] px-[16px] pt-[32px] pb-[24px] z-30 select-none">
        {/* Official Green "duolingo" Wordmark SVG (128x30 at x=32, y=32) */}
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
            <img
              src="/learn-assets/logo-duolingo.svg"
              alt="duolingo"
              width={128}
              height={30}
              className="w-[128px] h-[30px] block"
            />
          </a>
        </div>

        {/* Navigation Links (60px vertical pitch) */}
        <nav className="flex flex-col gap-[8px] flex-1">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-[20px] px-[14px] h-[52px] rounded-[12px] border-2 text-left transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#202F36] border-[#3F85A7] text-[#49C0F8]'
                    : 'bg-transparent border-transparent text-[#F1F7FB] hover:bg-[#202F36]/60'
                }`}
              >
                <img
                  src={item.iconSrc}
                  alt=""
                  width={32}
                  height={32}
                  className="w-[32px] h-[32px] flex-shrink-0 block"
                />
                <span className="font-extrabold text-[15px] tracking-[0.8px] uppercase truncate">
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
        <div className="max-w-[1056px] mx-auto px-[16px] sm:px-[24px] pt-[24px] flex flex-col lg:flex-row justify-center gap-[48px]">
          {/* =================================================================
              2. CENTER COLUMN: LEARNING PATH (Width 592px)
          ================================================================= */}
          <main className="flex-1 max-w-[592px] mx-auto lg:mx-0 w-full flex flex-col items-center pt-[20px]">
            {/* Unit 1 Green Header Banner */}
            <div className="w-full bg-[#58CC02] rounded-[16px] px-[16px] py-[22px] text-white flex items-center justify-between gap-[16px] mb-[40px]">
              <div>
                <div className="flex items-center gap-[8px] text-[#D7FFB8] font-extrabold text-[15px] tracking-[0.6px] uppercase mb-[4px]">
                  <img
                    src="/learn-assets/unit-back-arrow.svg"
                    alt=""
                    width={16}
                    height={16}
                    className="w-[16px] h-[16px] opacity-80 block"
                  />
                  <span>1. KISIM, 1. ÜNİTE</span>
                </div>
                <h1 className="font-extrabold text-white text-[21px] leading-[26px] m-0">
                  İçecek teklif et ve kabul et
                </h1>
              </div>

              {/* REHBER Button */}
              <button
                type="button"
                onClick={() => setGuideOpen(!guideOpen)}
                className="flex items-center gap-[10px] bg-[#58CC02] hover:bg-[#61E002] active:translate-y-[2px] text-white border-2 border-[#46A302] border-b-4 active:border-b-2 px-[16px] h-[50px] rounded-[16px] font-extrabold text-[15px] tracking-[0.8px] uppercase cursor-pointer transition-all flex-shrink-0"
              >
                <img
                  src="/learn-assets/unit-guidebook.svg"
                  alt="Rehber"
                  width={24}
                  height={24}
                  className="w-[24px] h-[24px] block"
                />
                <span className="hidden sm:inline">REHBER</span>
              </button>
            </div>

            {/* Optional Guidebook Expandable Preview */}
            {guideOpen && (
              <div className="w-full bg-[#202F36] border-2 border-[#37464F] rounded-[16px] p-[20px] mb-[24px] text-left">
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
                CURVED / ZIGZAG LESSON NODES (Exact Duolingo SVGs & Positions)
            =============================================================== */}
            <div className="relative flex flex-col items-center w-full gap-[22px]">
              {/* Official Duo Animated Lottie Character (294x261) */}
              <div className="hidden sm:block absolute left-[calc(50%-14px)] top-[160px] w-[294px] h-[261px] pointer-events-none select-none z-10">
                <LottieIllustration
                  lottieUrl="/learn-assets/path-duo-lottie.json"
                  className="w-[294px] h-[261px]"
                />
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
                        className="mb-[6px] animate-bounce cursor-pointer bg-transparent border-0 p-0 focus:outline-none"
                      >
                        <div className="relative bg-[#131F24] border-2 border-[#37464F] px-[14px] py-[8px] rounded-[12px]">
                          <span className="font-extrabold text-[15px] tracking-[0.8px] text-[#58CC02] uppercase">
                            BAŞLAT
                          </span>
                          <div className="absolute left-1/2 -translate-x-1/2 -bottom-[8px] w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-t-[8px] border-t-[#37464F]" />
                          <div className="absolute left-1/2 -translate-x-1/2 -bottom-[6px] w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[6px] border-t-[#131F24]" />
                        </div>
                      </button>
                    )}

                    {/* Node Wrapper */}
                    <div className="relative flex items-center justify-center">
                      {/* 1. ACTIVE NODE (98x93 ProgressRing SVG + 70x57 3D Green Node) */}
                      {isActive && (
                        <div className="relative w-[98px] h-[93px] flex items-center justify-center">
                          {/* Exact Duolingo ProgressRing2 SVG */}
                          <svg
                            viewBox="0 0 100 100"
                            className="absolute inset-0 w-[98px] h-[93px] pointer-events-none"
                          >
                            <g transform="translate(50, 50)">
                              <path
                                d="M0,-50A50,50,0,1,1,0,50A50,50,0,1,1,0,-50M0,-42A42,42,0,1,0,0,42A42,42,0,1,0,0,-42Z"
                                fill="#37464F"
                              />
                            </g>
                          </svg>

                          <button
                            type="button"
                            data-test="active-lesson-node"
                            onClick={() =>
                              setActivePopoverNodeId(isPopoverOpen ? null : node.id)
                            }
                            aria-label={node.title}
                            className="relative z-10 w-[70px] h-[57px] -mt-[6px] rounded-[50%/50%] bg-[#58CC02] shadow-[0_8px_0_#46A302] hover:brightness-105 active:translate-y-[4px] active:shadow-[0_4px_0_#46A302] transition-all flex items-center justify-center cursor-pointer border-0"
                          >
                            <img
                              src={node.iconSrc}
                              alt=""
                              width={42}
                              height={34}
                              className="w-[42px] h-[34px] block"
                            />
                          </button>
                        </div>
                      )}

                      {/* 2. LOCKED TREASURE CHEST NODE (80x90 official SVG) */}
                      {!isActive && node.type === 'chest' && (
                        <div
                          aria-label={`${node.title} (Kilitli)`}
                          className="w-[80px] h-[90px] flex items-center justify-center select-none my-[2px]"
                        >
                          <img
                            src={node.iconSrc}
                            alt=""
                            width={80}
                            height={90}
                            className="w-[80px] h-[90px] block"
                          />
                        </div>
                      )}

                      {/* 3. LOCKED CIRCULAR NODES (Star & Trophy - 70x57 with #37464F face & #2B3840 3D shadow) */}
                      {!isActive && node.type !== 'chest' && (
                        <div className="w-[70px] h-[65px] flex items-start justify-center">
                          <button
                            type="button"
                            disabled
                            aria-label={`${node.title} (Kilitli)`}
                            className="w-[70px] h-[57px] rounded-[50%/50%] bg-[#37464F] shadow-[0_8px_0_#2B3840] flex items-center justify-center cursor-not-allowed border-0 relative select-none"
                          >
                            <img
                              src={node.iconSrc}
                              alt=""
                              width={42}
                              height={34}
                              className="w-[42px] h-[34px] block"
                            />
                          </button>
                        </div>
                      )}

                      {/* =====================================================
                          INTERACTIVE POPOVER / TOOLTIP FOR ACTIVE NODE
                      ===================================================== */}
                      {isActive && isPopoverOpen && (
                        <div
                          className="absolute top-[102px] left-1/2 -translate-x-1/2 w-[280px] sm:w-[300px] bg-[#58CC02] border-2 border-[#46A302] rounded-[20px] p-[20px] text-white shadow-2xl z-40"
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

                          {/* 3D White "BAŞLA" Button */}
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
            <div className="w-full mt-[40px] flex flex-col items-center">
              {/* Horizontal Lines + Centered Text */}
              <div className="w-full flex items-center gap-[16px] mb-[32px]">
                <div className="h-[2px] bg-[#37464F] flex-1" />
                <span className="text-[#52656D] font-extrabold text-[19px] whitespace-nowrap">
                  Nereli olduğunu söyle
                </span>
                <div className="h-[2px] bg-[#37464F] flex-1" />
              </div>

              {/* Floating "BURAYA ATLA!" Tooltip + Unit 2 Jump Node */}
              <div className="flex flex-col items-center">
                <button
                  type="button"
                  onClick={() => onStartLesson('unit-2-jump')}
                  className="mb-[8px] animate-bounce cursor-pointer bg-transparent border-0 p-0 focus:outline-none"
                >
                  <div className="relative bg-[#131F24] border-2 border-[#37464F] px-[16px] py-[10px] rounded-[12px]">
                    <span className="font-extrabold text-[15px] tracking-[0.8px] text-[#CE82FF] uppercase">
                      BURAYA ATLA!
                    </span>
                    <div className="absolute left-1/2 -translate-x-1/2 -bottom-[8px] w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-t-[8px] border-t-[#37464F]" />
                    <div className="absolute left-1/2 -translate-x-1/2 -bottom-[6px] w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[6px] border-t-[#131F24]" />
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => onStartLesson('unit-2-jump')}
                  aria-label="Ünite 2'ye atla"
                  className="w-[70px] h-[57px] rounded-[50%/50%] bg-[#37464F] shadow-[0_8px_0_#2B3840] hover:brightness-110 active:translate-y-[4px] active:shadow-[0_4px_0_#2B3840] transition-all flex items-center justify-center cursor-pointer border-0"
                >
                  <img
                    src="/learn-assets/node-jump-fastforward.svg"
                    alt=""
                    width={42}
                    height={34}
                    className="w-[42px] h-[34px] block"
                  />
                </button>
              </div>
            </div>
          </main>

          {/* =================================================================
              3. RIGHT SIDEBAR (Desktop Only: 368px width + Official SVGs)
          ================================================================= */}
          <aside className="hidden lg:flex lg:flex-col w-[368px] flex-shrink-0 gap-[24px]">
            {/* Top User Stats Bar */}
            <div className="sticky top-[16px] z-20 bg-[#131F24] py-[4px]">
              {renderUserStats()}
            </div>

            {/* Card 1: Puan Tablolarının kilidini aç! */}
            <div className="border-2 border-[#37464F] rounded-[16px] p-[20px] bg-[#131F24]">
              <h3 className="font-extrabold text-[#F1F7FB] text-[19px] leading-[24px] m-0 mb-[16px]">
                Puan Tablolarının kilidini aç!
              </h3>
              <div className="flex items-center gap-[16px]">
                <img
                  src="/learn-assets/widget-league-lock.svg"
                  alt=""
                  width={70}
                  height={50}
                  className="w-[70px] h-[50px] flex-shrink-0 block"
                />
                <p className="text-[#AFAFAF] text-[16px] font-medium leading-[22px] m-0">
                  Yarışmaya başlamak için 3 ders daha tamamla
                </p>
              </div>
            </div>

            {/* Card 2: Günlük Görevler */}
            <div className="border-2 border-[#37464F] rounded-[16px] p-[20px] bg-[#131F24]">
              <div className="flex items-center justify-between mb-[16px]">
                <h3 className="font-extrabold text-[#F1F7FB] text-[19px] leading-[24px] m-0">
                  Günlük Görevler
                </h3>
                <button
                  type="button"
                  onClick={() => setActiveTab('quests')}
                  className="text-[#49C0F8] font-extrabold text-[14px] uppercase tracking-[0.8px] bg-transparent border-0 p-0 cursor-pointer hover:brightness-110"
                >
                  TÜMÜNÜ GÖSTER
                </button>
              </div>

              <div className="flex items-center gap-[12px]">
                {/* Official Lightning Bolt SVG (60x60) */}
                <img
                  src="/learn-assets/widget-quest-bolt.svg"
                  alt=""
                  width={60}
                  height={60}
                  className="w-[60px] h-[60px] flex-shrink-0 block"
                />

                {/* Progress Bar + Chest */}
                <div className="flex-1">
                  <div className="font-bold text-[16px] text-[#F1F7FB] mb-[8px]">
                    10 Puan kazan
                  </div>

                  <div className="flex items-center">
                    <div className="relative flex-1 h-[20px] bg-[#37464F] rounded-l-full overflow-hidden flex items-center justify-center">
                      {userXp > 0 && (
                        <div
                          className="absolute left-0 top-0 bottom-0 bg-[#FFC800] transition-all duration-500"
                          style={{ width: `${Math.min(100, (userXp / 10) * 100)}%` }}
                        />
                      )}
                      <span className="relative z-10 font-extrabold text-[13px] text-[#778994]">
                        {Math.min(10, userXp)} / 10
                      </span>
                    </div>

                    {/* Official Attached Chest SVG (35x35) */}
                    <img
                      src="/learn-assets/widget-quest-chest.svg"
                      alt=""
                      width={35}
                      height={35}
                      className="w-[35px] h-[35px] -ml-[4px] flex-shrink-0 block"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Card 3: İlerlemeni kaydetmek için bir profil oluştur! */}
            <div className="border-2 border-[#37464F] rounded-[16px] p-[20px] bg-[#131F24]">
              <h3 className="font-extrabold text-[#F1F7FB] text-[19px] leading-[26px] m-0 mb-[20px]">
                İlerlemeni kaydetmek için bir profil oluştur!
              </h3>

              <div className="flex flex-col gap-[12px]">
                {/* Full-width Green Button: BİR PROFİL OLUŞTUR */}
                <button
                  type="button"
                  onClick={() => {}}
                  className="w-full h-[46px] rounded-[16px] bg-[#93D333] hover:bg-[#9FE03B] shadow-[0_4px_0_#79B928] active:translate-y-[2px] active:shadow-[0_2px_0_#79B928] text-[#131F24] font-extrabold text-[15px] tracking-[0.8px] uppercase border-0 cursor-pointer transition-all"
                >
                  BİR PROFİL OLUŞTUR
                </button>

                {/* Full-width Blue Button: GİRİŞ YAP */}
                <button
                  type="button"
                  onClick={() => {}}
                  className="w-full h-[46px] rounded-[16px] bg-[#49C0F8] hover:bg-[#5CC9FA] shadow-[0_4px_0_#1899D6] active:translate-y-[2px] active:shadow-[0_2px_0_#1899D6] text-[#131F24] font-extrabold text-[15px] tracking-[0.8px] uppercase border-0 cursor-pointer transition-all"
                >
                  GİRİŞ YAP
                </button>
              </div>
            </div>

            {/* Bottom Footer Links */}
            <div className="pt-[4px] flex flex-col items-center gap-[10px] select-none">
              <div className="flex flex-wrap items-center justify-center gap-x-[20px] gap-y-[6px]">
                {FOOTER_LINKS_ROW_1.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="text-[#52656D] hover:text-[#778994] font-extrabold text-[13px] tracking-[0.6px] uppercase no-underline transition-colors cursor-pointer"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
              <div className="flex flex-wrap items-center justify-center gap-x-[20px] gap-y-[6px]">
                {FOOTER_LINKS_ROW_2.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="text-[#52656D] hover:text-[#778994] font-extrabold text-[13px] tracking-[0.6px] uppercase no-underline transition-colors cursor-pointer"
                  >
                    {link.label}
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
              <img
                src={item.iconSrc}
                alt=""
                width={32}
                height={32}
                className="w-[32px] h-[32px] block"
              />
            </button>
          );
        })}
      </nav>
    </div>
  );
};
