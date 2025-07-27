import React, { useEffect, useRef, useState } from 'react';
import { useToast } from '@/hooks/use-toast';

interface GestureHandlers {
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
  onSwipeUp?: () => void;
  onSwipeDown?: () => void;
  onPinchZoom?: (scale: number) => void;
  onDoubleTap?: () => void;
  onLongPress?: () => void;
}

interface MobileGesturesProps {
  children: React.ReactNode;
  handlers: GestureHandlers;
  className?: string;
  disabled?: boolean;
}

export function MobileGestures({ children, handlers, className = '', disabled = false }: MobileGesturesProps) {
  const elementRef = useRef<HTMLDivElement>(null);
  const [touchStart, setTouchStart] = useState<{ x: number; y: number; time: number } | null>(null);
  const [touchEnd, setTouchEnd] = useState<{ x: number; y: number; time: number } | null>(null);
  const [lastTap, setLastTap] = useState<number>(0);
  const [longPressTimer, setLongPressTimer] = useState<NodeJS.Timeout | null>(null);
  const [initialDistance, setInitialDistance] = useState<number>(0);
  const { toast } = useToast();

  // Configuration
  const minSwipeDistance = 50;
  const maxSwipeTime = 1000;
  const doubleTapDelay = 300;
  const longPressDelay = 500;

  const getDistance = (touch1: Touch, touch2: Touch): number => {
    const dx = touch1.clientX - touch2.clientX;
    const dy = touch1.clientY - touch2.clientY;
    return Math.sqrt(dx * dx + dy * dy);
  };

  const handleTouchStart = (e: TouchEvent) => {
    if (disabled) return;

    const touch = e.touches[0];
    const now = Date.now();
    
    setTouchStart({
      x: touch.clientX,
      y: touch.clientY,
      time: now
    });

    // Handle pinch gesture
    if (e.touches.length === 2) {
      const distance = getDistance(e.touches[0], e.touches[1]);
      setInitialDistance(distance);
    }

    // Setup long press detection
    if (handlers.onLongPress) {
      const timer = setTimeout(() => {
        handlers.onLongPress?.();
        toast({
          title: "Long Press Detected",
          description: "Special action triggered",
          duration: 1500
        });
      }, longPressDelay);
      setLongPressTimer(timer);
    }
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (disabled) return;

    // Cancel long press if finger moves
    if (longPressTimer) {
      clearTimeout(longPressTimer);
      setLongPressTimer(null);
    }

    // Handle pinch zoom
    if (e.touches.length === 2 && handlers.onPinchZoom && initialDistance > 0) {
      const currentDistance = getDistance(e.touches[0], e.touches[1]);
      const scale = currentDistance / initialDistance;
      handlers.onPinchZoom(scale);
    }
  };

  const handleTouchEnd = (e: TouchEvent) => {
    if (disabled) return;

    // Clear long press timer
    if (longPressTimer) {
      clearTimeout(longPressTimer);
      setLongPressTimer(null);
    }

    if (!touchStart) return;

    const touch = e.changedTouches[0];
    const now = Date.now();
    
    setTouchEnd({
      x: touch.clientX,
      y: touch.clientY,
      time: now
    });

    const deltaX = touch.clientX - touchStart.x;
    const deltaY = touch.clientY - touchStart.y;
    const deltaTime = now - touchStart.time;
    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

    // Handle double tap
    if (handlers.onDoubleTap && distance < 20 && deltaTime < 300) {
      const timeSinceLastTap = now - lastTap;
      if (timeSinceLastTap < doubleTapDelay) {
        handlers.onDoubleTap();
        toast({
          title: "Double Tap",
          description: "Quick action triggered",
          duration: 1500
        });
        setLastTap(0); // Reset to prevent triple tap
        return;
      }
      setLastTap(now);
    }

    // Handle swipe gestures
    if (distance >= minSwipeDistance && deltaTime <= maxSwipeTime) {
      const isHorizontal = Math.abs(deltaX) > Math.abs(deltaY);
      
      if (isHorizontal) {
        if (deltaX > 0) {
          // Swipe right
          handlers.onSwipeRight?.();
          toast({
            title: "Swipe Right",
            description: "Navigating forward",
            duration: 1000
          });
        } else {
          // Swipe left
          handlers.onSwipeLeft?.();
          toast({
            title: "Swipe Left",
            description: "Navigating back",
            duration: 1000
          });
        }
      } else {
        if (deltaY > 0) {
          // Swipe down
          handlers.onSwipeDown?.();
          toast({
            title: "Swipe Down",
            description: "Refreshing content",
            duration: 1000
          });
        } else {
          // Swipe up
          handlers.onSwipeUp?.();
          toast({
            title: "Swipe Up",
            description: "Loading more",
            duration: 1000
          });
        }
      }
    }

    // Reset pinch
    setInitialDistance(0);
  };

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    // Add touch event listeners
    element.addEventListener('touchstart', handleTouchStart, { passive: false });
    element.addEventListener('touchmove', handleTouchMove, { passive: false });
    element.addEventListener('touchend', handleTouchEnd, { passive: false });

    // Prevent default browser gestures that might interfere
    const preventDefaults = (e: TouchEvent) => {
      if (e.touches.length > 1) {
        e.preventDefault(); // Prevent pinch-to-zoom
      }
    };

    element.addEventListener('touchstart', preventDefaults, { passive: false });

    return () => {
      element.removeEventListener('touchstart', handleTouchStart);
      element.removeEventListener('touchmove', handleTouchMove);
      element.removeEventListener('touchend', handleTouchEnd);
      element.removeEventListener('touchstart', preventDefaults);
      
      if (longPressTimer) {
        clearTimeout(longPressTimer);
      }
    };
  }, [disabled, handlers, touchStart, initialDistance, lastTap, longPressTimer]);

  return (
    <div 
      ref={elementRef}
      className={`touch-manipulation select-none ${className}`}
      style={{ 
        touchAction: disabled ? 'auto' : 'none',
        userSelect: 'none',
        WebkitUserSelect: 'none',
        WebkitTouchCallout: 'none'
      }}
    >
      {children}
    </div>
  );
}

