// Animation speed multipliers
export type AnimationSpeed = 'fast' | 'medium' | 'slow' | 'reduced';

export const speedMultipliers: Record<AnimationSpeed, number> = {
  fast: 0.7,     // 30% faster
  medium: 1.0,   // normal speed
  slow: 1.5,     // 50% slower
  reduced: 0.0   // no animations (prefers-reduced-motion)
};

// Check for reduced motion preference
export const prefersReducedMotion = () => {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

// Get animation speed from localStorage or default
export const getAnimationSpeed = (): AnimationSpeed => {
  if (typeof window === 'undefined') return 'medium';
  
  // Check system preference first
  if (prefersReducedMotion()) return 'reduced';
  
  // Check user preference from localStorage
  const savedSpeed = localStorage.getItem('animation-speed') as AnimationSpeed;
  return savedSpeed || 'medium';
};

// Set animation speed in localStorage
export const setAnimationSpeed = (speed: AnimationSpeed) => {
  if (typeof window === 'undefined') return;
  localStorage.setItem('animation-speed', speed);
};

// Get current speed multiplier
export const getCurrentSpeedMultiplier = (): number => {
  const speed = getAnimationSpeed();
  return speedMultipliers[speed];
};

// Centralized animation configuration with speed adjustment
export const getAnimationConfig = (speedOverride?: AnimationSpeed) => {
  const speed = speedOverride || getAnimationSpeed();
  const multiplier = speedMultipliers[speed];
  
  // Return no animations for reduced motion
  if (speed === 'reduced') {
    return {
      spring: {
        gentle: { stiffness: 0, damping: 0 },
        normal: { stiffness: 0, damping: 0 },
        snappy: { stiffness: 0, damping: 0 },
        bouncy: { stiffness: 0, damping: 0 }
      },
      duration: { instant: 0, fast: 0, normal: 0, slow: 0, deliberate: 0 },
      easing: { easeOut: "linear", easeIn: "linear", easeInOut: "linear", anticipate: [0, 0, 0, 0] },
      stagger: { children: 0, items: 0, cards: 0, toasts: 0 }
    };
  }
  
  return {
    // Spring physics settings for uniform feel
    spring: {
      gentle: { stiffness: 200, damping: 20 },
      normal: { stiffness: 300, damping: 25 },
      snappy: { stiffness: 400, damping: 30 },
      bouncy: { stiffness: 500, damping: 15 }
    },
    
    // Duration settings for consistent timing adjusted by speed multiplier
    duration: {
      instant: 0.1 * multiplier,
      fast: 0.2 * multiplier,
      normal: 0.3 * multiplier,
      slow: 0.5 * multiplier,
      deliberate: 0.8 * multiplier
    },
    
    // Easing curves
    easing: {
      easeOut: "easeOut",
      easeIn: "easeIn",
      easeInOut: "easeInOut",
      anticipate: [0.175, 0.885, 0.32, 1.275]
    },
    
    // Stagger settings for sequential animations adjusted by speed multiplier
    stagger: {
      children: 0.05 * multiplier,
      items: 0.1 * multiplier,
      cards: 0.15 * multiplier,
      toasts: 0.2 * multiplier
    }
  };
};

// Legacy export for backward compatibility
export const animationConfig = getAnimationConfig();

// Toast notification queue manager for "marea" effect
export class ToastQueue {
  private static instance: ToastQueue;
  private queue: Array<() => void> = [];
  private isProcessing = false;
  private currentDelay = 0;
  
  static getInstance(): ToastQueue {
    if (!ToastQueue.instance) {
      ToastQueue.instance = new ToastQueue();
    }
    return ToastQueue.instance;
  }
  
  addToast(toastFunction: () => void) {
    this.queue.push(toastFunction);
    this.processQueue();
  }
  
  private async processQueue() {
    if (this.isProcessing) return;
    
    this.isProcessing = true;
    
    while (this.queue.length > 0) {
      const toastFunction = this.queue.shift();
      if (toastFunction) {
        // Add delay for "marea" effect - each toast appears slightly after the previous
        await new Promise(resolve => setTimeout(resolve, this.currentDelay));
        toastFunction();
        this.currentDelay = Math.min(this.currentDelay + 300, 1200); // Max 1.2s delay
      }
    }
    
    // Reset delay after processing all toasts
    setTimeout(() => {
      this.currentDelay = 0;
    }, 2000);
    
    this.isProcessing = false;
  }
}