import React, { useEffect, useState } from 'react';
import { LottieIllustration } from './LottieIllustration';
import { SITE_LANGUAGES } from './Footer';

interface LanguageItem {
  name: string;
  icon: string;
  href: string;
}

const LANGUAGES: LanguageItem[] = [
  {
    name: 'İNGİLİZCE',
    icon: 'https://d35aaqx5ub95lt.cloudfront.net/vendor/bbe17e16aa4a106032d8e3521eaed13e.svg',
    href: 'https://tr.duolingo.com/course/en/tr/%C4%B0ngilizce-ogren',
  },
  {
    name: 'SATRANÇ',
    icon: 'https://d35aaqx5ub95lt.cloudfront.net/vendor/c8bad7c09aaf7bc29ddddc50808adb54.svg',
    href: 'https://tr.duolingo.com/chess',
  },
  {
    name: 'İSPANYOLCA',
    icon: 'https://d35aaqx5ub95lt.cloudfront.net/vendor/59a90a2cedd48b751a8fd22014768fd7.svg',
    href: 'https://tr.duolingo.com/course/es/tr/%C4%B0spanyolca-ogren',
  },
  {
    name: 'FRANSIZCA',
    icon: 'https://d35aaqx5ub95lt.cloudfront.net/vendor/482fda142ee4abd728ebf4ccce5d3307.svg',
    href: 'https://tr.duolingo.com/course/fr/tr/Frans%C4%B1zca-ogren',
  },
  {
    name: 'ALMANCA',
    icon: 'https://d35aaqx5ub95lt.cloudfront.net/vendor/c71db846ffab7e0a74bc6971e34ad82e.svg',
    href: 'https://tr.duolingo.com/course/de/tr/Almanca-ogren',
  },
  {
    name: 'İTALYANCA',
    icon: 'https://d35aaqx5ub95lt.cloudfront.net/vendor/635a09df9323279d39934a991edd4510.svg',
    href: 'https://tr.duolingo.com/course/it/tr/%C4%B0talyanca-ogren',
  },
  {
    name: 'PORTEKİZCE',
    icon: 'https://d35aaqx5ub95lt.cloudfront.net/vendor/27d253ae1272917fc9f4a79459aacd53.svg',
    href: 'https://tr.duolingo.com/course/pt/tr/Portekizce-ogren',
  },
  {
    name: 'JAPONCA',
    icon: 'https://d35aaqx5ub95lt.cloudfront.net/vendor/edea4fa18ff3e7d8c0282de3f102aaed.svg',
    href: 'https://tr.duolingo.com/course/ja/tr/Japonca-ogren',
  },
  {
    name: 'KORECE',
    icon: 'https://d35aaqx5ub95lt.cloudfront.net/vendor/ec5835ac9f465ff3dad4b1b8725d4314.svg',
    href: 'https://tr.duolingo.com/course/ko/tr/Korece-ogren',
  },
  {
    name: 'RUSÇA',
    icon: 'https://d35aaqx5ub95lt.cloudfront.net/vendor/eadd7804652170c33814a89482f1f353.svg',
    href: 'https://tr.duolingo.com/course/ru/tr/Rus%C3%A7a-ogren',
  },
  {
    name: 'ÇİNCE (BASİTLEŞTİRİLMİŞ)',
    icon: 'https://d35aaqx5ub95lt.cloudfront.net/vendor/9905aa3a86fcb9e351b0b3bfaf04d8b9.svg',
    href: 'https://tr.duolingo.com/course/zh/tr/%C3%87ince-Basitle%C5%9Ftirilmi%C5%9F%20ogren',
  },
];

interface HeaderHeroProps {
  onStart?: () => void;
  onSelectLanguage?: (langName: string) => void;
}