// Hook for common gesture patterns
export function useCommonGestures() {
  const navigate = (path: string) => {
    window.location.href = path;
  };

  const refresh = () => {
    window.location.reload();
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goBack = () => {
    if (window.history.length > 1) {
      window.history.back();
    } else {
      navigate('/');
    }
  };

  return {
    // Navigation gestures
    navigationGestures: {
      onSwipeLeft: goBack,
      onSwipeRight: () => navigate('/opportunities'),
      onSwipeUp: scrollToTop,
      onSwipeDown: refresh,
      onDoubleTap: () => navigate('/'),
    },

    // Content gestures
    contentGestures: {
      onSwipeLeft: () => {
        // Previous page/content
        const prevButton = document.querySelector('[data-prev]') as HTMLButtonElement;
        if (prevButton) prevButton.click();
      },
      onSwipeRight: () => {
        // Next page/content
        const nextButton = document.querySelector('[data-next]') as HTMLButtonElement;
        if (nextButton) nextButton.click();
      },
      onSwipeUp: () => {
        // Load more content
        const loadMoreButton = document.querySelector('[data-load-more]') as HTMLButtonElement;
        if (loadMoreButton) loadMoreButton.click();
      },
      onSwipeDown: refresh,
      onPinchZoom: (scale: number) => {
        // Zoom functionality for charts/tables
        const zoomableElement = document.querySelector('[data-zoomable]') as HTMLElement;
        if (zoomableElement) {
          zoomableElement.style.transform = `scale(${Math.min(Math.max(scale, 0.5), 3)})`;
        }
      }
    },

    // Quick actions
    quickActionGestures: {
      onDoubleTap: () => {
        // Quick bet placement or favorites toggle
        const quickAction = document.querySelector('[data-quick-action]') as HTMLButtonElement;
        if (quickAction) quickAction.click();
      },
      onLongPress: () => {
        // Context menu or detailed view
        const contextMenu = document.querySelector('[data-context-menu]') as HTMLButtonElement;
        if (contextMenu) contextMenu.click();
      },
      onSwipeUp: () => navigate('/scanner'),
      onSwipeDown: () => navigate('/analytics')
    }
  };
}