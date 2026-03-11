# Design System - Luxury Ecommerce

## Overview

This design system defines the visual language for Yacht, a luxury ecommerce platform. The design philosophy emphasizes **elegance, sophistication, and premium aesthetics** while maintaining excellent usability and performance.

## Design Principles

### 1. Visual Sophistication
- Generous whitespace and breathing room
- Refined typography with careful hierarchy
- Subtle animations and micro-interactions
- High-quality imagery with careful curation

### 2. Premium Feel
- Luxury color palette (neutrals with accent pops)
- Custom typography that feels exclusive
- Smooth, purposeful transitions
- Attention to detail in every element

### 3. User Experience
- Intuitive navigation
- Frictionless checkout
- Clear visual hierarchy
- Responsive across all devices

## Color Palette

### Primary Colors

| Name | Hex | CSS Variable | Usage |
|------|-----|--------------|-------|
| Midnight | `#1a1a1a` | `--color-midnight` | Primary text, headers |
| Charcoal | `#2d2d2d` | `--color-charcoal` | Secondary text |
| Graphite | `#4a4a4a` | `--color-graphite` | Muted text, borders |
| Pearl | `#f8f7f5` | `--color-pearl` | Background |
| Ivory | `#fafaf9` | `--color-ivory` | Card backgrounds |
| Alabaster | `#ffffff` | `--color-alabaster` | Pure white accents |

### Accent Colors

| Name | Hex | CSS Variable | Usage |
|------|-----|--------------|-------|
| Champagne | `#c9a962` | `--color-champagne` | Primary accent, CTAs |
| Gold | `#b8860b` | `--color-gold` | Hover states, highlights |
| Rose Gold | `#b76e79` | `--color-rose-gold` | Secondary accent |
| Emerald | `#046a38` | `--color-emerald` | Success states |
| Coral | `#e07a5f` | `--color-coral` | Sale tags, alerts |

### Semantic Colors

| Name | Hex | CSS Variable | Usage |
|------|-----|--------------|-------|
| Success | `#046a38` | `--color-success` | Confirmations |
| Warning | `#d97706` | `--color-warning` | Warnings |
| Error | `#dc2626` | `--color-error` | Errors |
| Info | `#0284c7` | `--color-info` | Information |

### CSS Variables

```css
/* globals.css */
:root {
  /* Primary */
  --color-midnight: #1a1a1a;
  --color-charcoal: #2d2d2d;
  --color-graphite: #4a4a4a;
  --color-pearl: #f8f7f5;
  --color-ivory: #fafaf9;
  --color-alabaster: #ffffff;

  /* Accent */
  --color-champagne: #c9a962;
  --color-gold: #b8860b;
  --color-rose-gold: #b76e79;
  --color-emerald: #046a38;
  --color-coral: #e07a5f;

  /* Semantic */
  --color-success: #046a38;
  --color-warning: #d97706;
  --color-error: #dc2626;
  --color-info: #0284c7;

  /* Spacing */
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-5: 1.5rem;
  --space-6: 2rem;
  --space-8: 3rem;
  --space-10: 4rem;
  --space-12: 5rem;
  --space-16: 8rem;

  /* Typography */
  --font-sans: var(--font-geist-sans), system-ui, sans-serif;
  --font-mono: var(--font-geist-mono), monospace;

  /* Transitions */
  --transition-fast: 150ms ease;
  --transition-normal: 300ms ease;
  --transition-slow: 500ms ease;

  /* Shadows */
  --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05);
  --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
  --shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
}
```

## Typography

### Font Families

```css
/* Geist Sans - Primary */
font-family: var(--font-sans);

/* Geist Mono - Code/Technical */
font-family: var(--font-mono);
```

### Type Scale

| Name | Size | Line Height | Weight | Usage |
|------|------|-------------|--------|-------|
| Display | 4.5rem (72px) | 1.1 | 300 | Hero headlines |
| H1 | 3rem (48px) | 1.2 | 400 | Page titles |
| H2 | 2.25rem (36px) | 1.25 | 400 | Section titles |
| H3 | 1.5rem (24px) | 1.3 | 500 | Subsection titles |
| H4 | 1.25rem (20px) | 1.4 | 500 | Card titles |
| Body | 1rem (16px) | 1.6 | 400 | Body text |
| Small | 0.875rem (14px) | 1.5 | 400 | Secondary text |
| Caption | 0.75rem (12px) | 1.4 | 400 | Captions, labels |

### Typography Classes

