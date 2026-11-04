import React, { useEffect, useRef, useState } from 'react';
import lottie, { AnimationItem } from 'lottie-web';

interface LottieIllustrationProps {
  lottieUrl?: string;
  placeholderSrc?: string;
  alt?: string;
  loopSegment?: [number, number];
  initialFrame?: number;
  loop?: boolean;
  className?: string;
  imgClassName?: string;
}

export const LottieIllustration: React.FC<LottieIllustrationProps> = ({
  lottieUrl,
  placeholderSrc,
  alt = '',
  loopSegment,
  initialFrame,
  loop = true,
  className = '',
  imgClassName = 'w-full h-full object-contain',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (!lottieUrl || !containerRef.current) return;

    let anim: AnimationItem | null = null;
    let isCancelled = false;

    const resolvedPath = lottieUrl.replace(
      'https://d35aaqx5ub95lt.cloudfront.net/lottie/splash/',
      '/lottie/'
    );

    anim = lottie.loadAnimation({
      container: containerRef.current,
      renderer: 'svg',
      loop: loop,
      autoplay: false,
      path: resolvedPath,
      rendererSettings: {
        preserveAspectRatio: 'xMidYMid meet',
      },
    });

    const handleDOMLoaded = () => {
      if (isCancelled || !anim) return;
      if (typeof initialFrame === 'number') {
        anim.goToAndStop(initialFrame, true);
      } else if (loopSegment) {
        anim.playSegments(loopSegment, true);
      } else {
        anim.play();
      }
      setIsLoaded(true);
    };

    anim.addEventListener('DOMLoaded', handleDOMLoaded);

    return () => {
      isCancelled = true;
      if (anim) {
        anim.removeEventListener('DOMLoaded', handleDOMLoaded);
        anim.destroy();
      }
    };
  }, [lottieUrl, loop, loopSegment?.[0], loopSegment?.[1], initialFrame]);

  return (
    <div className={`relative ${className}`}>
      {placeholderSrc && (
        <img
          src={placeholderSrc}
          alt={alt}
          className={`${imgClassName} ${
            isLoaded && lottieUrl ? 'invisible' : 'visible'
          }`}
        />
      )}
      {lottieUrl && (
        <div
          ref={containerRef}
          className={` inset-0 w-full h-full ${
            placeholderSrc ? 'absolute' : 'relative'
          } ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
        />
      )}
    </div>
  );
};
