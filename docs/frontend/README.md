# Frontend Architecture

## Overview

The frontend is built with Next.js 16 using the App Router pattern, React 19, and Tailwind CSS 4. It follows a luxury ecommerce design philosophy with emphasis on visual storytelling, smooth interactions, and premium aesthetics.

## Architecture Layers

```
┌────────────────────────────────────────────────────────────────┐
│                      PRESENTATION LAYER                         │
├────────────────────────────────────────────────────────────────┤
│  Pages (App Router) → Components → UI Primitives → Styles      │
└────────────────────────────────────────────────────────────────┘
                               │
┌──────────────────────────────▼─────────────────────────────────┐
│                      STATE LAYER                                │
├────────────────────────────────────────────────────────────────┤
│  Zustand Store → React Context → Local Storage Persistence     │
└────────────────────────────────────────────────────────────────┘
                               │
┌──────────────────────────────▼─────────────────────────────────┐
│                      DATA LAYER                                 │
├────────────────────────────────────────────────────────────────┤
│  API Client → React Query / Server Components → WooCommerce    │
└────────────────────────────────────────────────────────────────┘
```

## Directory Structure

```
src/
├── app/                          # Next.js App Router
│   ├── layout.tsx               # Root layout
│   ├── page.tsx                 # Home page
│   ├── globals.css              # Global styles
│   │
│   ├── (shop)/                  # Shop routes group
│   │   ├── products/
│   │   │   ├── page.tsx         # Products listing
│   │   │   └── [slug]/
│   │   │       └── page.tsx     # Single product
│   │   ├── categories/
│   │   │   └── [slug]/
│   │   │       └── page.tsx     # Category products
│   │   ├── search/
│   │   │   └── page.tsx         # Search results
│   │   └── cart/
│   │       └── page.tsx         # Shopping cart
│   │
│   ├── (auth)/                  # Auth routes group
│   │   ├── login/
│   │   │   └── page.tsx
│   │   ├── register/
│   │   │   └── page.tsx
│   │   └── account/
│   │       └── page.tsx
│   │
│   ├── (checkout)/              # Checkout routes group
│   │   ├── checkout/
│   │   │   └── page.tsx
│   │   └── order-confirmation/
│   │       └── page.tsx
│   │
│   └── api/                     # API route handlers
│       ├── cart/
│       │   └── route.ts
│       └── webhooks/
│           └── woocommerce/
│               └── route.ts
│
├── components/                   # React components
│   ├── ui/                      # Base UI components
│   │   ├── button.tsx
│   │   ├── input.tsx
│   │   ├── card.tsx
│   │   ├── dialog.tsx
│   │   ├── dropdown.tsx
│   │   └── ...
│   │
│   ├── shop/                    # Shop-specific components
│   │   ├── product-card.tsx
│   │   ├── product-grid.tsx
│   │   ├── product-gallery.tsx
│   │   ├── product-options.tsx
│   │   ├── add-to-cart.tsx
│   │   ├── cart-item.tsx
│   │   ├── cart-summary.tsx
│   │   ├── filter-sidebar.tsx
│   │   ├── sort-dropdown.tsx
│   │   └── ...
│   │
│   ├── layout/                  # Layout components
│   │   ├── header.tsx
│   │   ├── navigation.tsx
│   │   ├── footer.tsx
│   │   ├── mobile-menu.tsx
│   │   └── ...
│   │
│   └── shared/                  # Shared components
│       ├── hero.tsx
│       ├── featured-section.tsx
│       ├── newsletter.tsx
│       └── ...
│
├── lib/                         # Utilities
│   ├── woocommerce/             # WooCommerce integration
│   │   ├── client.ts            # API client
│   │   ├── products.ts          # Products API
│   │   ├── cart.ts              # Cart API
│   │   ├── orders.ts            # Orders API
│   │   └── customers.ts         # Customers API
│   │
│   ├── utils/                   # Utility functions
│   │   ├── format.ts            # Formatting helpers
│   │   ├── validation.ts        # Form validation
│   │   └── helpers.ts           # General helpers
│   │
│   └── constants.ts             # App constants
│
├── hooks/                       # Custom hooks
│   ├── use-cart.ts
│   ├── use-products.ts
│   ├── use-search.ts
│   └── use-auth.ts
│
├── store/                       # State management
│   ├── cart-store.ts
│   ├── wishlist-store.ts
│   └── ui-store.ts
│
├── types/                       # TypeScript types
│   ├── product.ts
│   ├── cart.ts
│   ├── order.ts
│   ├── customer.ts
│   └── api.ts
│
└── styles/                      # Additional styles
    └── animations.css
```

## Rendering Strategies

### 1. Static Generation (SSG)
For product pages that don't change frequently:

```typescript
// app/(shop)/products/[slug]/page.tsx
export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export const revalidate = 3600; // Revalidate every hour
```

### 2. Server-Side Rendering (SSR)
For pages with dynamic content:

```typescript
// app/(shop)/cart/page.tsx
export const dynamic = 'force-dynamic';

export default async function CartPage() {
  const cart = await getCart();
  return <CartComponent cart={cart} />;
}
```

### 3. Incremental Static Regeneration (ISR)
Best of both worlds:

```typescript
// app/(shop)/products/page.tsx
export const revalidate = 600; // 10 minutes

export default async function ProductsPage() {
  const products = await getProducts();
  return <ProductGrid products={products} />;
}
```

## Component Architecture

### Server Components (Default)
Use for data fetching and static content:

