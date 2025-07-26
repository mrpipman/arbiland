import { useState, useEffect } from 'react';
import { AnimationSpeed, getAnimationSpeed, setAnimationSpeed, prefersReducedMotion } from '@/lib/animation-config';

export function useAnimationSpeed() {
  const [speed, setSpeed] = useState<AnimationSpeed>('medium');
  const [systemPrefersReduced, setSystemPrefersReduced] = useState(false);

  useEffect(() => {
    // Initialize with current speed
    const currentSpeed = getAnimationSpeed();
    setSpeed(currentSpeed);
    setSystemPrefersReduced(prefersReducedMotion());

    // Listen for media query changes
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (e: MediaQueryListEvent) => {
      setSystemPrefersReduced(e.matches);
      if (e.matches) {
        setSpeed('reduced');
      }
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const updateSpeed = (newSpeed: AnimationSpeed) => {
    // Don't allow overriding system preference for reduced motion
    if (systemPrefersReduced && newSpeed !== 'reduced') {
      return;
    }
    
    setAnimationSpeed(newSpeed);
    setSpeed(newSpeed);
    
    // Trigger a custom event to notify components about the change
    window.dispatchEvent(new CustomEvent('animation-speed-changed', { 
      detail: { speed: newSpeed } 
    }));
  };

  return {
    speed,
    updateSpeed,
    systemPrefersReduced,
    canChangeSpeed: !systemPrefersReduced
  };
}