# Yacht - Luxury Ecommerce Platform Documentation

A headless WooCommerce + Next.js luxury ecommerce platform with premium UI/UX design.

## Documentation Overview

| Document | Description |
|----------|-------------|
| [Home Page Design](./home-page/README.md) | Home page components, layout, and implementation guide |
| [Frontend Architecture](./frontend/README.md) | Next.js frontend structure, components, and design patterns |
| [Backend Architecture](./backend/README.md) | WooCommerce API, authentication, and data management |
| [API Integration](./api/README.md) | REST API and GraphQL endpoints, authentication |
| [Design System](./design-system/README.md) | Luxury UI components, typography, color palettes |
| [TypeScript Types](./types/README.md) | Complete type definitions for products, cart, orders |
| [Project Roadmap](./roadmap/README.md) | Implementation phases and technical checklist |

## Tech Stack

### Frontend
- **Framework**: Next.js 16 (App Router)
- **UI Library**: React 19
- **Styling**: Tailwind CSS 4
- **State Management**: Zustand / React Context
- **Fonts**: Geist Sans, Geist Mono

### Backend
- **CMS**: WordPress + WooCommerce
- **API**: WooCommerce REST API / WPGraphQL
- **Authentication**: OAuth 1.0a / Consumer Keys

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm run start
```

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                    FRONTEND (Next.js)                        │
├─────────────────────────────────────────────────────────────┤
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────┐ │
│  │   Pages     │  │ Components  │  │   State Management  │ │
│  │  (App Router)│  │  (React)   │  │    (Zustand)        │ │
│  └──────┬──────┘  └──────┬──────┘  └──────────┬──────────┘ │
│         │                │                     │            │
│         └────────────────┼─────────────────────┘            │
│                          │                                  │
│                   ┌──────▼──────┐                          │
│                   │  API Layer  │                          │
│                   │ (REST/GraphQL)│                         │
│                   └──────┬──────┘                          │
└──────────────────────────┼──────────────────────────────────┘
                           │
                    ┌──────▼──────┐
                    │   Network   │
                    └──────┬──────┘
                           │
┌──────────────────────────┼──────────────────────────────────┐
│                    BACKEND (WooCommerce)                     │
├──────────────────────────┼──────────────────────────────────┤
│  ┌─────────────┐  ┌──────▼──────┐  ┌─────────────────────┐ │
│  │  WordPress  │  │  WooCommerce│  │    MySQL Database   │ │
│  │    Core     │  │   Plugin    │  │                     │ │
│  └─────────────┘  └─────────────┘  └─────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

## Features

### Frontend Features
- [x] Luxury design system with premium aesthetics
- [x] Server-side rendering for SEO optimization
- [x] Static generation for product pages
- [x] Responsive mobile-first design
- [x] Smooth animations and transitions
- [x] Shopping cart with persistent state
- [x] Product filtering and search
- [x] Wishlist functionality

### Backend Features
- [x] WooCommerce REST API integration
- [x] WPGraphQL for flexible queries
- [x] Secure authentication
- [x] Order management
- [x] Customer accounts
- [x] Inventory tracking
- [x] Payment gateway integration

## Project Structure

```
yacht/
├── docs/                    # Documentation
│   ├── frontend/           # Frontend documentation
│   ├── backend/            # Backend documentation
│   ├── api/                # API documentation
│   └── design-system/      # Design system documentation
├── src/
│   ├── app/                # Next.js App Router
│   │   ├── (shop)/         # Shop routes group
│   │   ├── (auth)/         # Auth routes group
│   │   ├── (checkout)/     # Checkout routes group
│   │   └── api/            # API routes
│   ├── components/         # React components
│   │   ├── ui/             # Base UI components
│   │   ├── shop/           # Shop-specific components
│   │   └── layout/         # Layout components
│   ├── lib/                # Utilities and helpers
│   │   ├── woocommerce/    # WooCommerce API client
│   │   └── utils/          # Utility functions
│   ├── hooks/              # Custom React hooks
│   ├── store/              # State management
│   └── types/              # TypeScript types
├── public/                 # Static assets
└── styles/                 # Global styles
```

## Environment Variables

```env
# WooCommerce API
WOOCOMMERCE_URL=https://your-store.com
WOOCOMMERCE_CONSUMER_KEY=ck_xxx
WOOCOMMERCE_CONSUMER_SECRET=cs_xxx

# Optional: WPGraphQL
NEXT_PUBLIC_GRAPHQL_ENDPOINT=https://your-store.com/graphql
```

## Deployment

### Frontend (Vercel recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Backend (Managed WordPress hosting)
- Recommended: Kinsta, WP Engine, Cloudways
- Ensure REST API is enabled
- Configure CORS for frontend domain

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License - See [LICENSE](../LICENSE) for details.
