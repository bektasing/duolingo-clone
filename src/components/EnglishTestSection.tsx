import React from 'react';
import { LottieIllustration } from './LottieIllustration';

export const EnglishTestSection: React.FC = () => {
  const preventNav = (e: React.MouseEvent) => {
    e.preventDefault();
  };

  return (
    <section className="flex flex-col gap-[96px] py-[96px] lg:gap-0 lg:overflow-hidden bg-white">
      <section className="flex flex-col items-center gap-[32px] px-[15px] md:px-0 lg:flex-row lg:gap-[101px] lg:mx-auto lg:w-[988px]">
        {/* Text & CTA Column */}
        <div className="flex flex-col items-center gap-[24px] max-w-full text-center lg:items-start lg:flex-shrink-0 lg:text-left">
          <h2 className="font-feather text-[#58CC02] text-[36px] md:text-[48px] leading-[1.2] m-0 max-w-[340px] md:max-w-[503px]">
            <span>duolingo english&nbsp;test</span>
          </h2>

          <p className="text-[#777777] text-[17px] leading-[24px] m-0 max-w-[330px] md:max-w-[473px]">
            Güvenilir, hızlı ve uygun fiyatlı İngilizce testimiz, en yeni değerlendirme bilimini ve
            yapay zekâyı birleştirerek herkesin nerede ve ne zaman en iyi durumda olduklarını, doğru
            bir şekilde İngilizcelerini test etmelerini sağlar.
          </p>

          <a
            href="#englishtest"
            onClick={preventNav}
            className="btn-duo-outline max-w-[330px] w-full mx-auto lg:mx-0"
          >
            <span className="truncate">İNGİLİZCENİ BELGELE</span>
          </a>
        </div>

        {/* DET Globe Illustration */}
        <div className="aspect-square w-full max-w-[345px] md:max-w-none md:w-[452px] lg:flex-shrink-0 lg:w-[530px] relative leading-none">
          <LottieIllustration
            placeholderSrc="https://d35aaqx5ub95lt.cloudfront.net/images/splash/lottie/a50e95b2b4e8c91d610b9c7318389c1e.svg"
            lottieUrl="https://d35aaqx5ub95lt.cloudfront.net/lottie/splash/2c6db87220e7de95124c1a2882afd64f.json"
            loopSegment={[0, 115]}
            className="w-full h-full"
          />
        </div>
      </section>
    </section>
  );
};
