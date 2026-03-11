import Link from 'next/link';
import { cn } from '@/lib/utils';

/*
 * Button Component
 *
 * Following: Vercel Composition Patterns - Explicit Variants
 * Avoids: Boolean props like isPrimary, isLarge, isLoading
 * Uses: Explicit variant components (Primary, Secondary, Outline)
 *
 * Accessibility (CRITICAL):
 * - Focus states visible
 * - Disabled state for loading
 * - Minimum touch target 44x44px on mobile
 */

interface BaseButtonProps {
  children: React.ReactNode;
  className?: string;
  disabled?: boolean;
  loading?: boolean;
}

type HTMLButtonProps = BaseButtonProps &
  React.ButtonHTMLAttributes<HTMLButtonElement>;
type HTMLLinkProps = BaseButtonProps &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

// Shared styles
const baseStyles = cn(
  'inline-flex items-center justify-center',
  'font-medium tracking-wide uppercase text-sm',
  'transition-all duration-300 ease-out',
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne',
  'disabled:opacity-50 disabled:cursor-not-allowed',
  'min-h-[44px] min-w-[44px] px-6 py-3'
);

const variants = {
  primary: cn(
    baseStyles,
    'bg-midnight text-alabaster',
    'hover:bg-charcoal'
  ),
  secondary: cn(
    baseStyles,
    'bg-champagne text-midnight',
    'hover:bg-gold'
  ),
  outline: cn(
    baseStyles,
    'border border-midnight text-midnight bg-transparent',
    'hover:bg-midnight hover:text-alabaster'
  ),
  ghost: cn(
    baseStyles,
    'text-midnight bg-transparent',
    'hover:bg-pearl'
  ),
};

const sizes = {
  sm: 'px-4 py-2 text-xs',
  md: 'px-6 py-3 text-sm',
  lg: 'px-8 py-4 text-base',
};

// Button that renders as a button element
function ButtonInternal({
  variant = 'primary',
  size = 'md',
  loading = false,
  className,
  children,
  disabled,
  ...props
}: {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
} & HTMLButtonProps) {
  return (
    <button
      className={cn(variants[variant], sizes[size], className)}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <span className="flex items-center gap-2">
          <LoadingSpinner />
          {children}
        </span>
      ) : (
        children
      )}
    </button>
  );
}

// Button that renders as a link
function ButtonLink({
  variant = 'primary',
  size = 'md',
  className,
  children,
  href,
  ...props
}: {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
} & HTMLLinkProps) {
  return (
    <Link
      href={href}
      className={cn(variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </Link>
  );
}

// Loading spinner component
function LoadingSpinner() {
  return (
    <svg
      className="animate-spin h-4 w-4"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      />
    </svg>
  );
}

// Compound component exports - Explicit variants (no boolean props)
export const Button = Object.assign(ButtonInternal, {
  Link: ButtonLink,
  Primary: (props: Omit<HTMLButtonProps, 'variant'>) => (
    <ButtonInternal variant="primary" {...props} />
  ),
  Secondary: (props: Omit<HTMLButtonProps, 'variant'>) => (
    <ButtonInternal variant="secondary" {...props} />
  ),
  Outline: (props: Omit<HTMLButtonProps, 'variant'>) => (
    <ButtonInternal variant="outline" {...props} />
  ),
  Ghost: (props: Omit<HTMLButtonProps, 'variant'>) => (
    <ButtonInternal variant="ghost" {...props} />
  ),
});

export { LoadingSpinner };
