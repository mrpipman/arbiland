import { forwardRef, ReactNode } from 'react';
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from './form';
import { useAccessibility } from '@/hooks/use-accessibility';
import { cn } from '@/lib/utils';
import { Control, FieldPath, FieldValues } from 'react-hook-form';

interface AccessibleFormFieldProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
> {
  control: Control<TFieldValues>;
  name: TName;
  label: string;
  description?: string;
  required?: boolean;
  children: ReactNode;
  className?: string;
}

function AccessibleFormField<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
>({
  control,
  name,
  label,
  description,
  required = false,
  children,
  className
}: AccessibleFormFieldProps<TFieldValues, TName>) {
  const { prefersReducedMotion } = useAccessibility();
  const fieldId = `field-${String(name)}`;
  const descriptionId = description ? `${fieldId}-description` : undefined;
  const errorId = `${fieldId}-error`;

  return (
    <FormField
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <FormItem className={cn("space-y-2", className)}>
          <FormLabel 
            htmlFor={fieldId}
            className={cn(
              "text-sm font-medium",
              fieldState.error && "text-[var(--error-color)]",
              required && "after:content-['*'] after:ml-1 after:text-red-500"
            )}
          >
            {label}
          </FormLabel>
          
          {description && (
            <p 
              id={descriptionId}
              className="text-sm text-muted-foreground"
            >
              {description}
            </p>
          )}
          
          <FormControl>
            <div
              className={cn(
                "relative",
                !prefersReducedMotion && "transition-all duration-200",
                fieldState.error && "animate-pulse"
              )}
            >
              {typeof children === 'function' 
                ? children({
                    ...field,
                    id: fieldId,
                    'aria-describedby': [descriptionId, fieldState.error ? errorId : undefined]
                      .filter(Boolean).join(' '),
                    'aria-invalid': !!fieldState.error,
                    'aria-required': required
                  })
                : children
              }
            </div>
          </FormControl>
          
          <FormMessage 
            id={errorId}
            role="alert"
            aria-live="polite"
            className="text-[var(--error-color)]"
          />
        </FormItem>
      )}
    />
  );
}

interface AccessibleFormProps {
  children: ReactNode;
  onSubmit: (e: React.FormEvent) => void;
  className?: string;
  'aria-label'?: string;
  'aria-labelledby'?: string;
}

const AccessibleForm = forwardRef<HTMLFormElement, AccessibleFormProps>(
  ({ children, onSubmit, className, 'aria-label': ariaLabel, 'aria-labelledby': ariaLabelledBy, ...props }, ref) => {
    return (
      <form
        ref={ref}
        onSubmit={onSubmit}
        className={cn("space-y-4", className)}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        noValidate
        {...props}
      >
        {children}
      </form>
    );
  }
);

AccessibleForm.displayName = "AccessibleForm";

export { AccessibleForm, AccessibleFormField };
export type { AccessibleFormFieldProps, AccessibleFormProps };