import { useEffect, useRef } from 'react';
import Lottie from 'lottie-react';
import { useAnimationSpeed } from '@/hooks/use-animation-speed';

interface LottieAnimationProps {
  animationData: any;
  className?: string;
  loop?: boolean;
  autoplay?: boolean;
  speed?: number;
  onComplete?: () => void;
  trigger?: boolean; // For triggering celebratory animations
  width?: number;
  height?: number;
}

export function LottieAnimation({
  animationData,
  className = '',
  loop = false,
  autoplay = true,
  speed = 1,
  onComplete,
  trigger = false,
  width = 200,
  height = 200
}: LottieAnimationProps) {
  const animationRef = useRef<any>(null);
  const { speed: animationSpeedSetting, systemPrefersReduced } = useAnimationSpeed();

  // Don't render animations if user prefers reduced motion
  if (systemPrefersReduced) {
    return null;
  }

  // Convert speed setting to numeric multiplier
  const getSpeedMultiplier = () => {
    switch (animationSpeedSetting) {
      case 'fast': return 1.5;
      case 'medium': return 1.0;
      case 'slow': return 0.7;
      case 'none': return 0;
      default: return 1.0;
    }
  };

  const effectiveSpeed = speed * getSpeedMultiplier();

  useEffect(() => {
    if (trigger && animationRef.current) {
      animationRef.current.goToAndPlay(0);
    }
  }, [trigger]);

  const lottieOptions = {
    animationData,
    loop,
    autoplay,
    style: { width, height },
    onComplete,
    lottieRef: animationRef
  };

  return (
    <div className={`lottie-container ${className}`}>
      <Lottie {...lottieOptions} />
    </div>
  );
}

// Celebration animations data (would be imported from actual Lottie files)
export const celebrationAnimations = {
  confetti: {
    // This would be actual Lottie JSON data
    v: "5.5.7",
    fr: 29.9700012207031,
    ip: 0,
    op: 90.0000036657751,
    w: 1920,
    h: 1080,
    nm: "Celebration Confetti",
    ddd: 0,
    assets: [],
    layers: []
  },
  fireworks: {
    v: "5.5.7",
    fr: 29.9700012207031,
    ip: 0,
    op: 120.000004882813,
    w: 1920,
    h: 1080,
    nm: "Fireworks Celebration",
    ddd: 0,
    assets: [],
    layers: []
  },
  trophy: {
    v: "5.5.7",
    fr: 29.9700012207031,
    ip: 0,
    op: 60.0000024414063,
    w: 400,
    h: 400,
    nm: "Trophy Win",
    ddd: 0,
    assets: [],
    layers: []
  },
  coinFlip: {
    v: "5.5.7",
    fr: 29.9700012207031,
    ip: 0,
    op: 90.0000036657751,
    w: 400,
    h: 400,
    nm: "Coin Flip Success",
    ddd: 0,
    assets: [],
    layers: []
  }
};

// Specialized celebration components
export function ConfettiCelebration({ 
  trigger, 
  onComplete 
}: { 
  trigger: boolean; 
  onComplete?: () => void; 
}) {
  return (
    <LottieAnimation
      animationData={celebrationAnimations.confetti}
      trigger={trigger}
      onComplete={onComplete}
      className="fixed inset-0 pointer-events-none z-50"
      width={window.innerWidth}
      height={window.innerHeight}
      loop={false}
      autoplay={false}
    />
  );
}

export function TrophyCelebration({ 
  trigger, 
  onComplete 
}: { 
  trigger: boolean; 
  onComplete?: () => void; 
}) {
  return (
    <LottieAnimation
      animationData={celebrationAnimations.trophy}
      trigger={trigger}
      onComplete={onComplete}
      className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none z-50"
      width={300}
      height={300}
      loop={false}
      autoplay={false}
    />
  );
}

export function ProfitCelebration({ 
  profitAmount, 
  trigger, 
  onComplete 
}: { 
  profitAmount: number; 
  trigger: boolean; 
  onComplete?: () => void; 
}) {
  // Choose animation based on profit amount
  const getAnimationType = () => {
    if (profitAmount > 100) return celebrationAnimations.fireworks;
    if (profitAmount > 50) return celebrationAnimations.confetti;
    return celebrationAnimations.coinFlip;
  };

  return (
    <LottieAnimation
      animationData={getAnimationType()}
      trigger={trigger}
      onComplete={onComplete}
      className="fixed inset-0 pointer-events-none z-50"
      width={window.innerWidth}
      height={window.innerHeight}
      loop={false}
      autoplay={false}
    />
  );
}