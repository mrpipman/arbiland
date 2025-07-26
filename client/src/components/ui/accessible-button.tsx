import { forwardRef } from 'react';
import { Button, ButtonProps } from './button';
import { useAccessibility } from '@/hooks/use-accessibility';
import { cn } from '@/lib/utils';

interface AccessibleButtonProps extends ButtonProps {
  ariaLabel?: string;
  ariaDescribedBy?: string;
  role?: string;
  tabIndex?: number;
  loading?: boolean;
  loadingText?: string;
}

const AccessibleButton = forwardRef<HTMLButtonElement, AccessibleButtonProps>(
  ({ 
    children, 
    ariaLabel, 
    ariaDescribedBy, 
    role = "button",
    tabIndex = 0,
    loading = false,
    loadingText = "Caricamento...",
    className,
    disabled,
    ...props 
  }, ref) => {
    const { prefersReducedMotion } = useAccessibility();
    
    return (
      <Button
        ref={ref}
        role={role}
        tabIndex={disabled ? -1 : tabIndex}
        aria-label={ariaLabel}
        aria-describedby={ariaDescribedBy}
        aria-disabled={disabled || loading}
        aria-busy={loading}
        className={cn(
          // Base focus styles
          "focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] focus-visible:ring-offset-2",
          // Reduced motion styles
          prefersReducedMotion && "transition-none",
          className
        )}
        disabled={disabled || loading}
        {...props}
      >
        {loading ? (
          <span className="flex items-center gap-2">
            <span 
              className={cn(
                "inline-block w-4 h-4 border-2 border-current border-t-transparent rounded-full",
                !prefersReducedMotion && "animate-spin"
              )}
              aria-hidden="true"
            />
            <span className="sr-only">{loadingText}</span>
            {loadingText}
          </span>
        ) : (
          children
        )}
      </Button>
    );
  }
);

AccessibleButton.displayName = "AccessibleButton";

export { AccessibleButton };
export type { AccessibleButtonProps };