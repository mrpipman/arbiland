import { useState, useEffect } from 'react';

interface AccessibilitySettings {
  prefersReducedMotion: boolean;
  prefersHighContrast: boolean;
  prefersColorScheme: 'light' | 'dark' | 'no-preference';
}

export function useAccessibility(): AccessibilitySettings {
  const [settings, setSettings] = useState<AccessibilitySettings>(() => ({
    prefersReducedMotion: false,
    prefersHighContrast: false,
    prefersColorScheme: 'no-preference'
  }));

  useEffect(() => {
    // Check for reduced motion preference
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    
    // Check for high contrast preference
    const highContrastQuery = window.matchMedia('(prefers-contrast: high)');
    
    // Check for color scheme preference
    const darkSchemeQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const lightSchemeQuery = window.matchMedia('(prefers-color-scheme: light)');

    const updateSettings = () => {
      const prefersColorScheme = darkSchemeQuery.matches 
        ? 'dark' 
        : lightSchemeQuery.matches 
          ? 'light' 
          : 'no-preference';

      setSettings({
        prefersReducedMotion: reducedMotionQuery.matches,
        prefersHighContrast: highContrastQuery.matches,
        prefersColorScheme
      });

      // Apply reduced motion CSS class to body
      if (reducedMotionQuery.matches) {
        document.body.classList.add('reduce-motion');
      } else {
        document.body.classList.remove('reduce-motion');
      }

      // Apply high contrast CSS class to body
      if (highContrastQuery.matches) {
        document.body.classList.add('high-contrast');
      } else {
        document.body.classList.remove('high-contrast');
      }
    };

    // Initial check
    updateSettings();

    // Add event listeners
    reducedMotionQuery.addEventListener('change', updateSettings);
    highContrastQuery.addEventListener('change', updateSettings);
    darkSchemeQuery.addEventListener('change', updateSettings);
    lightSchemeQuery.addEventListener('change', updateSettings);

    // Cleanup
    return () => {
      reducedMotionQuery.removeEventListener('change', updateSettings);
      highContrastQuery.removeEventListener('change', updateSettings);
      darkSchemeQuery.removeEventListener('change', updateSettings);
      lightSchemeQuery.removeEventListener('change', updateSettings);
    };
  }, []);

  return settings;
}

// Utility function to get motion config for Framer Motion
export function getMotionConfig(prefersReducedMotion: boolean) {
  if (prefersReducedMotion) {
    return {
      initial: {},
      animate: {},
      exit: {},
      transition: { duration: 0 }
    };
  }
  
  return {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
    transition: { duration: 0.3, ease: "easeOut" }
  };
}

// Utility function for conditional motion
export function withReducedMotion<T>(
  normalConfig: T, 
  reducedConfig: T = {} as T, 
  prefersReducedMotion: boolean
): T {
  return prefersReducedMotion ? reducedConfig : normalConfig;
}