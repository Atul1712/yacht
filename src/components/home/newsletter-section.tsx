import { Container } from '@/components/ui/container';
import { cn } from '@/lib/utils';

/*
 * Newsletter Section
 *
 * Following: UI/UX Pro Max guidelines
 * - Clear CTA
 * - Form validation feedback
 * - Touch-friendly input sizing
 *
 * Accessibility (CRITICAL):
 * - Form labels
 * - Error feedback
 * - Focus states
 */

export function NewsletterSection() {
  return (
    <section
      className="py-16 md:py-20 lg:py-24 bg-pearl"
      aria-labelledby="newsletter-heading"
    >
      <Container>
        <div className="max-w-2xl mx-auto text-center">
          <h2
            id="newsletter-heading"
            className="text-3xl md:text-4xl font-light tracking-tight mb-4"
          >
            Join Our World
          </h2>
          <p className="text-charcoal mb-8">
            Subscribe to receive exclusive offers, early access to new arrivals,
            and curated style inspiration.
          </p>

          <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              type="email"
              id="newsletter-email"
              name="email"
              placeholder="Enter your email"
              required
              className={cn(
                'flex-1 px-4 py-3',
                'bg-alabaster border border-graphite/20',
                'text-midnight placeholder:text-graphite',
                'focus:border-champagne focus:ring-1 focus:ring-champagne focus:outline-none',
                'transition-colors duration-200',
                'min-h-[44px]'
              )}
            />
            <button
              type="submit"
              className={cn(
                'px-8 py-3',
                'bg-midnight text-alabaster',
                'font-medium tracking-wide uppercase text-sm',
                'hover:bg-charcoal transition-colors duration-200',
                'cursor-pointer',
                'min-h-[44px]'
              )}
            >
              Subscribe
            </button>
          </form>

          <p className="text-xs text-graphite mt-4">
            By subscribing, you agree to our Privacy Policy.
            Unsubscribe anytime.
          </p>
        </div>
      </Container>
    </section>
  );
}
