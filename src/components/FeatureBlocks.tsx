import React from 'react';
import { LottieIllustration } from './LottieIllustration';

interface FeatureBlockData {
  id: string;
  title: string;
  description: React.ReactNode;
  placeholderSrc: string;
  lottieUrl: string;
  loopSegment: [number, number];
  flip?: boolean;
}

export const FeatureBlocks: React.FC = () => {
  const preventNav = (e: React.MouseEvent) => {
    e.preventDefault();
  };

  const features: FeatureBlockData[] = [
    {
      id: 'free-fun-effective',
      title: 'ücretsiz. eğlenceli. etkili.',
      description: (
        <span>
          Duolingo ile öğrenmek hem eğlencelidir hem de{' '}
          <a
            href="#efficacy"
            onClick={preventNav}
            className="text-[#1CB0F6] font-bold hover:brightness-95 no-underline"
          >
            araştırmalarımız Duolingo&apos;nun işe yaradığını gösterir
          </a>
          ! Hızlı ve kısa süren derslerle gerçek hayattaki iletişim becerilerini kazanırken puan
          kazanır ve yeni düzeylerin kilidini açabilirsin.
        </span>
      ),
      placeholderSrc:
        'https://d35aaqx5ub95lt.cloudfront.net/images/splash/lottie/23ab11cb1e1a9aff54facdf57833373d.svg',
      lottieUrl:
        'https://d35aaqx5ub95lt.cloudfront.net/lottie/splash/aea5aff1143a9410b81448245ad7c839.json',
      loopSegment: [291, 450],
      flip: false,
    },
    {
      id: 'backed-by-science',
      title: 'bilime dayalı',
      description:
        'Okuma, yazma, dinleme ve konuşma becerilerini etkili bir öğreten kurslar oluşturmak için araştırmaya dayalı öğretim yöntemleri ile keyifli içeriğin bir kombinasyonunu kullanıyoruz!',
      placeholderSrc:
        'https://d35aaqx5ub95lt.cloudfront.net/images/splash/lottie/08ec8d0260c55c054e1b97bcbc96ea0f.svg',
      lottieUrl:
        'https://d35aaqx5ub95lt.cloudfront.net/lottie/splash/71b01cd301b53ec9879f2d06eb85f5db.json',
      loopSegment: [190, 532],
      flip: true,
    },
    {
      id: 'stay-motivated',
      title: 'motivasyonunu koru',
      description:
        "Oyun tarzında özellikler, eğlenceli mücadeleler ve dost canlısı maskotumuz baykuş Duo'nun hatırlatmaları ile dil öğrenimini alışkanlık haline getirmeyi kolaylaştırıyoruz.",
      placeholderSrc:
        'https://d35aaqx5ub95lt.cloudfront.net/images/splash/lottie/833a22b2834050d139f266a29899bb00.svg',
      lottieUrl:
        'https://d35aaqx5ub95lt.cloudfront.net/lottie/splash/82f26795696242931a7b905b4918eb1e.json',
      loopSegment: [200, 300],
      flip: false,
    },
    {
      id: 'personalized-learning',
      title: 'kişiselleştirilmiş öğrenim',
      description:
        'Yapay zekâ ve dil biliminin en yararlı özelliklerinin bir araya getirildiği derslerimiz, en doğru düzey ve hızda öğrenmene yardımcı olacak şekilde sana özel hâle geliyor.',
      placeholderSrc:
        'https://d35aaqx5ub95lt.cloudfront.net/images/splash/lottie/9d3c2c99dd19996319a372f79b2ed3c1.svg',
      lottieUrl:
        'https://d35aaqx5ub95lt.cloudfront.net/lottie/splash/e97b1cde32a58c629a0193eea36ddaab.json',
      loopSegment: [188, 376],
      flip: true,
    },
  ];

  return (
    <section className="flex flex-col gap-[96px] py-[96px] lg:gap-0 lg:overflow-hidden bg-white">
      {features.map((item) => (
        <section
          key={item.id}
          className={`flex flex-col items-center gap-[32px] px-[15px] md:px-0 lg:w-[988px] lg:mx-auto lg:gap-[101px] ${
            item.flip ? 'lg:flex-row-reverse' : 'lg:flex-row'
          }`}
        >
          {/* Text Column */}
          <div className="flex flex-col items-center gap-[24px] max-w-full text-center lg:items-start lg:flex-shrink-0 lg:text-left">
            <h2 className="font-feather text-[#58CC02] text-[36px] md:text-[48px] leading-[1.2] m-0 max-w-[340px] md:max-w-[503px]">
              {item.title}
            </h2>
            <p className="text-[#777777] text-[17px] leading-[24px] m-0 max-w-[330px] md:max-w-[473px]">
              {item.description}
            </p>
          </div>

          {/* Illustration Column */}
          <div className="aspect-square w-full max-w-[345px] md:max-w-none md:w-[452px] lg:flex-shrink-0 lg:w-[530px] relative leading-none">
            <LottieIllustration
              placeholderSrc={item.placeholderSrc}
              lottieUrl={item.lottieUrl}
              loopSegment={item.loopSegment}
              className="w-full h-full"
            />
          </div>
        </section>
      ))}
    </section>
  );
};
