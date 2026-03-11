# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Yacht is a **luxury ecommerce platform** built with Next.js 16, React 19, and Tailwind CSS 4. It follows a headless WooCommerce architecture with a premium, minimalist design philosophy.

## Commands

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Architecture

- **App Router**: Uses `src/app/` directory structure (Next.js 16 App Router)
- **Path aliases**: `@/*` maps to `./src/*`
- **Styling**: Tailwind CSS 4 with CSS-first configuration in `globals.css`
- **Fonts**: Geist Sans and Geist Mono loaded via `next/font/google`
- **Design System**: Luxury minimalism with neutral tones and gold accents

## Directory Structure

```
src/
├── app/                    # Next.js App Router
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page
│   └── globals.css         # Global styles + design tokens
│
├── components/
│   ├── ui/                 # Base UI components (Button, Container)
│   ├── layout/             # Layout components (Header, Footer, Navigation)
│   └── home/               # Home page sections
│
├── lib/
│   └── utils.ts            # Utilities (cn, formatPrice)
│
└── types/                  # TypeScript type definitions
```

## Design System

### Colors (CSS Variables)
- **Primary**: `--color-midnight` (#1a1a1a), `--color-charcoal` (#2d2d2d)
- **Backgrounds**: `--color-pearl` (#f8f7f5), `--color-ivory` (#fafaf9)
- **Accent**: `--color-champagne` (#c9a962), `--color-gold` (#b8860b)

### Typography
- Light font weights (300-400) for luxury feel
- Generous letter-spacing for uppercase text
- Clear hierarchy: Display (72px) → H1 (48px) → H2 (36px)

---

## MANDATORY GUIDELINES

When creating ANY component, page, or design, you MUST follow these guidelines:

### 0. Prompt Engineering Patterns (For ALL User Requests)

Reference: `.claude/skills/prompt-engineering-patterns/SKILL.md`

When the user searches or writes anything, apply these patterns:

| Pattern | Rule |
|---------|------|
| **Be Specific** | Vague prompts produce inconsistent results - ask clarifying questions |
| **Show, Don't Tell** | Use examples over descriptions when explaining |
| **Structured Outputs** | Use clear formatting (tables, lists, code blocks) |
| **Chain-of-Thought** | Break complex tasks into steps with verification |
| **Progressive Disclosure** | Start simple, add complexity only when needed |
| **Error Recovery** | Have fallback approaches if primary fails |

**When processing user requests:**
1. If request is ambiguous, ask clarifying questions (don't guess)
2. If multiple approaches exist, present options with tradeoffs
3. State assumptions explicitly before implementing
4. Define success criteria and verify against them
5. Provide step-by-step reasoning for complex tasks

**Example - Handling a vague request:**
```
User: "Make it look better"

BAD: Making changes without understanding intent
GOOD: "What aspects would you like improved?
     - Visual hierarchy?
     - Color contrast?
     - Spacing?
     - Animation?
     Please clarify so I can address the right issues."
```

### 1. UI/UX Pro Max (CRITICAL - Always Apply)

Reference: `.claude/skills/ui-ux-pro-max/SKILL.md`

| Priority | Rule | Implementation |
|----------|------|----------------|
| CRITICAL | Color contrast | Minimum 4.5:1 for text |
| CRITICAL | Focus states | Visible outline on focus-visible |
| CRITICAL | Alt text | Descriptive alt for ALL images |
| CRITICAL | Touch targets | Minimum 44x44px |
| CRITICAL | Cursor pointer | Add to ALL clickable elements |
| HIGH | Image optimization | Use next/image with sizes |
| HIGH | Reduced motion | Respect prefers-reduced-motion |
| MEDIUM | No emoji icons | Use SVG icons only (Lucide, Heroicons) |
| MEDIUM | Transitions | Use transform/opacity (not width/height) |

**Pre-Delivery Checklist:**
- [ ] No emojis used as icons
- [ ] All clickable elements have cursor-pointer
- [ ] Hover states don't cause layout shift
- [ ] Focus states visible for keyboard navigation
- [ ] Images have descriptive alt text
- [ ] Forms have visible labels

### 2. Karpathy Guidelines (Always Apply)

Reference: `.claude/skills/karpathy-guidelines/SKILL.md`

| Principle | Rule |
|-----------|------|
| **Simplicity First** | Minimum code that solves the problem. No speculative features. |
| **Surgical Changes** | Touch only what you must. Don't refactor adjacent code. |
| **Goal-Driven** | Define success criteria. Verify with tests. |
| **Surface Assumptions** | State assumptions explicitly. Ask if uncertain. |

**Before implementing:**
1. State your assumptions
2. If multiple approaches exist, present them
3. If a simpler approach exists, say so
4. Every changed line should trace to the user's request

### 3. Vercel Composition Patterns (For Components)

Reference: `.claude/skills/vercel-composition-patterns/SKILL.md`

| Pattern | Do | Don't |
|---------|-----|-------|
| **Variants** | Use explicit variants (Button.Primary) | Use boolean props (isPrimary) |
| **Composition** | Use children prop | Use renderX props |
| **Compound** | Use compound components | Add more boolean props |
| **React 19** | Use `use()` instead of `useContext()` | Use `forwardRef` |

**Example:**
```tsx
// GOOD: Explicit variants
<Button.Primary>Submit</Button.Primary>
<Button.Secondary>Cancel</Button.Secondary>

// BAD: Boolean props
<Button isPrimary>Submit</Button>
<Button>Cancel</Button>
```

### 4. Next.js Best Practices (Always Apply)

Reference: `.claude/skills/next-best-practices/SKILL.md`

| Practice | Implementation |
|----------|----------------|
| **Server Components** | Default to Server Components |
| **Client Components** | Only add 'use client' when needed |
| **Image optimization** | Always use next/image |
| **Font optimization** | Use next/font |
| **Metadata** | Use Metadata API for SEO |
| **Error handling** | error.tsx, not-found.tsx |

**Rendering Strategy:**
- Product pages: Static Generation with ISR
- Cart/Checkout: Dynamic rendering
- Home page: Static with revalidation

### 5. React Best Practices (Always Apply)

Reference: `.claude/skills/vercel-react-best-practices/SKILL.md`

| Category | Rule |
|----------|------|
| **Bundle** | Use dynamic imports for heavy components |
| **Rendering** | Hoist JSX outside render |
| **Performance** | Use transform/opacity for animations |
| **Async** | Use Promise.all to avoid waterfalls |

---

## Code Style

### Imports
```tsx
// External first
import Link from 'next/link';
import Image from 'next/image';

// Internal with aliases
import { Container } from '@/components/ui/container';
import { cn } from '@/lib/utils';
```

### Component Structure
```tsx
/*
 * Component Name
 *
 * Following: [Skill Name] guidelines
 * - [Specific guideline 1]
 * - [Specific guideline 2]
 *
 * Accessibility (CRITICAL):
 * - [A11y feature 1]
 * - [A11y feature 2]
 */

interface ComponentProps {
  // Props with JSDoc comments
}

export function Component({ prop }: ComponentProps) {
  return (
    // JSX
  );
}
```

### Styling
```tsx
// Use cn() utility for conditional classes
<div className={cn(
  'base-classes',
  'conditional-classes',
  className
)}>
```

---

## Documentation

All documentation is in `docs/`:

| Document | Purpose |
|----------|---------|
| `docs/README.md` | Main documentation hub |
| `docs/home-page/README.md` | Home page design guide |
| `docs/frontend/README.md` | Frontend architecture |
| `docs/backend/README.md` | WooCommerce backend |
| `docs/api/README.md` | API integration |
| `docs/design-system/README.md` | Design system reference |
| `docs/types/README.md` | TypeScript types |
| `docs/roadmap/README.md` | Implementation roadmap |

---

## Pre-installed Skills

This project includes Claude Code skills in `.claude/skills/`:

| Skill | Purpose |
|-------|---------|
| `prompt-engineering-patterns` | LLM prompt optimization and structured outputs |
| `ui-ux-pro-max` | UI/UX design intelligence |
| `karpathy-guidelines` | Behavioral coding guidelines |
| `next-best-practices` | Next.js patterns |
| `vercel-react-best-practices` | React performance |
| `vercel-composition-patterns` | Component architecture |
| `typescript-lsp` | TypeScript symbol search |

---

## Quick Reference

### Creating a New Component

1. Create file in appropriate directory (`ui/`, `layout/`, `home/`)
2. Add JSDoc comment with guidelines followed
3. Use Server Component by default
4. Add 'use client' only if interactivity needed
5. Use explicit variants, not boolean props
6. Ensure accessibility (labels, focus, contrast)
7. Export from index file

### Adding a New Page

1. Create directory in `src/app/`
2. Create `page.tsx` (Server Component)
3. Add `loading.tsx` for loading state
4. Add `error.tsx` for error handling
5. Export metadata or generateMetadata
6. Import and use components from `@/components/`

### Working with Images

```tsx
<Image
  src="url"
  alt="Descriptive alt text (required)"
  fill // or width/height
  sizes="(max-width: 768px) 100vw, 50vw"
  className="object-cover"
  priority // Only for above-fold images
  loading="lazy" // Default for below-fold
/>
```

### Working with Links

```tsx
// Internal links
import Link from 'next/link';
<Link href="/path" className="cursor-pointer">

// External links
<a href="https://..." target="_blank" rel="noopener noreferrer">
```

---

## Environment Variables

```env
# WooCommerce (Server-side only - never prefix with NEXT_PUBLIC_)
WOOCOMMERCE_URL=https://your-store.com
WOOCOMMERCE_CONSUMER_KEY=ck_xxx
WOOCOMMERCE_CONSUMER_SECRET=cs_xxx
```

---

## Remember

1. **Always** apply prompt engineering patterns when processing user requests
2. **Always** ask clarifying questions if the request is ambiguous
3. **Always** follow UI/UX Pro Max guidelines (accessibility is CRITICAL)
4. **Always** use explicit variants, not boolean props
5. **Always** use SVG icons, never emojis
6. **Always** add cursor-pointer to clickable elements
7. **Always** use next/image for images
8. **Always** write minimum code that solves the problem
9. **Always** verify changes against the user's request
10. **Always** state assumptions explicitly before implementing