```css
/* Tailwind CSS 4 configuration */
@theme {
  --font-size-display: 4.5rem;
  --font-size-h1: 3rem;
  --font-size-h2: 2.25rem;
  --font-size-h3: 1.5rem;
  --font-size-h4: 1.25rem;
  --font-size-body: 1rem;
  --font-size-small: 0.875rem;
  --font-size-caption: 0.75rem;
}
```

## Spacing System

### Spacing Scale

| Token | Size | Usage |
|-------|------|-------|
| space-1 | 4px | Tight spacing |
| space-2 | 8px | Component internal |
| space-3 | 12px | Small gaps |
| space-4 | 16px | Default spacing |
| space-5 | 24px | Medium spacing |
| space-6 | 32px | Section spacing |
| space-8 | 48px | Large sections |
| space-10 | 64px | Page sections |
| space-12 | 80px | Major sections |
| space-16 | 128px | Hero spacing |

## Components

### Button

```tsx
// components/ui/button.tsx
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
}

const variants = {
  primary: 'bg-midnight text-alabaster hover:bg-charcoal',
  secondary: 'bg-champagne text-midnight hover:bg-gold',
  outline: 'border border-midnight text-midnight hover:bg-midnight hover:text-alabaster',
  ghost: 'text-midnight hover:bg-pearl',
};

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
};

export function Button({
  variant = 'primary',
  size = 'md',
  isLoading,
  children,
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center font-medium tracking-wide',
        'transition-all duration-300 ease-out',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        variants[variant],
        sizes[size],
        className
      )}
      disabled={isLoading}
      {...props}
    >
      {isLoading ? (
        <span className="animate-spin mr-2">
          <LoadingIcon />
        </span>
      ) : null}
      {children}
    </button>
  );
}
```

### Product Card

```tsx
// components/shop/product-card.tsx
interface ProductCardProps {
  product: {
    id: number;
    name: string;
    slug: string;
    price: string;
    regularPrice?: string;
    salePrice?: string;
    onSale: boolean;
    image: string;
  };
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group block"
    >
      {/* Image Container */}
      <div className="relative aspect-[4/5] overflow-hidden bg-pearl">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Sale Badge */}
        {product.onSale && (
          <span className="absolute top-4 left-4 bg-coral text-alabaster px-3 py-1 text-xs tracking-widest uppercase">
            Sale
          </span>
        )}

        {/* Quick Add */}
        <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <Button variant="primary" size="sm" className="w-full">
            Quick Add
          </Button>
        </div>
      </div>

      {/* Product Info */}
      <div className="mt-4 space-y-2">
        <h3 className="text-base font-medium text-midnight group-hover:text-champagne transition-colors">
          {product.name}
        </h3>

        <div className="flex items-center gap-2">
          {product.onSale ? (
            <>
              <span className="text-champagne font-medium">
                {product.salePrice}
              </span>
              <span className="text-graphite line-through text-sm">
                {product.regularPrice}
              </span>
            </>
          ) : (
            <span className="text-midnight font-medium">
              {product.price}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
```

### Input Fields

```tsx
// components/ui/input.tsx
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function Input({ label, error, className, ...props }: InputProps) {
  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm font-medium text-charcoal tracking-wide">
          {label}
        </label>
      )}
      <input
        className={cn(
          'w-full px-4 py-3 bg-alabaster border border-graphite/20',
          'text-midnight placeholder:text-graphite',
          'transition-all duration-300',
          'hover:border-champagne/50',
          'focus:border-champagne focus:ring-1 focus:ring-champagne focus:outline-none',
          error && 'border-error focus:border-error focus:ring-error',
          className
        )}
        {...props}
      />
      {error && (
        <p className="text-sm text-error">{error}</p>
      )}
    </div>
  );
}
```

### Navigation

```tsx
// components/layout/navigation.tsx
const navLinks = [
  { href: '/products', label: 'Shop All' },
  { href: '/categories/new-arrivals', label: 'New Arrivals' },
  { href: '/categories/best-sellers', label: 'Best Sellers' },
  { href: '/collections', label: 'Collections' },
  { href: '/about', label: 'About' },
];

export function Navigation() {
  return (
    <nav className="hidden lg:flex items-center space-x-8">
      {navLinks.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className="text-sm font-medium text-charcoal tracking-wide uppercase hover:text-champagne transition-colors duration-300"
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
```

### Cart Drawer

