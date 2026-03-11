# Home Page Design Documentation

## Overview

The home page is designed as a luxury ecommerce landing page following modern UI/UX best practices, accessibility guidelines, and performance optimization patterns.

## Design Philosophy

### Visual Style: Luxury Minimalism
- **Color Palette**: Neutral tones (Midnight, Pearl, Ivory) with Champagne gold accents
- **Typography**: Light weights, generous tracking, clear hierarchy
- **Spacing**: Generous whitespace for breathing room
- **Imagery**: High-quality lifestyle photography with subtle overlays

## Page Structure

```
┌─────────────────────────────────────────────────────────────┐
│                        HEADER                                │
│  Logo    |   Navigation   |   Search   |   Cart   |   Menu  │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│                       HERO SECTION                          │
│              Full-screen background image                   │
│              Headline + Subheadline + CTAs                  │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│                  FEATURED PRODUCTS                          │
│              4-column product grid                          │
│              Product cards with hover effects               │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│                     CATEGORIES                              │
│              Bento grid layout                              │
│              Category cards with overlay text               │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│                    TESTIMONIALS                             │
│              3-column grid                                  │
│              Customer quotes with avatars                   │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│                     NEWSLETTER                              │
│              Centered form                                  │
│              Email input + Subscribe button                 │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│                        FOOTER                               │
│   Brand    |    Shop    |    Help    |    Connect           │
│   Copyright + Legal Links                                   │
└─────────────────────────────────────────────────────────────┘
```

## Components

### 1. Header
**Location**: `src/components/layout/header.tsx`

**Features**:
- Floating navbar with glass morphism effect
- Responsive navigation (desktop/mobile)
- Cart button with count indicator
- Search button

**Accessibility**:
- Skip to main content link
- Semantic `<nav>` element
- Focus-visible states
- ARIA labels for icon buttons

**Performance**:
- Server Component (no client JS)
- CSS-only transitions

### 2. Hero Section
**Location**: `src/components/home/hero-section.tsx`

**Features**:
- Full-viewport background image
- Gradient overlay for text readability
- Staggered animation on load
- Primary and secondary CTAs
- Scroll indicator

**Performance**:
- Priority image loading (LCP optimization)
- Blur placeholder for loading state
- next/image optimization

**Animation**:
```css
animation: fadeIn 700ms ease forwards;
animation-delay: 100ms; /* Staggered */
```

### 3. Featured Products
**Location**: `src/components/home/featured-products-section.tsx`

**Features**:
- 4-column responsive grid
- Product cards with hover effects
- Quick Add overlay on hover
- Category labels

**Interactions**:
- Image scale on hover (transform: scale(1.05))
- Quick Add button slides up on hover
- Text color change on hover

**Performance**:
- Priority loading for first 2 images
- Lazy loading for remaining images
- Responsive sizes attribute

### 4. Categories
**Location**: `src/components/home/categories-section.tsx`

**Features**:
- Bento grid layout (2 large + 2 small cards)
- Full-bleed category images
- Hover overlay with CTA

**Layout**:
```
┌──────────────┬──────┐
│              │      │
│    Large     │ Sm   │
│              │      │
│              ├──────┤
│              │ Sm   │
└──────────────┴──────┘
```

### 5. Testimonials
**Location**: `src/components/home/testimonials-section.tsx`

**Features**:
- 3-column grid
- Star ratings
- Customer photos
- Quote styling

**Accessibility**:
- Semantic `<blockquote>` element
- `<cite>` for attribution
- Alt text for portraits

### 6. Newsletter
**Location**: `src/components/home/newsletter-section.tsx`

**Features**:
- Centered layout
- Email input with button
- Privacy disclaimer

**Accessibility**:
- Visible label (sr-only)
- Required field indication
- Focus states

### 7. Footer
**Location**: `src/components/layout/footer.tsx`

**Features**:
- 4-column layout
- Brand section with description
- Navigation links by category
- Social links with external indicators
- Copyright and legal links

## Guidelines Followed

### UI/UX Pro Max (CRITICAL)

