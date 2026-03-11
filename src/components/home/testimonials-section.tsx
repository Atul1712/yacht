import Image from 'next/image';
import { Container } from '@/components/ui/container';
import { cn } from '@/lib/utils';

/*
 * Testimonials Section
 *
 * Following: UI/UX Pro Max guidelines
 * - Social proof pattern
 * - Clean card design
 * - Consistent spacing
 *
 * Accessibility (CRITICAL):
 * - Semantic blockquote
 * - Alt text for images
 * - Proper attribution
 */

const testimonials = [
  {
    id: 1,
    quote:
      "The quality exceeded my expectations. Every piece feels thoughtfully designed and built to last. This is what luxury should feel like.",
    author: 'Sarah M.',
    location: 'New York',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop',
  },
  {
    id: 2,
    quote:
      "I've been a customer for years. The attention to detail and customer service is unmatched. Every purchase feels special.",
    author: 'James L.',
    location: 'London',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
  },
  {
    id: 3,
    quote:
      "Finally, a brand that understands timeless elegance. The pieces I've bought have become wardrobe staples I reach for daily.",
    author: 'Emma T.',
    location: 'Paris',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&auto=format&fit=crop',
  },
];

export function TestimonialsSection() {
  return (
    <section
      className="py-16 md:py-20 lg:py-24"
      aria-labelledby="testimonials-heading"
    >
      <Container>
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16">
          <span className="text-champagne text-sm tracking-widest uppercase mb-2 block">
            What Our Customers Say
          </span>
          <h2
            id="testimonials-heading"
            className="text-3xl md:text-4xl font-light tracking-tight"
          >
            Loved Worldwide
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
      </Container>
    </section>
  );
}

/* Testimonial Card Component */
function TestimonialCard({
  testimonial,
}: {
  testimonial: (typeof testimonials)[0];
}) {
  return (
    <blockquote
      className={cn(
        'bg-pearl p-6 lg:p-8 rounded-lg',
        'flex flex-col h-full'
      )}
    >
      {/* Stars */}
      <div className="flex gap-1 mb-4" aria-label="5 out of 5 stars">
        {[...Array(5)].map((_, i) => (
          <StarIcon key={i} filled />
        ))}
      </div>

      {/* Quote */}
      <p className="text-charcoal leading-relaxed flex-1 mb-6">
        &ldquo;{testimonial.quote}&rdquo;
      </p>

      {/* Author */}
      <footer className="flex items-center gap-4">
        <div className="relative w-12 h-12 rounded-full overflow-hidden">
          <Image
            src={testimonial.image}
            alt={`Portrait of ${testimonial.author}`}
            fill
            sizes="48px"
            className="object-cover"
          />
        </div>
        <div>
          <cite className="not-italic font-medium text-midnight">
            {testimonial.author}
          </cite>
          <p className="text-sm text-graphite">{testimonial.location}</p>
        </div>
      </footer>
    </blockquote>
  );
}

/* Star Icon - SVG */
function StarIcon({ filled = false }: { filled?: boolean }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-champagne"
      aria-hidden="true"
    >
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}
