import { cn } from '@/lib/utils';

/*
 * Cart Button Component
 *
 * Following: UI/UX Pro Max guidelines
 * - Touch target: 44x44px minimum
 * - Clear hover feedback
 * - Cursor pointer on interactive elements
 *
 * Accessibility (CRITICAL):
 * - aria-label for icon-only button
 * - aria-live for cart count updates
 */

interface CartButtonProps {
  className?: string;
  count?: number;
}

export function CartButton({ className, count = 0 }: CartButtonProps) {
  return (
    <button
      className={cn(
        'relative p-2 rounded-full',
        'text-graphite hover:text-midnight hover:bg-pearl',
        'transition-colors duration-200',
        'cursor-pointer',
        'min-h-[44px] min-w-[44px] flex items-center justify-center',
        className
      )}
      aria-label={`Shopping cart${count > 0 ? `, ${count} items` : ''}`}
    >
      <CartIcon />
      {count > 0 && (
        <span
          className={cn(
            'absolute -top-1 -right-1',
            'flex items-center justify-center',
            'min-w-[20px] h-5 px-1.5',
            'bg-champagne text-midnight',
            'text-xs font-medium rounded-full'
          )}
          aria-live="polite"
        >
          {count > 99 ? '99+' : count}
        </span>
      )}
    </button>
  );
}

/* Cart Icon - SVG (not emoji) */
function CartIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
      <path d="M3 6h18" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  );
}
