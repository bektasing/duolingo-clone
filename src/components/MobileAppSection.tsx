import React from 'react';
import { LottieIllustration } from './LottieIllustration';

export const MobileAppSection: React.FC = () => {
  return (
    <section className="flex items-center justify-center min-h-[100vh] overflow-hidden bg-white">
      <div className="flex flex-col items-center max-w-[1728px] w-full pt-[96px] px-[15px] pb-0 md:pt-[140px] md:px-0 lg:pt-[140px] lg:pb-[96px]">
        {/* Heading & App Store / Google Play Buttons */}
        <div className="flex flex-col items-center gap-[32px] md:gap-[48px] z-10">
          <h1 className="font-feather text-[#042C60] text-[36px] md:text-[48px] lg:text-[64px] tracking-[-0.02em] leading-[1.18] m-0 max-w-[330px] md:max-w-[583px] text-center">
            istediğin zaman, istediğin yerde öğren
          </h1>

          <div className="flex flex-col gap-[16px] max-w-[330px] md:flex-row md:gap-[24px] md:justify-center md:max-w-none">
            {/* App Store Button */}
            <a
              href="https://itunes.apple.com/tr/app/duolingo-learn-spanish-french/id570060128?mt=8&at=1010lwpr"
              className="btn-duo-store"
            >
              <span className="w-[34px] h-[34px] self-start flex-shrink-0 text-[#4B4B4B]">
                <svg viewBox="0 0 37 37" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <title>badge-app-store</title>
                  <path
                    d="M26.9039 19.1188C26.9363 16.611 28.2528 14.2945 30.3922 12.981C29.0364 11.0473 26.8469 9.86522 24.4843 9.7914C21.9986 9.53084 19.5888 11.2768 18.3221 11.2768C17.0309 11.2768 15.0807 9.81727 12.9806 9.86042C10.2174 9.94957 7.7038 11.4804 6.35946 13.8929C3.49663 18.8428 5.63205 26.1174 8.3744 30.1184C9.74645 32.0776 11.35 34.2661 13.4482 34.1885C15.5014 34.1035 16.2682 32.881 18.7466 32.881C21.202 32.881 21.9215 34.1885 24.0623 34.1392C26.2655 34.1035 27.6536 32.1713 28.9775 30.1935C29.9633 28.7975 30.7219 27.2546 31.2252 25.622C28.6084 24.5167 26.907 21.9562 26.9039 19.1188V19.1188Z"
                    fill="currentColor"
                  />
                  <path
                    d="M22.8604 7.16005C24.0617 5.71991 24.6535 3.86887 24.5102 2C22.6749 2.1925 20.9796 3.06846 19.7621 4.45334C18.5599 5.81971 17.9508 7.60728 18.0691 9.42235C19.929 9.44147 21.6949 8.60765 22.8604 7.16005V7.16005Z"
                    fill="currentColor"
                  />
                </svg>
              </span>
              <span className="inline-block font-bold text-[17px] leading-[20px] tracking-normal normal-case text-left text-[#4B4B4B]">
                <span className="grid">
                  App Store&apos;dan{' '}
                  <span className="text-[14px] leading-[17px] mb-[1px]">indir</span>
                </span>
              </span>
            </a>

            {/* Google Play Button */}
            <a
              href="https://play.google.com/store/apps/details?hl=tr&id=com.duolingo&referrer=utm_source%3Dduolingo.com%26utm_medium%3Dduolingo_web%26utm_content%3Ddownload_button%26utm_campaign%3Dsplash"
              className="btn-duo-store"
            >
              <span className="w-[34px] h-[34px] self-start flex-shrink-0 text-[#4B4B4B]">
                <svg viewBox="0 0 37 37" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <title>badge-google-play</title>
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M3.80942 4.3203C3.80942 4.09554 3.82731 3.88521 3.86151 3.69016L17.8617 18.4703L3.83906 33.2741C3.81952 33.1218 3.80942 32.961 3.80942 32.792V4.3203ZM5.35237 35.0876C5.86758 35.1708 6.47838 35.0454 7.13188 34.6805L24.1811 25.1417L19.4773 20.1758L5.35237 35.0876ZM21.0928 18.4703L26.2937 23.9609L32.63 20.4164C34.4567 19.393 34.4567 17.7194 32.63 16.6985L26.1861 13.0933L21.0928 18.4703ZM24.0742 11.9117L7.13188 2.43299C6.60625 2.13818 6.10808 1.99915 5.66613 1.99915C5.60892 1.99915 5.55264 2.00146 5.49734 2.00606L19.4773 16.7648L24.0742 11.9117Z"
                    fill="currentColor"
                  />
                </svg>
              </span>
              <span className="inline-block font-bold text-[17px] leading-[20px] tracking-normal normal-case text-left text-[#4B4B4B]">
                <span className="grid">
                  Google Play&apos;den{' '}
                  <span className="text-[14px] leading-[17px] mb-[1px]">indir</span>
                </span>
              </span>
            </a>
          </div>
        </div>

        {/* Floating Phones & Icons Composition */}
        <div className="grid ml-[-120px] mt-[-90px] md:ml-[-180px] md:mt-[-200px] lg:ml-[-220px] lg:mt-[-340px] relative pointer-events-none">
          {/* Layer 1: Background floating app icons */}
          <div className="col-start-1 row-start-1 aspect-[4100/2300] w-[1200px] md:w-[1600px] lg:w-[2000px] leading-none">
            <LottieIllustration
              placeholderSrc="https://d35aaqx5ub95lt.cloudfront.net/images/splash/lottie/229d5f88cc9df2eb0b68f39466500911.svg"
              lottieUrl="https://d35aaqx5ub95lt.cloudfront.net/lottie/splash/c02b5f75d9ec48815e6a964f641a9fe2.json"
              loopSegment={[250, 560]}
              className="w-full h-full"
            />
          </div>
          {/* Layer 2: Foreground floating phones */}
          <div className="col-start-1 row-start-1 aspect-[4100/2300] w-[1200px] md:w-[1600px] lg:w-[2000px] leading-none">
            <LottieIllustration
              lottieUrl="https://d35aaqx5ub95lt.cloudfront.net/lottie/splash/c16e90b93e35750c893be4b58720cef2.json"
              initialFrame={235}
              loop={false}
              className="w-full h-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
