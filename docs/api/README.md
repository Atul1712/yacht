# API Integration Documentation

## Overview

This document covers the API integration between the Next.js frontend and WooCommerce backend, including REST API, Store API, and GraphQL endpoints.

## API Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                     NEXT.JS FRONTEND                             │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────────┐  │
│  │ Server       │  │ Route        │  │ Client Components    │  │
│  │ Components   │  │ Handlers     │  │                      │  │
│  └──────┬───────┘  └──────┬───────┘  └──────────┬───────────┘  │
│         │                  │                      │              │
│         │                  │                      │              │
│         ▼                  ▼                      ▼              │
│  ┌────────────────────────────────────────────────────────────┐│
│  │                    API CLIENT LAYER                         ││
│  │  ┌────────────┐  ┌────────────┐  ┌────────────────────┐   ││
│  │  │ WooCommerce│  │  Store API │  │    GraphQL         │   ││
│  │  │ REST API   │  │  (Cart)    │  │    Client          │   ││
│  │  └─────┬──────┘  └─────┬──────┘  └─────────┬──────────┘   ││
│  └────────┼───────────────┼──────────────────┼───────────────┘│
└───────────┼───────────────┼──────────────────┼────────────────┘
            │               │                  │
            ▼               ▼                  ▼
┌─────────────────────────────────────────────────────────────────┐
│                   WOOCOMMERCE BACKEND                            │
│                                                                  │
│  /wp-json/wc/v3/*     /wp-json/wc/store/v1/*    /graphql        │
│  (REST API)           (Store API)               (GraphQL)       │
└─────────────────────────────────────────────────────────────────┘
```

## Authentication

### Server-Side (Consumer Keys)

For Server Components and Route Handlers:

```typescript
// lib/woocommerce/client.ts
import WooCommerceRestApi from '@woocommerce/woocommerce-rest-api';

export const wooApi = new WooCommerceRestApi({
  url: process.env.WOOCOMMERCE_URL!,
  consumerKey: process.env.WOOCOMMERCE_CONSUMER_KEY!,
  consumerSecret: process.env.WOOCOMMERCE_CONSUMER_SECRET!,
  version: 'wc/v3',
});
```

### Client-Side (Cart Token)

For cart operations using Store API:

```typescript
// Store API uses Cart-Token header for session management
const response = await fetch('/api/cart', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    ...(cartToken && { 'Cart-Token': cartToken }),
  },
  body: JSON.stringify({ productId, quantity }),
});

// Extract and store cart token
const newToken = response.headers.get('Cart-Token');
if (newToken) {
  setCartToken(newToken);
}
```

## REST API Endpoints

### Products

#### List Products
```
GET /wp-json/wc/v3/products
```

**Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| page | integer | Current page |
| per_page | integer | Items per page (max 100) |
| search | string | Search term |
| category | string | Category ID |
| tag | string | Tag ID |
| on_sale | boolean | On sale products |
| featured | boolean | Featured products |
| orderby | string | date, id, title, popularity, price |
| order | string | asc, desc |

**Response:**
```json
[
  {
    "id": 1,
    "name": "Premium Product",
    "slug": "premium-product",
    "price": "299.00",
    "regular_price": "349.00",
    "sale_price": "299.00",
    "on_sale": true,
    "stock_status": "instock",
    "categories": [...],
    "images": [
      {
        "id": 1,
        "src": "https://...",
        "alt": "Product image"
      }
    ]
  }
]
```

#### Get Single Product
```
GET /wp-json/wc/v3/products/{id}
```

#### Get Product by Slug
```
GET /wp-json/wc/v3/products?slug={slug}
```

### Categories

#### List Categories
```
GET /wp-json/wc/v3/products/categories
```

**Response:**
```json
[
  {
    "id": 1,
    "name": "New Arrivals",
    "slug": "new-arrivals",
    "count": 24
  }
]
```

### Orders

#### Create Order
```
POST /wp-json/wc/v3/orders
```

**Body:**
```json
{
  "payment_method": "stripe",
  "payment_method_title": "Credit Card",
  "billing": {
    "first_name": "John",
    "last_name": "Doe",
    "address_1": "123 Main St",
    "city": "New York",
    "state": "NY",
    "postcode": "10001",
    "country": "US",
    "email": "john@example.com",
    "phone": "555-123-4567"
  },
  "shipping": {
    "first_name": "John",
    "last_name": "Doe",
    "address_1": "123 Main St",
    "city": "New York",
    "state": "NY",
    "postcode": "10001",
    "country": "US"
  },
  "line_items": [
    {
      "product_id": 1,
      "quantity": 2
    }
  ]
}
```

### Customers

#### Create Customer
```
POST /wp-json/wc/v3/customers
```

**Body:**
```json
{
  "email": "customer@example.com",
  "first_name": "Jane",
  "last_name": "Doe",
  "password": "securepassword123",
  "billing": {...},
  "shipping": {...}
}
```

## Store API Endpoints

The Store API is optimized for frontend use and handles cart sessions.

### Cart

#### Get Cart
```
GET /wp-json/wc/store/v1/cart
```

**Headers:**
```
Cart-Token: {session_token}
```

**Response:**
```json
{
  "items": [
    {
      "key": "abc123",
      "id": 1,
      "name": "Product Name",
      "quantity": 2,
      "prices": {
        "price": "29900",
        "regular_price": "34900",
        "sale_price": "29900",
        "currency_minor_unit": 2
      },
      "images": [...]
    }
  ],
  "items_count": 2,
  "needs_payment": true,
  "needs_shipping": true,
  "totals": {
    "total_items": "59800",
    "total_items_tax": "0",
    "total_price": "59800"
  }
}
```

#### Add Item to Cart
```
POST /wp-json/wc/store/v1/cart/add-item
```

**Body:**
```json
{
  "id": 1,
  "quantity": 1,
  "variation": []
}
```

#### Update Cart Item
```
POST /wp-json/wc/store/v1/cart/update-item
```

**Body:**
```json
{
  "key": "abc123",
  "quantity": 3
}
```

#### Remove Cart Item
```
POST /wp-json/wc/store/v1/cart/remove-item
```

**Body:**
```json
{
  "key": "abc123"
}
```

#### Apply Coupon
```
POST /wp-json/wc/store/v1/cart/apply-coupon
```

**Body:**
```json
{
  "code": "SAVE20"
}
```

### Checkout

#### Get Checkout Data
```
GET /wp-json/wc/store/v1/checkout
```

#### Process Checkout
```
POST /wp-json/wc/store/v1/checkout
```

**Body:**
```json
{
  "billing_address": {...},
  "shipping_address": {...},
  "payment_method": "stripe",
  "payment_data": [...]
}
```

## GraphQL API

### Schema Overview

```graphql
type Query {
  products: ProductConnection
  product(id: ID!, idType: ProductIdTypeEnum): Product
  productCategories: ProductCategoryConnection
  customers: CustomerConnection
  orders: OrderConnection
}

type Product {
  id: ID!
  name: String!
  slug: String!
  description: String
  price: String
  regularPrice: String
  salePrice: String
  onSale: Boolean
  stockStatus: StockStatusEnum
  image: MediaItem
  galleryImages: MediaItemConnection
  productCategories: ProductCategoryConnection
  ... on VariableProduct {
    variations: ProductVariationConnection
    attributes: ProductAttributeConnection
  }
}
```

### Common Queries

#### Get Products
```graphql
query GetProducts($first: Int, $after: String) {
  products(first: $first, after: $after) {
    nodes {
      id
      name
      slug
      price
      regularPrice
      salePrice
      onSale
      image {
        sourceUrl
        altText
      }
      productCategories {
        nodes {
          slug
          name
        }
      }
    }
    pageInfo {
      hasNextPage
      endCursor
    }
  }
}
```

#### Get Single Product
```graphql
query GetProduct($slug: ID!) {
  product(id: $slug, idType: SLUG) {
    id
    name
    description
    price
    regularPrice
    salePrice
    onSale
    stockStatus
    image {
      sourceUrl(size: LARGE)
      altText
    }
    galleryImages {
      nodes {
        sourceUrl(size: LARGE)
        altText
      }
    }
    ... on VariableProduct {
      attributes {
        nodes {
          name
          options
        }
      }
      variations(first: 100) {
        nodes {
          id
          price
          regularPrice
          salePrice
          attributes {
            nodes {
              name
              value
            }
          }
        }
      }
    }
  }
}
```

#### Get Categories
```graphql
query GetCategories {
  productCategories(first: 100, where: { hideEmpty: true }) {
    nodes {
      id
      name
      slug
      description
      count
      image {
        sourceUrl(size: MEDIUM)
      }
    }
  }
}
```

## Next.js API Routes

### Proxy Pattern

Use API routes to proxy requests and keep credentials secure:

```typescript
// app/api/products/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { wooApi } from '@/lib/woocommerce/client';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const page = searchParams.get('page') || '1';
  const perPage = searchParams.get('perPage') || '12';
  const category = searchParams.get('category');

  try {
    const response = await wooApi.get('products', {
      page: parseInt(page),
      per_page: parseInt(perPage),
      ...(category && { category }),
    });

    return NextResponse.json({
      products: response.data,
      total: response.headers['x-wp-total'],
      totalPages: response.headers['x-wp-totalpages'],
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch products' },
      { status: 500 }
    );
  }
}
```

### Cart API Route

```typescript
// app/api/cart/route.ts
import { NextRequest, NextResponse } from 'next/server';

const STORE_API = `${process.env.WOOCOMMERCE_URL}/wp-json/wc/store/v1`;

export async function GET(request: NextRequest) {
  const cartToken = request.cookies.get('cart_token')?.value;

  const response = await fetch(`${STORE_API}/cart`, {
    headers: {
      ...(cartToken && { 'Cart-Token': cartToken }),
    },
  });

  const data = await response.json();
  return NextResponse.json(data);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const cartToken = request.cookies.get('cart_token')?.value;

  const response = await fetch(`${STORE_API}/cart/add-item`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(cartToken && { 'Cart-Token': cartToken }),
    },
    body: JSON.stringify(body),
  });

  const newToken = response.headers.get('Cart-Token');
  const data = await response.json();

  const responseObj = NextResponse.json(data);
  if (newToken) {
    responseObj.cookies.set('cart_token', newToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24 * 30, // 30 days
    });
  }

  return responseObj;
}
```

### Webhook Handler

```typescript
// app/api/webhooks/woocommerce/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const topic = request.headers.get('x-wc-webhook-topic');

    switch (topic) {
      case 'product.updated':
        if (body.slug) {
          revalidatePath(`/products/${body.slug}`);
          revalidatePath('/products');
        }
        break;

      case 'product.created':
        revalidatePath('/products');
        break;

      case 'order.created':
        // Handle new order notification
        console.log('New order received:', body.id);
        break;
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    return NextResponse.json(
      { error: 'Webhook processing failed' },
      { status: 500 }
    );
  }
}
```

## Error Handling

### API Error Response

```typescript
// lib/api/errors.ts
export class APIError extends Error {
  constructor(
    public status: number,
    public code: string,
    message: string
  ) {
    super(message);
    this.name = 'APIError';
  }
}

export function handleAPIError(error: unknown): Response {
  if (error instanceof APIError) {
    return NextResponse.json(
      { error: { code: error.code, message: error.message } },
      { status: error.status }
    );
  }

  console.error('Unhandled API error:', error);
  return NextResponse.json(
    { error: { code: 'INTERNAL_ERROR', message: 'An unexpected error occurred' } },
    { status: 500 }
  );
}
```

### Retry Logic

```typescript
// lib/api/retry.ts
export async function withRetry<T>(
  fn: () => Promise<T>,
  maxRetries = 3,
  delay = 1000
): Promise<T> {
  let lastError: Error;

  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error as Error;

      if (i < maxRetries - 1) {
        await new Promise((resolve) => setTimeout(resolve, delay * (i + 1)));
      }
    }
  }

  throw lastError!;
}
```

## Rate Limiting

### Implement Rate Limiting

```typescript
// lib/api/rate-limit.ts
const rateLimit = new Map<string, { count: number; resetTime: number }>();

export function checkRateLimit(
  ip: string,
  limit = 100,
  windowMs = 60000
): { allowed: boolean; remaining: number } {
  const now = Date.now();
  const record = rateLimit.get(ip);

  if (!record || now > record.resetTime) {
    rateLimit.set(ip, { count: 1, resetTime: now + windowMs });
    return { allowed: true, remaining: limit - 1 };
  }

  if (record.count >= limit) {
    return { allowed: false, remaining: 0 };
  }

  record.count++;
  return { allowed: true, remaining: limit - record.count };
}
```

## Caching

### Server-Side Caching

```typescript
// lib/cache.ts
const cache = new Map<string, { data: unknown; expiry: number }>();

export async function withCache<T>(
  key: string,
  fn: () => Promise<T>,
  ttlMs = 60000
): Promise<T> {
  const cached = cache.get(key);

  if (cached && Date.now() < cached.expiry) {
    return cached.data as T;
  }

  const data = await fn();
  cache.set(key, { data, expiry: Date.now() + ttlMs });

  return data;
}
```

### React Query Integration

```typescript
// hooks/use-products.ts
import { useQuery } from '@tanstack/react-query';

export function useProducts(params: GetProductsParams) {
  return useQuery({
    queryKey: ['products', params],
    queryFn: () => getProducts(params),
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 30 * 60 * 1000, // 30 minutes
  });
}
```

## TypeScript Types

```typescript
// types/api.ts
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  totalPages: number;
  page: number;
}

export interface APIResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
  };
}

// types/product.ts
export interface Product {
  id: number;
  name: string;
  slug: string;
  description: string;
  shortDescription: string;
  price: string;
  regularPrice: string;
  salePrice: string;
  onSale: boolean;
  stockStatus: 'instock' | 'outofstock' | 'onbackorder';
  manageStock: boolean;
  stockQuantity: number;
  categories: ProductCategory[];
  tags: ProductTag[];
  images: ProductImage[];
  attributes: ProductAttribute[];
  variations?: number[];
}

export interface ProductImage {
  id: number;
  src: string;
  alt: string;
  name: string;
}

// types/cart.ts
export interface Cart {
  items: CartItem[];
  itemsCount: number;
  totals: CartTotals;
  coupons: CartCoupon[];
}

export interface CartItem {
  key: string;
  id: number;
  name: string;
  quantity: number;
  prices: {
    price: string;
    regularPrice: string;
    salePrice: string;
  };
}

export interface CartTotals {
  totalItems: string;
  totalItemsTax: string;
  totalShipping: string;
  totalShippingTax: string;
  totalTax: string;
  totalPrice: string;
}
```

## Best Practices

1. **Never expose API keys to the client**
2. **Use API routes as proxy layer**
3. **Implement proper error handling**
4. **Cache responses when appropriate**
5. **Use pagination for large datasets**
6. **Validate all input data**
7. **Implement rate limiting**
8. **Log API errors for debugging**
9. **Use TypeScript for type safety**
10. **Handle network failures gracefully**
