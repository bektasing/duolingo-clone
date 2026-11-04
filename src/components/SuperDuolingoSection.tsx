import React from 'react';
import { LottieIllustration } from './LottieIllustration';

export const SuperDuolingoSection: React.FC = () => {
  const preventNav = (e: React.MouseEvent) => {
    e.preventDefault();
  };

  return (
    <section className="bg-[#100F3E] w-full overflow-hidden">
      <div className="flex flex-col items-center justify-center min-h-[100vh] gap-[24px] pt-[48px] px-[15px] pb-[96px] md:gap-[40px] md:pt-[64px] md:px-0 md:pb-[152px] lg:flex-row lg:justify-end lg:py-[185px] lg:w-[988px] lg:mx-auto xl:justify-center xl:w-auto">
        {/* Super Duolingo Animated Phone & Heart Illustration */}
        <div className="aspect-square w-full max-w-[345px] md:max-w-none md:w-[452px] lg:flex-shrink-0 lg:w-[530px] relative leading-none">
          <LottieIllustration
            placeholderSrc="https://d35aaqx5ub95lt.cloudfront.net/images/splash/lottie/22fce01f6df43e0472d7585afad9a43a.svg"
            lottieUrl="https://d35aaqx5ub95lt.cloudfront.net/lottie/splash/904f242fe2ab5477e3b97928d3e1cb89.json"
            loopSegment={[35, 156]}
            className="w-full h-full"
          />
        </div>

        {/* Power Up With Super Duolingo Logo & 3D White CTA Button */}
        <div className="flex flex-col items-center gap-[48px] max-w-full">
          <picture>
            <source
              media="(min-width: 768px)"
              srcSet="https://d35aaqx5ub95lt.cloudfront.net/images/splash/3a733db6d6873e1a915f70cf72554ce3.svg"
              width={605}
              height={91}
            />
            <img
              alt="Süper Duolingo"
              src="https://d35aaqx5ub95lt.cloudfront.net/images/splash/dd7453522d3192d4df06d4652508b8bc.svg"
              width={339}
              height={55}
              className="h-auto max-w-full w-[339px] md:max-w-none md:w-[605px] lg:max-w-full"
            />
          </picture>

          <button
            type="button"
            onClick={preventNav}
            className="btn-duo-super max-w-[330px] w-full md:max-w-[605px] md:w-auto lg:max-w-[418px]"
          >
            <span className="truncate">1 HAFTA ÜCRETSİZ DENE</span>
          </button>
        </div>
      </div>
    </section>
  );
};
