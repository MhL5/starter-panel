"use client";

import Lottie, { type LottieRefCurrentProps } from "lottie-react";
import { useEffect, useRef, useState } from "react";

type LottiePlayerProps = {
  src: string;
  className?: string;
  loop?: boolean;
  autoplay?: boolean;
  onLoad?: () => void;
};

export function LottiePlayer({
  src,
  className = "",
  loop = true,
  autoplay = true,
  onLoad,
}: LottiePlayerProps) {
  const lottieRef = useRef<LottieRefCurrentProps>(null);
  const [animationData, setAnimationData] = useState<object | null>(null);
  const [error, setError] = useState<boolean>(false);

  useEffect(() => {
    let isMounted = true;
    const loadAnimation = async () => {
      try {
        const response = await fetch(encodeURI(src));
        if (!response.ok) throw new Error("Failed to load animation");
        const data = await response.json();
        if (isMounted) {
          setAnimationData(data);
          onLoad?.();
        }
      } catch (err) {
        if (isMounted) {
          // eslint-disable-next-line no-console
          console.error("Lottie fetch error:", err);
          setError(true);
        }
      }
    };

    loadAnimation();
    return () => {
      isMounted = false;
    };
  }, [src, onLoad]);

  if (error || !animationData) {
    return <div className={className} />;
  }

  return (
    <Lottie
      lottieRef={lottieRef}
      animationData={animationData}
      loop={loop}
      autoplay={autoplay}
      className={className}
    />
  );
}
