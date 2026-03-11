# Backend Architecture

## Overview

The backend is powered by WordPress with WooCommerce, providing a robust e-commerce platform with REST API and GraphQL support for headless integration.

## Architecture

```
┌────────────────────────────────────────────────────────────────┐
│                     WORDPRESS BACKEND                           │
├────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌─────────────────┐  ┌─────────────────┐  ┌────────────────┐ │
│  │  WooCommerce    │  │   WPGraphQL     │  │  Custom        │ │
│  │  REST API       │  │   Plugin        │  │  Endpoints     │ │
│  └────────┬────────┘  └────────┬────────┘  └───────┬────────┘ │
│           │                    │                    │          │
│           └────────────────────┼────────────────────┘          │
│                                │                               │
│  ┌─────────────────────────────▼─────────────────────────────┐│
│  │                    WordPress Core                          ││
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐  ││
│  │  │ Products │  │ Orders   │  │ Customers│  │ Settings │  ││
│  │  └──────────┘  └──────────┘  └──────────┘  └──────────┘  ││
│  └────────────────────────────────────────────────────────────┘│
│                                │                               │
│  ┌─────────────────────────────▼─────────────────────────────┐│
│  │                    MySQL Database                          ││
│  └────────────────────────────────────────────────────────────┘│
│                                                                 │
└────────────────────────────────────────────────────────────────┘
```

## WooCommerce REST API

### Authentication

#### Consumer Keys (Server-Side)
For server-to-server API calls:

```bash
# Generate API keys in WooCommerce
WooCommerce → Settings → Advanced → REST API → Add Key
```

```env
# Environment Variables (NEVER expose to client)
WOOCOMMERCE_URL=https://your-store.com
WOOCOMMERCE_CONSUMER_KEY=ck_xxxxxxxxxxxxxxxx
WOOCOMMERCE_CONSUMER_SECRET=cs_xxxxxxxxxxxxxxxx
```

#### OAuth 1.0a (Client-Side)
For HTTP connections:

```typescript
import WooCommerceRestApi from '@woocommerce/woocommerce-rest-api';

const api = new WooCommerceRestApi({
  url: process.env.WOOCOMMERCE_URL!,
  consumerKey: process.env.WOOCOMMERCE_CONSUMER_KEY!,
  consumerSecret: process.env.WOOCOMMERCE_CONSUMER_SECRET!,
  version: 'wc/v3',
});
```

### API Client Implementation

```typescript
// lib/woocommerce/client.ts
import WooCommerceRestApi from '@woocommerce/woocommerce-rest-api';

const wooApi = new WooCommerceRestApi({
  url: process.env.WOOCOMMERCE_URL!,
  consumerKey: process.env.WOOCOMMERCE_CONSUMER_KEY!,
  consumerSecret: process.env.WOOCOMMERCE_CONSUMER_SECRET!,
  version: 'wc/v3',
});

export default wooApi;
```

## Products API

### Get Products

```typescript
// lib/woocommerce/products.ts
import wooApi from './client';
import { Product, ProductResponse } from '@/types/product';

interface GetProductsParams {
  page?: number;
  perPage?: number;
  category?: string;
  tag?: string;
  search?: string;
  orderBy?: 'date' | 'id' | 'title' | 'popularity' | 'price';
  order?: 'asc' | 'desc';
  onSale?: boolean;
  featured?: boolean;
}

export async function getProducts(params: GetProductsParams = {}) {
  const {
    page = 1,
    perPage = 12,
    category,
    tag,
    search,
    orderBy = 'date',
    order = 'desc',
    onSale,
    featured,
  } = params;

  const response = await wooApi.get<ProductResponse[]>('products', {
    page,
    per_page: perPage,
    category,
    tag,
    search,
    orderby: orderBy,
    order,
    on_sale: onSale,
    featured,
  });

  return {
    products: response.data,
    total: parseInt(response.headers['x-wp-total']),
    totalPages: parseInt(response.headers['x-wp-totalpages']),
  };
}
```

### Get Single Product

```typescript
export async function getProduct(slug: string): Promise<Product | null> {
  try {
    const response = await wooApi.get<Product[]>('products', {
      slug,
    });

    return response.data[0] || null;
  } catch (error) {
    console.error('Error fetching product:', error);
    return null;
  }
}
```

### Get Product Categories

```typescript
export async function getCategories() {
  const response = await wooApi.get('products/categories', {
    hide_empty: true,
    per_page: 100,
  });

  return response.data;
}
```

## Cart API (Store API)

WooCommerce's Store API handles cart operations with session management:

### Cart Client