```typescript
// components/shop/product-grid.tsx
async function ProductGrid({ category }: { category?: string }) {
  const products = await getProducts({ category });

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
```

### Client Components
Use for interactivity:

```typescript
// components/shop/add-to-cart.tsx
'use client';

import { useState } from 'react';
import { useCart } from '@/hooks/use-cart';

export function AddToCart({ productId }: { productId: number }) {
  const [quantity, setQuantity] = useState(1);
  const { addToCart, isLoading } = useCart();

  return (
    <button
      onClick={() => addToCart(productId, quantity)}
      disabled={isLoading}
      className="btn-primary"
    >
      {isLoading ? 'Adding...' : 'Add to Cart'}
    </button>
  );
}
```

## State Management

### Cart Store (Zustand)

```typescript
// store/cart-store.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface CartItem {
  id: number;
  productId: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

interface CartStore {
  items: CartItem[];
  isOpen: boolean;
  addItem: (item: Omit<CartItem, 'id'>) => void;
  removeItem: (id: number) => void;
  updateQuantity: (id: number, quantity: number) => void;
  clearCart: () => void;
  toggleCart: () => void;
  get total(): number;
  get itemCount(): number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      addItem: (item) =>
        set((state) => {
          const existingItem = state.items.find(
            (i) => i.productId === item.productId
          );

          if (existingItem) {
            return {
              items: state.items.map((i) =>
                i.productId === item.productId
                  ? { ...i, quantity: i.quantity + item.quantity }
                  : i
              ),
            };
          }

          return {
            items: [...state.items, { ...item, id: Date.now() }],
          };
        }),

      removeItem: (id) =>
        set((state) => ({
          items: state.items.filter((i) => i.id !== id),
        })),

      updateQuantity: (id, quantity) =>
        set((state) => ({
          items: state.items.map((i) =>
            i.id === id ? { ...i, quantity } : i
          ),
        })),

      clearCart: () => set({ items: [] }),

      toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),

      get total() {
        return get().items.reduce(
          (sum, item) => sum + item.price * item.quantity,
          0
        );
      },

      get itemCount() {
        return get().items.reduce((sum, item) => sum + item.quantity, 0);
      },
    }),
    {
      name: 'yacht-cart',
    }
  )
);
```

## Performance Optimization

### 1. Image Optimization
```typescript
import Image from 'next/image';

<Image
  src={product.image}
  alt={product.name}
  width={400}
  height={500}
  priority={isAboveFold}
  placeholder="blur"
  blurDataURL={product.blurDataURL}
/>
```

### 2. Code Splitting
```typescript
import dynamic from 'next/dynamic';

const FilterSidebar = dynamic(
  () => import('@/components/shop/filter-sidebar'),
  { ssr: false }
);
```

### 3. Font Optimization
```typescript
// app/layout.tsx
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';

export default function RootLayout({ children }) {
  return (
    <html className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
```

## SEO Optimization

### Metadata API
```typescript
// app/(shop)/products/[slug]/page.tsx
export async function generateMetadata({ params }): Promise<Metadata> {
  const product = await getProduct(params.slug);

  return {
    title: `${product.name} | Yacht`,
    description: product.shortDescription,
    openGraph: {
      title: product.name,
      description: product.shortDescription,
      images: [product.image],
    },
  };
}
```

### Structured Data
```typescript
// components/shop/product-json-ld.tsx
export function ProductJsonLd({ product }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: product.images,
    offers: {
      '@type': 'Offer',
      price: product.price,
      priceCurrency: 'USD',
      availability: product.inStock
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
```

## Error Handling

### Error Boundary
```typescript
// app/error.tsx
'use client';

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh]">
      <h2 className="text-2xl font-light mb-4">Something went wrong</h2>
      <button onClick={reset} className="btn-primary">
        Try again
      </button>
    </div>
  );
}
```

### Not Found
```typescript
// app/not-found.tsx
export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh]">
      <h1 className="text-6xl font-light mb-4">404</h1>
      <p className="text-gray-600 mb-8">Page not found</p>
      <Link href="/" className="btn-primary">
        Return Home
      </Link>
    </div>
  );
}
```

## Loading States

### Skeleton Components
```typescript
// components/ui/skeleton.tsx
export function ProductCardSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="aspect-[4/5] bg-gray-200 rounded-lg mb-4" />
      <div className="h-4 bg-gray-200 rounded w-3/4 mb-2" />
      <div className="h-4 bg-gray-200 rounded w-1/2" />
    </div>
  );
}
```

### Loading.tsx
```typescript
// app/(shop)/products/loading.tsx
import { ProductCardSkeleton } from '@/components/ui/skeleton';

export default function Loading() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {Array.from({ length: 8 }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
}
```

## Testing

### Component Testing (Vitest + Testing Library)
```typescript
// __tests__/components/product-card.test.tsx
import { render, screen } from '@testing-library/react';
import { ProductCard } from '@/components/shop/product-card';

describe('ProductCard', () => {
  it('renders product information', () => {
    render(<ProductCard product={mockProduct} />);
    expect(screen.getByText(mockProduct.name)).toBeInTheDocument();
    expect(screen.getByText(`$${mockProduct.price}`)).toBeInTheDocument();
  });
});
```

### E2E Testing (Playwright)
```typescript
// e2e/cart.spec.ts
test('add product to cart', async ({ page }) => {
  await page.goto('/products/test-product');
  await page.click('[data-testid="add-to-cart"]');
  await expect(page.locator('[data-testid="cart-count"]')).toHaveText('1');
});
```
