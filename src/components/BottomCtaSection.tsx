import React from 'react';
import { LottieIllustration } from './LottieIllustration';

interface BottomCtaSectionProps {
  onStart?: () => void;
}

export const BottomCtaSection: React.FC<BottomCtaSectionProps> = ({
  onStart,
}) => {
  const preventNav = (e: React.MouseEvent) => {
    e.preventDefault();
  };

  return (
    <section className="flex items-end bg-white w-full">
      {/* Left green filler for ultra-wide screens (>1440px) */}
      <div className="bg-[#58CC02] flex-1 h-[416px]" />

      {/* Center 1440px container */}
      <div className="flex flex-col items-center max-w-[1440px] overflow-hidden w-full">
        {/* Heading & Green 3D Button */}
        <div className="flex flex-col items-center gap-[48px] max-w-full pt-[40px] px-[15px] pb-0 md:px-0 md:mb-[-8.7628865979%] lg:mb-[-10.3591160221%] relative z-10">
          <h1 className="font-feather text-[#58CC02] text-[36px] md:text-[48px] lg:text-[64px] tracking-[-0.02em] leading-[1.18] m-0 max-w-[330px] md:max-w-[485px] lg:max-w-[583px] text-center">
            duolingo ile bir dil öğren
          </h1>

          <button
            type="button"
            onClick={() => onStart?.()}
            className="btn-duo-green max-w-[330px] min-w-0 w-full"
          >
            <span className="truncate">BAŞLA</span>
          </button>
        </div>

        {/* Bottom Phone, Floating Items & Green Wave Transition */}
        <div className="aspect-[1448/708] flex min-w-[696px] pointer-events-none relative w-full">
          {/* Layer 1: Green Wavy Hill + Floating Chest, Heart, Flame, Gems */}
          <span className="absolute top-0 bottom-0 w-full mt-[-16.9889502762%]">
            <LottieIllustration
              placeholderSrc="https://d35aaqx5ub95lt.cloudfront.net/images/splash/lottie/890eb76de9a395b182c1c28322721405.svg"
              lottieUrl="https://d35aaqx5ub95lt.cloudfront.net/lottie/splash/9b9c41cb3a201cad24a2f18f90f4d564.json"
              loop={true}
              className="w-full h-full"
            />
          </span>
          {/* Layer 2: Rising Phone + Gold Coins in Center */}
          <span className="absolute top-0 bottom-0 w-full mt-[-16.9889502762%]">
            <LottieIllustration
              lottieUrl="https://d35aaqx5ub95lt.cloudfront.net/lottie/splash/98fa4e2fa26d365936333da24aba7e36.json"
              initialFrame={45}
              loop={false}
              className="w-full h-full"
            />
          </span>
          <div className="aspect-[1448/80] bg-[#58CC02] bottom-0 absolute w-full" />
        </div>
      </div>

      {/* Right green filler for ultra-wide screens (>1440px) */}
      <div className="bg-[#58CC02] flex-1 h-[416px]" />
    </section>
  );
};