| Rule | Implementation |
|------|----------------|
| Color contrast 4.5:1 | Verified all text colors against backgrounds |
| Focus states | Visible outline on focus-visible |
| Alt text | All images have descriptive alt text |
| ARIA labels | Icon-only buttons have aria-label |
| Touch targets | All interactive elements min 44x44px |
| Cursor pointer | All clickable elements have cursor-pointer |
| No emoji icons | All icons are SVG |

### Karpathy Guidelines

| Principle | Implementation |
|-----------|----------------|
| Simplicity First | Each component has single responsibility |
| No speculative features | Only requested functionality |
| Surgical changes | Modular component structure |
| Goal-driven | Each section has clear purpose |

### Vercel Composition Patterns

| Pattern | Implementation |
|---------|----------------|
| Explicit variants | Button.Primary, Button.Secondary instead of boolean props |
| Compound components | Footer with FooterColumn, FooterLink |
| Children over render props | Composition through children prop |

### Next.js Best Practices

| Practice | Implementation |
|----------|----------------|
| Server Components | All page sections are Server Components |
| Image optimization | next/image with sizes and priority |
| Font optimization | next/font/google with CSS variables |
| Metadata API | generateMetadata for SEO |

## File Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with Header/Footer
│   ├── page.tsx            # Home page composition
│   └── globals.css         # Design tokens and base styles
│
├── components/
│   ├── ui/
│   │   ├── button.tsx      # Button with explicit variants
│   │   └── container.tsx   # Container wrapper
│   │
│   ├── layout/
│   │   ├── header.tsx      # Header with navigation
│   │   ├── footer.tsx      # Footer with columns
│   │   ├── navigation.tsx  # Navigation links
│   │   └── cart-button.tsx # Cart icon button
│   │
│   └── home/
│       ├── index.ts        # Exports
│       ├── hero-section.tsx
│       ├── featured-products-section.tsx
│       ├── categories-section.tsx
│       ├── testimonials-section.tsx
│       └── newsletter-section.tsx
│
└── lib/
    └── utils.ts            # cn(), formatPrice(), etc.
```

## CSS Architecture

### Design Tokens (CSS Variables)
```css
:root {
  /* Colors */
  --color-midnight: #1a1a1a;
  --color-champagne: #c9a962;
  --color-pearl: #f8f7f5;

  /* Spacing */
  --space-4: 1rem;
  --space-8: 3rem;

  /* Transitions */
  --transition-fast: 150ms cubic-bezier(0.4, 0, 0.2, 1);
}
```

### Animation Classes
```css
.animate-fadeIn { animation: fadeIn 700ms ease forwards; }
.animate-slideUp { animation: slideUp 800ms ease forwards; }
.animate-stagger > * { animation-delay: var(--delay); }
```

### Responsive Breakpoints
| Breakpoint | Size | Usage |
|------------|------|-------|
| sm | 640px | Mobile landscape |
| md | 768px | Tablet |
| lg | 1024px | Desktop |
| xl | 1280px | Large desktop |

## Performance Checklist

- [x] LCP image has priority loading
- [x] Below-fold images lazy loaded
- [x] Images have blur placeholders
- [x] Responsive sizes attribute
- [x] CSS transitions use transform/opacity only
- [x] prefers-reduced-motion respected
- [x] No layout shift from images (aspect-ratio)
- [x] Server Components (no client JS for static content)

## Accessibility Checklist

- [x] Skip to main content link
- [x] Semantic HTML (nav, main, section, footer)
- [x] Proper heading hierarchy (h1 → h2 → h3)
- [x] Focus visible states
- [x] ARIA labels for icon buttons
- [x] Alt text for all images
- [x] Form labels (visible or sr-only)
- [x] Color contrast 4.5:1 minimum
- [x] Touch targets 44x44px minimum
- [x] Keyboard navigation supported

## Next Steps

1. **Connect WooCommerce API**: Replace mock data with live products
2. **Add Client Components**: Cart drawer, search modal
3. **Implement State**: Zustand for cart management
4. **Add Loading States**: Skeleton components for async content
5. **E2E Testing**: Playwright tests for critical paths