export const HeaderHero: React.FC<HeaderHeroProps> = ({
  onStart,
  onSelectLanguage,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [showStickyCta, setShowStickyCta] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [carouselPage, setCarouselPage] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
      setShowStickyCta(window.scrollY > 380);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const visibleLanguages =
    carouselPage === 0 ? LANGUAGES.slice(0, 7) : LANGUAGES.slice(4, 11);

  return (
    <header className="flex flex-col min-h-[100svh] overflow-hidden pt-[70px] bg-white">
      {/* Top Fixed Bar */}
      <div
        className={`fixed top-0 left-0 w-full z-20 bg-white border-b-2 transition-colors duration-300 ${
          scrolled ? 'border-[#E5E5E5]' : 'border-transparent'
        }`}
      >
        <nav className="flex items-center justify-center lg:justify-between h-[70px] px-[15px] md:px-[40px] lg:px-0 max-w-[988px] mx-auto w-full">
          <a
            href="https://tr.duolingo.com/"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            aria-label="Duolingo"
            className="inline-flex items-center focus:outline-none cursor-pointer"
          >
            <img
              src="https://d35aaqx5ub95lt.cloudfront.net/images/splash/f92d5f2f7d56636846861c458c0d0b6c.svg"
              alt="Duolingo"
              className="w-[161px] h-[38px] md:w-[179px] md:h-[42px]"
            />
          </a>

          <div className="hidden lg:block relative">
            {showStickyCta ? (
              <button
                type="button"
                onClick={() => onStart?.()}
                data-test="get-started-nav"
                className="btn-duo-green !h-[46px] !px-[24px] !w-auto"
              >
                <span className="truncate">BAŞLA</span>
              </button>
            ) : (
              <div
                className="relative"
                onMouseEnter={() => setLangDropdownOpen(true)}
                onMouseLeave={() => setLangDropdownOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => setLangDropdownOpen((prev) => !prev)}
                  className="flex items-center whitespace-nowrap text-[#AFAFAF] hover:brightness-90 active:translate-y-[1px] transition-all text-[15px] font-bold tracking-[0.8px] uppercase cursor-pointer bg-transparent border-0 p-0 py-[10px]"
                >
                  <span>SİTE DİLİ: TÜRKÇE</span>
                  <img
                    src="https://d35aaqx5ub95lt.cloudfront.net/images/splash/c6eae48dd48246c89e415b89f9e55282.svg"
                    alt=""
                    className="w-[14px] h-[14px] ml-[8px]"
                  />
                </button>

                {langDropdownOpen && (
                  <div className="absolute right-0 top-full pt-[4px] z-30">
                    <div className="bg-white border-2 border-[#E5E5E5] rounded-[16px] shadow-lg p-[16px] w-[320px] max-h-[360px] overflow-y-auto grid grid-cols-2 gap-x-[12px] gap-y-[8px]">
                      {SITE_LANGUAGES.map((lang) => (
                        <a
                          key={lang.label}
                          href={lang.href}
                          className="text-[#777777] hover:text-[#4B4B4B] hover:bg-[#F7F7F7] px-[10px] py-[6px] rounded-[10px] text-[14px] font-bold no-underline transition-colors truncate"
                        >
                          {lang.label}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </nav>
      </div>

      {/* Hero Center Content */}
      <div className="flex flex-col flex-grow items-center justify-center px-[15px] pt-[10px] pb-[20px] md:px-[40px] md:pt-[16px] md:pb-[48px] lg:flex-row lg:justify-end lg:gap-[80px] lg:py-[48px] lg:px-0 lg:w-[988px] lg:mx-auto">
        {/* Hero Character Illustration */}
        <div className="flex items-end justify-center relative lg:mr-[-65px]">
          <LottieIllustration
            lottieUrl="https://d35aaqx5ub95lt.cloudfront.net/lottie/splash/50bda50231c0bce1584e982cebfe8f33.json"
            placeholderSrc="https://d35aaqx5ub95lt.cloudfront.net/images/splash/lottie/56afa7d9803ab5e57d99b4e4e0cd8932.png"
            loopSegment={[130, 290]}
            className="aspect-square w-full max-w-[273px] md:max-w-none md:w-[424px] leading-none"
          />
        </div>

        {/* Hero Heading & 3D CTA Buttons */}
        <div className="flex flex-col items-center flex-1 md:flex-initial">
          <h1 className="text-[#4B4B4B] text-[32px] font-bold leading-[40px] text-center max-w-[345px] mt-[10px] md:mt-[16px] md:max-w-[480px] lg:mt-0 lg:w-[480px] m-0">
            Dil, satranç ve daha fazlasını öğrenmenin en eğlenceli yolu!
          </h1>

          <div className="flex flex-col gap-[12px] mt-[20px] md:mt-[40px] w-full max-w-[330px]">
            <button
              type="button"
              onClick={() => onStart?.()}
              data-test="get-started-top"
              className="btn-duo-green w-full"
            >
              <span className="truncate">BAŞLA</span>
            </button>

            <button
              type="button"
              onClick={() => onStart?.()}
              data-test="have-account"
              className="btn-duo-outline w-full"
            >
              <span className="truncate">ZATEN HESABIM VAR</span>
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Language Bar */}
      <div className="flex items-center justify-center h-[80px] border-t-2 border-b-2 border-[#E5E5E5] px-[16px] md:px-[40px] bg-white">
        <nav className="grid grid-cols-[min-content_1fr_min-content] items-center gap-[16px] md:gap-[24px] h-[74px] max-w-[1120px] w-full">
          {/* Left Caret */}
          <button
            type="button"
            onClick={() => setCarouselPage((prev) => (prev === 0 ? 1 : 0))}
            aria-label="Önceki diller"
            className="text-[#AFAFAF] hover:text-[#777777] active:scale-95 transition-transform cursor-pointer bg-transparent border-0 p-0 flex items-center justify-center"
          >
            <svg className="w-[14px] h-[14px]" fill="none" viewBox="0 0 16 16">
              <path
                d="M10 2L4 8L10 14"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
              />
            </svg>
          </button>

          {/* Languages List */}
          <div className="overflow-hidden">
            <ul className="flex items-center justify-between gap-[16px] lg:gap-[8px] m-0 p-0 list-none transition-all duration-300">
              {visibleLanguages.map((lang) => (
                <li key={lang.name} className="flex-shrink-0">
                  <a
                    href={lang.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectLanguage?.(lang.name);
                    }}
                    className="flex items-center justify-center text-[#777777] hover:text-[#4B4B4B] transition-colors no-underline group bg-transparent border-0 p-0 cursor-pointer"
                  >
                    <img
                      src={lang.icon}
                      alt=""
                      className="mr-[10px] flex-shrink-0"
                      style={{ width: '36px', height: '27.7714px' }}
                    />
                    <span className="text-[15px] font-bold tracking-[0.8px] uppercase whitespace-nowrap">
                      {lang.name}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Caret */}
          <button
            type="button"
            onClick={() => setCarouselPage((prev) => (prev === 0 ? 1 : 0))}
            aria-label="Sonraki diller"
            className="text-[#AFAFAF] hover:text-[#777777] active:scale-95 transition-transform cursor-pointer bg-transparent border-0 p-0 flex items-center justify-center"
          >
            <svg className="w-[14px] h-[14px]" fill="none" viewBox="0 0 16 16">
              <path
                d="M6 2L12 8L6 14"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
              />
            </svg>
          </button>
        </nav>
      </div>
    </header>
  );
};
