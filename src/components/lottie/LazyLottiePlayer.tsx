"use client";

import { useRef, useEffect, useState } from "react";
import { LottiePlayer } from "./LottiePlayer";

interface LazyLottiePlayerProps {
  src: string;
  className?: string;
  loop?: boolean;
  autoplay?: boolean;
  loadOnHover?: boolean;
  loadOnVisible?: boolean;
}

export function LazyLottiePlayer({
  src,
  className = "",
  loop = true,
  autoplay = true,
  loadOnHover = false,
  loadOnVisible = true,
}: LazyLottiePlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (!loadOnVisible || shouldLoad) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { threshold: 0 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, [loadOnVisible, shouldLoad]);

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (loadOnHover && !shouldLoad) {
      setShouldLoad(true);
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  const showAnimation = loadOnHover ? shouldLoad && isHovered : shouldLoad;

  return (
    <div
      ref={containerRef}
      className={className}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {showAnimation && (
        <LottiePlayer
          src={src}
          loop={loop}
          autoplay={autoplay}
          className="h-full w-full"
        />
      )}
    </div>
  );
}