```typescript
// lib/woocommerce/cart.ts
const STORE_API_URL = `${process.env.WOOCOMMERCE_URL}/wp-json/wc/store/v1`;

interface CartItem {
  id: string;
  product_id: number;
  quantity: number;
  name: string;
  prices: {
    price: string;
    regular_price: string;
    sale_price: string;
  };
}

interface Cart {
  items: CartItem[];
  totals: {
    total_items: string;
    total_items_tax: string;
    total_price: string;
    total_tax: string;
  };
  items_count: number;
}

class CartAPI {
  private cartToken: string | null = null;

  setCartToken(token: string) {
    this.cartToken = token;
  }

  private async request(endpoint: string, options: RequestInit = {}) {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...(this.cartToken && { 'Cart-Token': this.cartToken }),
      ...options.headers,
    };

    const response = await fetch(`${STORE_API_URL}${endpoint}`, {
      ...options,
      headers,
    });

    // Extract cart token from response
    const newToken = response.headers.get('Cart-Token');
    if (newToken) {
      this.cartToken = newToken;
    }

    return response.json();
  }

  async getCart(): Promise<Cart> {
    return this.request('/cart');
  }

  async addItem(productId: number, quantity: number = 1): Promise<Cart> {
    return this.request('/cart/add-item', {
      method: 'POST',
      body: JSON.stringify({ id: productId, quantity }),
    });
  }

  async updateItem(itemKey: string, quantity: number): Promise<Cart> {
    return this.request('/cart/update-item', {
      method: 'POST',
      body: JSON.stringify({ key: itemKey, quantity }),
    });
  }

  async removeItem(itemKey: string): Promise<Cart> {
    return this.request('/cart/remove-item', {
      method: 'POST',
      body: JSON.stringify({ key: itemKey }),
    });
  }

  async applyCoupon(code: string): Promise<Cart> {
    return this.request('/cart/apply-coupon', {
      method: 'POST',
      body: JSON.stringify({ code }),
    });
  }

  async removeCoupon(code: string): Promise<Cart> {
    return this.request('/cart/remove-coupon', {
      method: 'POST',
      body: JSON.stringify({ code }),
    });
  }
}

export const cartAPI = new CartAPI();
```

## Orders API

### Create Order

```typescript
// lib/woocommerce/orders.ts
import wooApi from './client';

interface OrderData {
  payment_method: string;
  payment_method_title: string;
  billing: {
    first_name: string;
    last_name: string;
    address_1: string;
    city: string;
    state: string;
    postcode: string;
    country: string;
    email: string;
    phone: string;
  };
  shipping: {
    first_name: string;
    last_name: string;
    address_1: string;
    city: string;
    state: string;
    postcode: string;
    country: string;
  };
  line_items: Array<{
    product_id: number;
    quantity: number;
    variation_id?: number;
  }>;
  shipping_lines?: Array<{
    method_id: string;
    method_title: string;
    total: string;
  }>;
}

export async function createOrder(orderData: OrderData) {
  const response = await wooApi.post('orders', orderData);
  return response.data;
}

export async function getOrder(orderId: number) {
  const response = await wooApi.get(`orders/${orderId}`);
  return response.data;
}

export async function getOrders(customerId?: number) {
  const params = customerId ? { customer: customerId } : {};
  const response = await wooApi.get('orders', params);
  return response.data;
}
```

## Customers API

### Customer Management

```typescript
// lib/woocommerce/customers.ts
import wooApi from './client';

interface CustomerData {
  email: string;
  first_name: string;
  last_name: string;
  username?: string;
  password?: string;
  billing?: {
    first_name: string;
    last_name: string;
    address_1: string;
    city: string;
    state: string;
    postcode: string;
    country: string;
    email: string;
    phone: string;
  };
  shipping?: {
    first_name: string;
    last_name: string;
    address_1: string;
    city: string;
    state: string;
    postcode: string;
    country: string;
  };
}

export async function createCustomer(data: CustomerData) {
  const response = await wooApi.post('customers', data);
  return response.data;
}

export async function getCustomer(customerId: number) {
  const response = await wooApi.get(`customers/${customerId}`);
  return response.data;
}

export async function updateCustomer(customerId: number, data: Partial<CustomerData>) {
  const response = await wooApi.put(`customers/${customerId}`, data);
  return response.data;
}

export async function getCustomerByEmail(email: string) {
  const response = await wooApi.get('customers', { email });
  return response.data[0] || null;
}
```

## WPGraphQL Integration

### Setup

1. Install plugins:
   - WPGraphQL
   - WPGraphQL for WooCommerce

### GraphQL Client

```typescript
// lib/graphql/client.ts
import { GraphQLClient } from 'graphql-request';

const endpoint = `${process.env.WOOCOMMERCE_URL}/graphql`;

export const graphqlClient = new GraphQLClient(endpoint, {
  headers: {
    'Content-Type': 'application/json',
  },
});

// With authentication
export const authenticatedClient = (token: string) =>
  new GraphQLClient(endpoint, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
  });
```

### GraphQL Queries

