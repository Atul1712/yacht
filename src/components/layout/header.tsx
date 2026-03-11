import Link from 'next/link';
import { Container } from '@/components/ui/container';
import { Navigation } from './navigation';
import { CartButton } from './cart-button';
import { cn } from '@/lib/utils';

/*
 * Header Component
 *
 * Following: UI/UX Pro Max - Floating navbar pattern
 * - top-4 left-4 right-4 spacing (not top-0 left-0 right-0)
 * - Glass morphism effect
 *
 * Accessibility (CRITICAL):
 * - Skip to main content link
 * - Semantic nav element
 * - Focus states
 *
 * Performance (HIGH):
 * - Static header, no client-side state needed
 * - Uses CSS transitions (transform/opacity)
 */

export function Header() {
  return (
    <header
      className={cn(
        'fixed top-4 left-4 right-4 z-30',
        'bg-ivory/80 backdrop-blur-md',
        'border border-graphite/10 rounded-lg',
        'transition-all duration-300',
        'hover:border-champagne/30'
      )}
    >
      {/* Skip to main content - Accessibility */}
      <Link
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-full focus:left-0 focus:bg-midnight focus:text-alabaster focus:px-4 focus:py-2 focus:z-50"
      >
        Skip to main content
      </Link>

      <Container>
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            href="/"
            className={cn(
              'text-xl font-light tracking-widest uppercase',
              'text-midnight hover:text-champagne',
              'transition-colors duration-300'
            )}
          >
            Yacht
          </Link>

          {/* Desktop Navigation */}
          <Navigation className="hidden lg:flex" />

          {/* Actions */}
          <div className="flex items-center gap-4">
            <SearchButton />
            <CartButton />
            <MobileMenuButton className="lg:hidden" />
          </div>
        </div>
      </Container>
    </header>
  );
}

/* Search Button - Server Component */
function SearchButton({ className }: { className?: string }) {
  return (
    <button
      className={cn(
        'p-2 rounded-full',
        'text-graphite hover:text-midnight hover:bg-pearl',
        'transition-colors duration-200',
        'cursor-pointer',
        'min-h-[44px] min-w-[44px] flex items-center justify-center',
        className
      )}
      aria-label="Search products"
    >
      <SearchIcon />
    </button>
  );
}

/* Mobile Menu Button - Server Component */
function MobileMenuButton({ className }: { className?: string }) {
  return (
    <button
      className={cn(
        'p-2 rounded-full',
        'text-graphite hover:text-midnight hover:bg-pearl',
        'transition-colors duration-200',
        'cursor-pointer',
        'min-h-[44px] min-w-[44px] flex items-center justify-center',
        className
      )}
      aria-label="Open menu"
    >
      <MenuIcon />
    </button>
  );
}

/* Icons - SVG (not emojis) */
function SearchIcon() {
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
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  );
}

function MenuIcon() {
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
      <line x1="4" x2="20" y1="12" y2="12" />
      <line x1="4" x2="20" y1="6" y2="6" />
      <line x1="4" x2="20" y1="18" y2="18" />
    </svg>
  );
}
