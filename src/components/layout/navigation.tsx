import Link from 'next/link';
import { cn } from '@/lib/utils';

/*
 * Navigation Component
 *
 * Following: UI/UX Pro Max guidelines
 * - Consistent spacing
 * - Smooth transitions
 * - Clear hover states
 *
 * Accessibility (CRITICAL):
 * - Semantic nav element
 * - Clear focus states
 * - Keyboard navigation
 */

interface NavigationProps {
  className?: string;
}

const navLinks = [
  { href: '/products', label: 'Shop All' },
  { href: '/categories/new-arrivals', label: 'New Arrivals' },
  { href: '/categories/best-sellers', label: 'Best Sellers' },
  { href: '/collections', label: 'Collections' },
  { href: '/about', label: 'About' },
];

export function Navigation({ className }: NavigationProps) {
  return (
    <nav className={className} aria-label="Main navigation">
      <ul className="flex items-center gap-8">
        {navLinks.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className={cn(
                'text-sm font-medium tracking-wide uppercase',
                'text-charcoal hover:text-champagne',
                'transition-colors duration-300',
                'cursor-pointer',
                'min-h-[44px] flex items-center' // Touch target 44px
              )}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
