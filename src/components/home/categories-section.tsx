import Link from 'next/link';
import Image from 'next/image';
import { Container } from '@/components/ui/container';
import { cn } from '@/lib/utils';

/*
 * Categories Section
 *
 * Following: UI/UX Pro Max guidelines
 * - Bento grid layout
 * - Hover effects with scale
 * - Clear visual hierarchy
 *
 * Performance (HIGH):
 * - Lazy loading for images
 * - next/image optimization
 *
 * Accessibility (CRITICAL):
 * - Semantic section
 * - Alt text for images
 * - Descriptive link text
 */

const categories = [
  {
    id: 1,
    name: 'Apparel',
    slug: 'apparel',
    description: 'Timeless clothing essentials',
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1000&auto=format&fit=crop',
    size: 'large',
  },
  {
    id: 2,
    name: 'Accessories',
    slug: 'accessories',
    description: 'Finishing touches',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1000&auto=format&fit=crop',
    size: 'small',
  },
  {
    id: 3,
    name: 'Bags',
    slug: 'bags',
    description: 'Artisan craftsmanship',
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=1000&auto=format&fit=crop',
    size: 'small',
  },
  {
    id: 4,
    name: 'Jewelry',
    slug: 'jewelry',
    description: 'Precious metals & stones',
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=1000&auto=format&fit=crop',
    size: 'large',
  },
];

export function CategoriesSection() {
  return (
    <section
      className="py-16 md:py-20 lg:py-24"
      aria-labelledby="categories-heading"
    >
      <Container>
        {/* Section Header */}
        <div className="text-center mb-10 lg:mb-12">
          <span className="text-champagne text-sm tracking-widest uppercase mb-2 block">
            Explore
          </span>
          <h2
            id="categories-heading"
            className="text-3xl md:text-4xl font-light tracking-tight"
          >
            Shop by Category
          </h2>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </Container>
    </section>
  );
}

/* Category Card Component */
function CategoryCard({
  category,
}: {
  category: (typeof categories)[0];
}) {
  const aspectRatio = category.size === 'large' ? 'aspect-[2/1]' : 'aspect-[1/1]';

  return (
    <Link
      href={`/categories/${category.slug}`}
      className={cn(
        'group relative block overflow-hidden rounded-lg cursor-pointer',
        aspectRatio,
        'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne'
      )}
    >
      {/* Background Image */}
      <Image
        src={category.image}
        alt={`${category.name} category - ${category.description}`}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
        className={cn(
          'object-cover',
          'transition-transform duration-700 ease-out',
          'group-hover:scale-105'
        )}
        loading="lazy"
      />

      {/* Overlay */}
      <div
        className={cn(
          'absolute inset-0',
          'bg-midnight/30 group-hover:bg-midnight/40',
          'transition-colors duration-300'
        )}
      />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-end p-6 lg:p-8">
        <h3
          className={cn(
            'text-xl md:text-2xl font-light text-alabaster tracking-wide',
            'mb-1'
          )}
        >
          {category.name}
        </h3>
        <p className="text-ivory/80 text-sm">{category.description}</p>

        {/* Arrow */}
        <div
          className={cn(
            'mt-4 flex items-center gap-2',
            'text-alabaster text-sm tracking-wide uppercase',
            'opacity-0 translate-y-2',
            'group-hover:opacity-100 group-hover:translate-y-0',
            'transition-all duration-300'
          )}
        >
          Shop Now
          <ArrowRightIcon />
        </div>
      </div>
    </Link>
  );
}

/* Arrow Icon - SVG */
function ArrowRightIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}
