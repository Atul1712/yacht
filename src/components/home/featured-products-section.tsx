import Link from 'next/link';
import Image from 'next/image';
import { Container } from '@/components/ui/container';
import { cn } from '@/lib/utils';

/*
 * Featured Products Section
 *
 * Following: UI/UX Pro Max guidelines
 * - Hover feedback with scale transform
 * - Cursor pointer on interactive elements
 * - Consistent card sizing
 *
 * Performance (HIGH):
 * - Lazy loading for below-fold images
 * - next/image optimization
 * - Blur placeholders
 *
 * Accessibility (CRITICAL):
 * - Alt text for product images
 * - Proper heading hierarchy
 * - Focus states
 */

// Mock data - will be replaced with WooCommerce API
const featuredProducts = [
  {
    id: 1,
    name: 'Cashmere Sweater',
    slug: 'cashmere-sweater',
    price: 395,
    image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?q=80&w=1000&auto=format&fit=crop',
    category: 'Apparel',
  },
  {
    id: 2,
    name: 'Leather Tote Bag',
    slug: 'leather-tote-bag',
    price: 650,
    image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=1000&auto=format&fit=crop',
    category: 'Accessories',
  },
  {
    id: 3,
    name: 'Silk Scarf',
    slug: 'silk-scarf',
    price: 185,
    image: 'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?q=80&w=1000&auto=format&fit=crop',
    category: 'Accessories',
  },
  {
    id: 4,
    name: 'Wool Blazer',
    slug: 'wool-blazer',
    price: 895,
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=1000&auto=format&fit=crop',
    category: 'Apparel',
  },
];

export function FeaturedProductsSection() {
  return (
    <section
      className="py-16 md:py-20 lg:py-24"
      aria-labelledby="featured-heading"
    >
      <Container>
        {/* Section Header */}
        <div className="flex items-end justify-between mb-10 lg:mb-12">
          <div>
            <span className="text-champagne text-sm tracking-widest uppercase mb-2 block">
              Curated Selection
            </span>
            <h2
              id="featured-heading"
              className="text-3xl md:text-4xl font-light tracking-tight"
            >
              Featured Products
            </h2>
          </div>
          <Link
            href="/products"
            className={cn(
              'text-sm font-medium tracking-wide uppercase',
              'text-charcoal hover:text-champagne',
              'transition-colors duration-300 cursor-pointer',
              'hidden md:inline-flex items-center gap-2'
            )}
          >
            View All
            <ArrowRightIcon />
          </Link>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {featuredProducts.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              priority={index < 2}
            />
          ))}
        </div>

        {/* Mobile View All */}
        <div className="mt-10 text-center md:hidden">
          <Link
            href="/products"
            className={cn(
              'inline-flex items-center gap-2',
              'text-sm font-medium tracking-wide uppercase',
              'text-charcoal hover:text-champagne',
              'transition-colors duration-300 cursor-pointer'
            )}
          >
            View All Products
            <ArrowRightIcon />
          </Link>
        </div>
      </Container>
    </section>
  );
}

/* Product Card Component */
function ProductCard({
  product,
  priority = false,
}: {
  product: (typeof featuredProducts)[0];
  priority?: boolean;
}) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className={cn(
        'group block cursor-pointer',
        'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne'
      )}
    >
      {/* Image Container */}
      <div className="relative aspect-[4/5] overflow-hidden bg-pearl rounded-lg mb-4">
        <Image
          src={product.image}
          alt={`${product.name} - ${product.category}`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className={cn(
            'object-cover',
            'transition-transform duration-700 ease-out',
            'group-hover:scale-105'
          )}
          priority={priority}
          loading={priority ? undefined : 'lazy'}
        />

        {/* Quick Add Overlay */}
        <div
          className={cn(
            'absolute inset-x-0 bottom-0 p-4',
            'bg-gradient-to-t from-midnight/60 to-transparent',
            'translate-y-full opacity-0',
            'transition-all duration-300 ease-out',
            'group-hover:translate-y-0 group-hover:opacity-100'
          )}
        >
          <span
            className={cn(
              'block w-full py-3 px-4 text-center',
              'bg-alabaster text-midnight',
              'text-sm font-medium tracking-wide uppercase',
              'hover:bg-champagne transition-colors duration-200'
            )}
          >
            Quick Add
          </span>
        </div>
      </div>

      {/* Product Info */}
      <div className="space-y-1">
        <p className="text-xs text-graphite tracking-wide uppercase">
          {product.category}
        </p>
        <h3 className="text-base font-medium text-midnight group-hover:text-champagne transition-colors duration-300">
          {product.name}
        </h3>
        <p className="text-sm font-medium text-charcoal">
          ${product.price.toLocaleString()}
        </p>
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