```typescript
// lib/graphql/queries.ts
import { graphqlClient } from './client';
import { gql } from 'graphql-request';

const GET_PRODUCTS = gql`
  query GetProducts($first: Int, $after: String, $category: String) {
    products(first: $first, after: $after, where: { category: $category }) {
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
`;

const GET_PRODUCT = gql`
  query GetProduct($slug: ID!) {
    product(id: $slug, idType: SLUG) {
      id
      name
      slug
      description
      price
      regularPrice
      salePrice
      onSale
      stockStatus
      manageStock
      stockQuantity
      image {
        sourceUrl
        altText
      }
      galleryImages {
        nodes {
          sourceUrl
          altText
        }
      }
      ... on VariableProduct {
        price
        regularPrice
        salePrice
        attributes {
          nodes {
            name
            options
          }
        }
        variations {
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
`;

export async function getProductsGraphQL(variables = {}) {
  const data = await graphqlClient.request(GET_PRODUCTS, variables);
  return data.products;
}

export async function getProductGraphQL(slug: string) {
  const data = await graphqlClient.request(GET_PRODUCT, { slug });
  return data.product;
}
```

## Webhooks

### Webhook Setup

```php
// In WordPress functions.php or custom plugin
add_action('woocommerce_webhook_topics', function($topics) {
    $topics['order.created'] = __('Order Created', 'yacht');
    $topics['order.updated'] = __('Order Updated', 'yacht');
    $topics['product.created'] = __('Product Created', 'yacht');
    $topics['product.updated'] = __('Product Updated', 'yacht');
    return $topics;
});
```

### Webhook Handler (Next.js)

```typescript
// app/api/webhooks/woocommerce/route.ts
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  const body = await request.json();
  const signature = request.headers.get('x-wc-webhook-signature');

  // Verify webhook signature
  // const isValid = verifyWebhookSignature(body, signature);

  const { topic, resource } = body;

  switch (topic) {
    case 'order.created':
      // Handle new order
      console.log('New order:', resource);
      break;

    case 'order.updated':
      // Handle order update
      console.log('Order updated:', resource);
      break;

    case 'product.updated':
      // Revalidate product pages
      // await revalidatePath(`/products/${resource.slug}`);
      break;

    default:
      console.log('Unknown webhook topic:', topic);
  }

  return NextResponse.json({ received: true });
}
```

## Custom Endpoints

### Register Custom REST Endpoint

```php
// WordPress custom endpoint
add_action('rest_api_init', function() {
    register_rest_route('yacht/v1', '/featured', [
        'methods' => 'GET',
        'callback' => 'get_featured_products',
        'permission_callback' => '__return_true',
    ]);
});

function get_featured_products(WP_REST_Request $request) {
    $args = [
        'status' => 'publish',
        'featured' => true,
        'limit' => 8,
    ];

    $products = wc_get_products($args);
    $data = array_map(function($product) {
        return [
            'id' => $product->get_id(),
            'name' => $product->get_name(),
            'price' => $product->get_price(),
            'image' => wp_get_attachment_url($product->get_image_id()),
        ];
    }, $products);

    return new WP_REST_Response($data, 200);
}
```

## Security Best Practices

### 1. API Key Security
- Never expose consumer keys to the client
- Use environment variables
- Rotate keys periodically

### 2. CORS Configuration
```php
// In WordPress
add_action('rest_api_init', function() {
    remove_filter('rest_pre_serve_request', 'rest_send_cors_headers');
    add_filter('rest_pre_serve_request', function($value) {
        $origin = get_http_origin();
        $allowed_origins = ['https://your-frontend.com'];

        if (in_array($origin, $allowed_origins)) {
            header('Access-Control-Allow-Origin: ' . $origin);
        }

        header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
        header('Access-Control-Allow-Headers: Content-Type, Authorization, Cart-Token');
        header('Access-Control-Allow-Credentials: true');

        return $value;
    });
});
```

### 3. Rate Limiting
```php
// Implement rate limiting for API endpoints
add_filter('rest_authentication_errors', function($result) {
    $ip = $_SERVER['REMOTE_ADDR'];
    $transient_key = 'rate_limit_' . md5($ip);
    $requests = get_transient($transient_key) ?: 0;

    if ($requests > 100) {
        return new WP_Error(
            'rate_limit_exceeded',
            'Too many requests',
            ['status' => 429]
        );
    }

    set_transient($transient_key, $requests + 1, MINUTE_IN_SECONDS);
    return $result;
});
```

## Payment Gateways

### Stripe Integration
```php
// Enable Stripe in WooCommerce
// WooCommerce → Settings → Payments → Stripe

// Custom Stripe webhook handling
add_action('woocommerce_payment_complete', function($order_id) {
    $order = wc_get_order($order_id);
    // Custom logic after payment
});
```

### PayPal Integration
```php
// Enable PayPal in WooCommerce
// WooCommerce → Settings → Payments → PayPal
```

## Database Schema

### Key Tables
- `wp_posts` - Products, orders, pages
- `wp_postmeta` - Product/order metadata
- `wp_woocommerce_order_items` - Order line items
- `wp_woocommerce_order_itemmeta` - Order item metadata
- `wp_users` - Customer accounts
- `wp_usermeta` - Customer metadata
- `wp_terms` - Categories, tags, attributes
- `wp_term_taxonomy` - Term relationships
- `wp_term_relationships` - Product-category relationships

## Recommended Plugins

### Essential
- WooCommerce
- WPGraphQL
- WPGraphQL for WooCommerce
- WooCommerce Stripe Gateway
- WooCommerce PayPal Payments

### Optional
- WooCommerce Subscriptions
- WooCommerce Memberships
- Advanced Custom Fields (for custom content)
- Redirection (for URL management)
- Wordfence (security)
