import Link from 'next/link';
import { Container } from '@/components/ui/container';
import { cn } from '@/lib/utils';

/*
 * Footer Component
 *
 * Following: UI/UX Pro Max guidelines
 * - Consistent styling with header
 * - Proper spacing
 * - Clear visual hierarchy
 *
 * Accessibility (CRITICAL):
 * - Semantic footer element
 * - Proper heading hierarchy
 * - Focus states for links
 */

export function Footer() {
  return (
    <footer className="bg-midnight text-ivory mt-20">
      <Container>
        <div className="py-16 lg:py-20">
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
            {/* Brand Column */}
            <div className="lg:col-span-1">
              <Link
                href="/"
                className={cn(
                  'text-xl font-light tracking-widest uppercase',
                  'text-ivory hover:text-champagne',
                  'transition-colors duration-300'
                )}
              >
                Yacht
              </Link>
              <p className="mt-4 text-silver text-sm leading-relaxed max-w-xs">
                Curated luxury for the discerning individual. Timeless elegance,
                exceptional quality.
              </p>
            </div>

            {/* Shop Column */}
            <FooterColumn title="Shop">
              <FooterLink href="/products">All Products</FooterLink>
              <FooterLink href="/categories/new-arrivals">New Arrivals</FooterLink>
              <FooterLink href="/categories/best-sellers">Best Sellers</FooterLink>
              <FooterLink href="/collections">Collections</FooterLink>
              <FooterLink href="/sale">Sale</FooterLink>
            </FooterColumn>

            {/* Help Column */}
            <FooterColumn title="Help">
              <FooterLink href="/contact">Contact Us</FooterLink>
              <FooterLink href="/shipping">Shipping & Returns</FooterLink>
              <FooterLink href="/faq">FAQ</FooterLink>
              <FooterLink href="/size-guide">Size Guide</FooterLink>
              <FooterLink href="/care">Care Instructions</FooterLink>
            </FooterColumn>

            {/* Connect Column */}
            <FooterColumn title="Connect">
              <FooterLink href="/newsletter">Newsletter</FooterLink>
              <FooterLink href="https://instagram.com" external>
                Instagram
              </FooterLink>
              <FooterLink href="https://pinterest.com" external>
                Pinterest
              </FooterLink>
              <FooterLink href="https://twitter.com" external>
                Twitter
              </FooterLink>
            </FooterColumn>
          </div>

          {/* Bottom Bar */}
          <div className="mt-16 pt-8 border-t border-graphite/30">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-silver text-sm">
                &copy; {new Date().getFullYear()} Yacht. All rights reserved.
              </p>
              <div className="flex items-center gap-6 text-sm">
                <FooterLink href="/privacy">Privacy Policy</FooterLink>
                <FooterLink href="/terms">Terms of Service</FooterLink>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}

/* Footer Column - Composition Pattern */
function FooterColumn({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h3 className="text-sm font-medium tracking-wider uppercase text-ivory mb-4">
        {title}
      </h3>
      <nav>
        <ul className="space-y-3">{children}</ul>
      </nav>
    </div>
  );
}

/* Footer Link - Reusable */
function FooterLink({
  href,
  external,
  children,
}: {
  href: string;
  external?: boolean;
  children: React.ReactNode;
}) {
  const linkProps = external
    ? { target: '_blank', rel: 'noopener noreferrer' }
    : {};

  return (
    <li>
      <Link
        href={href}
        className={cn(
          'text-silver hover:text-champagne',
          'transition-colors duration-200',
          'cursor-pointer text-sm',
          'inline-block py-1' // Touch target padding
        )}
        {...linkProps}
      >
        {children}
        {external && <span className="sr-only"> (opens in new tab)</span>}
      </Link>
    </li>
  );
}