```tsx
// components/shop/cart-drawer.tsx
export function CartDrawer() {
  const { items, isOpen, toggleCart, total, removeItem, updateQuantity } = useCartStore();

  return (
    <div
      className={cn(
        'fixed inset-y-0 right-0 w-full max-w-md bg-alabaster shadow-2xl',
        'transform transition-transform duration-500 ease-out z-50',
        isOpen ? 'translate-x-0' : 'translate-x-full'
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-6 border-b border-graphite/10">
        <h2 className="text-xl font-medium tracking-wide">Shopping Bag</h2>
        <button onClick={toggleCart} className="p-2 hover:bg-pearl rounded-full transition-colors">
          <CloseIcon />
        </button>
      </div>

      {/* Items */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {items.length === 0 ? (
          <p className="text-center text-graphite py-12">Your bag is empty</p>
        ) : (
          items.map((item) => (
            <CartItem
              key={item.id}
              item={item}
              onRemove={() => removeItem(item.id)}
              onUpdateQuantity={(qty) => updateQuantity(item.id, qty)}
            />
          ))
        )}
      </div>

      {/* Footer */}
      {items.length > 0 && (
        <div className="border-t border-graphite/10 p-6 space-y-4">
          <div className="flex justify-between text-lg">
            <span>Subtotal</span>
            <span className="font-medium">${total.toFixed(2)}</span>
          </div>
          <p className="text-sm text-graphite">Shipping calculated at checkout</p>
          <Link
            href="/checkout"
            onClick={toggleCart}
            className="block w-full text-center bg-midnight text-alabaster py-4 font-medium tracking-wide hover:bg-charcoal transition-colors"
          >
            Checkout
          </Link>
          <Link
            href="/cart"
            onClick={toggleCart}
            className="block w-full text-center text-charcoal py-2 hover:text-champagne transition-colors"
          >
            View Bag
          </Link>
        </div>
      )}
    </div>
  );
}
```

## Animations

### Hover Effects

```css
/* Scale on hover */
.hover-scale {
  transition: transform 700ms cubic-bezier(0.16, 1, 0.3, 1);
}

.hover-scale:hover {
  transform: scale(1.05);
}

/* Fade in */
.fade-in {
  opacity: 0;
  transform: translateY(20px);
  animation: fadeIn 600ms ease forwards;
}

@keyframes fadeIn {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Slide up */
.slide-up {
  opacity: 0;
  transform: translateY(40px);
  animation: slideUp 800ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

@keyframes slideUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

### Page Transitions

```tsx
// components/layout/page-transition.tsx
'use client';

import { motion } from 'framer-motion';

const variants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
};

export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial="initial"
      animate="animate"
      exit="exit"
      variants={variants}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
```

## Responsive Breakpoints

| Breakpoint | Width | Usage |
|------------|-------|-------|
| sm | 640px | Mobile landscape |
| md | 768px | Tablets |
| lg | 1024px | Desktop |
| xl | 1280px | Large desktop |
| 2xl | 1536px | Wide screens |

```css
/* Tailwind default breakpoints */
/* sm: 640px */
/* md: 768px */
/* lg: 1024px */
/* xl: 1280px */
/* 2xl: 1536px */
```

## Icon System

Using Lucide React for consistent iconography:

```tsx
import {
  ShoppingCart,
  User,
  Search,
  Heart,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  Plus,
  Minus,
  Check,
} from 'lucide-react';
```

## Image Guidelines

### Product Images
- Aspect ratio: 4:5 (portrait)
- Minimum resolution: 1200x1500px
- Format: WebP with JPEG fallback
- Background: Clean, minimal

### Hero Images
- Aspect ratio: 16:9 (landscape)
- Minimum resolution: 1920x1080px
- Quality: High-quality, lifestyle shots

### Thumbnails
- Size: 400x500px
- Lazy load below fold
- Blur placeholder while loading

## Accessibility

### Color Contrast
- Minimum 4.5:1 for body text
- Minimum 3:1 for large text
- Interactive elements clearly distinguishable

### Focus States
```css
.focus-visible:focus {
  outline: 2px solid var(--color-champagne);
  outline-offset: 2px;
}
```

### Semantic HTML
- Proper heading hierarchy
- ARIA labels for interactive elements
- Alt text for all images

## Best Practices

1. **Whitespace**: Use generous spacing for luxury feel
2. **Imagery**: High-quality, professional photography
3. **Typography**: Light to medium weights, generous tracking
4. **Colors**: Neutral palette with accent pops
5. **Animations**: Subtle, purposeful, and smooth
6. **Responsiveness**: Mobile-first approach
7. **Performance**: Optimize images, lazy load below fold
