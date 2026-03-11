import Link from 'next/link';
import Image from 'next/image';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

/*
 * Hero Section
 *
 * Following: UI/UX Pro Max guidelines
 * - Hero-centric landing pattern
 * - Expansive imagery
 * - Clear CTA hierarchy
 *
 * Performance (HIGH):
 * - Priority loading for LCP image
 * - next/image optimization
 * - Blur placeholder
 *
 * Accessibility (CRITICAL):
 * - Proper heading hierarchy (h1)
 * - Alt text for images
 * - Descriptive link text
 */

export function HeroSection() {
  return (
    <section
      className={cn(
        'relative min-h-[90vh] flex items-center',
        'pt-24 pb-16 md:pt-28 md:pb-20 lg:pt-32 lg:pb-24'
      )}
      aria-labelledby="hero-heading"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop"
          alt="Luxury retail interior with elegant displays"
          fill
          priority
          sizes="100vw"
          className="object-cover"
          placeholder="blur"
          blurDataURL="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAiIGhlaWdodD0iMTAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0iIzFhMWFhYSIvPjwvc3ZnPg=="
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-midnight/40" />
      </div>

      {/* Content */}
      <Container className="relative z-10">
        <div className="max-w-2xl">
          <span
            className={cn(
              'inline-block text-champagne text-sm tracking-widest uppercase mb-6',
              'animate-[fadeIn_700ms_ease_forwards] opacity-0'
            )}
          >
            New Collection 2026
          </span>

          <h1
            id="hero-heading"
            className={cn(
              'text-4xl md:text-5xl lg:text-6xl font-light',
              'text-alabaster leading-tight tracking-tight',
              'mb-6',
              'animate-[fadeIn_700ms_ease_100ms_forwards] opacity-0'
            )}
          >
            Timeless Elegance,
            <br />
            Exceptional Quality
          </h1>

          <p
            className={cn(
              'text-lg md:text-xl text-ivory/80 leading-relaxed',
              'mb-8 max-w-lg',
              'animate-[fadeIn_700ms_ease_200ms_forwards] opacity-0'
            )}
          >
            Discover our curated collection of premium products,
            designed for those who appreciate the finer things in life.
          </p>

          <div
            className={cn(
              'flex flex-wrap gap-4',
              'animate-[fadeIn_700ms_ease_300ms_forwards] opacity-0'
            )}
          >
            <Button.Link
              href="/products"
              className="bg-alabaster text-midnight hover:bg-pearl"
            >
              Shop Collection
            </Button.Link>
            <Button.Link
              href="/about"
              variant="outline"
              className="border-alabaster text-alabaster hover:bg-alabaster hover:text-midnight"
            >
              Our Story
            </Button.Link>
          </div>
        </div>
      </Container>

      {/* Scroll Indicator */}
      <div
        className={cn(
          'absolute bottom-8 left-1/2 -translate-x-1/2',
          'text-alabaster/60 animate-bounce'
        )}
        aria-hidden="true"
      >
        <ChevronDownIcon />
      </div>
    </section>
  );
}

/* Chevron Icon - SVG */
function ChevronDownIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}
