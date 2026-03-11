# TypeScript Types Reference

## Overview

This document defines all TypeScript interfaces and types used throughout the Yacht ecommerce platform.

## Product Types

```typescript
// types/product.ts

export interface Product {
  id: number;
  name: string;
  slug: string;
  permalink: string;
  dateCreated: string;
  dateModified: string;
  type: ProductType;
  status: ProductStatus;
  featured: boolean;
  catalogVisibility: 'visible' | 'catalog' | 'search' | 'hidden';
  description: string;
  shortDescription: string;
  sku: string;
  price: string;
  regularPrice: string;
  salePrice: string;
  onSale: boolean;
  purchasable: boolean;
  totalSales: number;
  virtual: boolean;
  downloadable: boolean;
  downloads: ProductDownload[];
  downloadLimit: number;
  downloadExpiry: number;
  externalUrl: string;
  buttonText: string;
  taxStatus: 'taxable' | 'shipping' | 'none';
  taxClass: string;
  manageStock: boolean;
  stockQuantity: number;
  stockStatus: StockStatus;
  backorders: 'no' | 'notify' | 'yes';
  backordersAllowed: boolean;
  backordered: boolean;
  soldIndividually: boolean;
  weight: string;
  dimensions: ProductDimensions;
  shippingRequired: boolean;
  shippingTaxable: boolean;
  shippingClass: string;
  shippingClassId: number;
  reviewsAllowed: boolean;
  averageRating: string;
  ratingCount: number;
  relatedIds: number[];
  upsellIds: number[];
  crossSellIds: number[];
  parentId: number;
  purchaseNote: string;
  categories: ProductCategory[];
  tags: ProductTag[];
  images: ProductImage[];
  attributes: ProductAttribute[];
  defaultAttributes: ProductDefaultAttribute[];
  variations: number[];
  groupedProducts: number[];
  menuOrder: number;
  meta_data: ProductMeta[];
}

export type ProductType =
  | 'simple'
  | 'grouped'
  | 'external'
  | 'variable'
  | 'variation';

export type ProductStatus =
  | 'draft'
  | 'pending'
  | 'private'
  | 'publish'
  | 'future'
  | 'trash';

export type StockStatus =
  | 'instock'
  | 'outofstock'
  | 'onbackorder';

export interface ProductDimensions {
  length: string;
  width: string;
  height: string;
}

export interface ProductImage {
  id: number;
  dateCreated: string;
  dateCreatedGmt: string;
  dateModified: string;
  dateModifiedGmt: string;
  src: string;
  name: string;
  alt: string;
  position: number;
}

export interface ProductCategory {
  id: number;
  name: string;
  slug: string;
  parent: number;
  description: string;
  display: 'default' | 'products' | 'subcategories' | 'both';
  image?: {
    id: number;
    src: string;
    alt: string;
  };
  menuOrder: number;
  count: number;
}

export interface ProductTag {
  id: number;
  name: string;
  slug: string;
  description: string;
  count: number;
}

export interface ProductAttribute {
  id: number;
  name: string;
  position: number;
  visible: boolean;
  variation: boolean;
  options: string[];
}

export interface ProductDefaultAttribute {
  id: number;
  name: string;
  option: string;
}

export interface ProductDownload {
  id: string;
  name: string;
  file: string;
}

export interface ProductMeta {
  id: number;
  key: string;
  value: string | number | boolean;
}

// Simplified product for listings
export interface ProductListItem {
  id: number;
  name: string;
  slug: string;
  price: string;
  regularPrice: string;
  salePrice: string;
  onSale: boolean;
  stockStatus: StockStatus;
  image: ProductImage;
  categories: Pick<ProductCategory, 'id' | 'name' | 'slug'>[];
}
```

## Cart Types

```typescript
// types/cart.ts

export interface Cart {
  items: CartItem[];
  itemsCount: number;
  itemsWeight: string;
  needsPayment: boolean;
  needsShipping: boolean;
  shippingRates: ShippingRate[];
  shippingAddress: CartAddress;
  billingAddress: CartAddress;
  coupons: CartCoupon[];
  totals: CartTotals;
  errors: string[];
  paymentMethods: PaymentMethod[];
  paymentRequirements: string[];
}

export interface CartItem {
  key: string;
  id: number;
  quantity: number;
  name: string;
  shortDescription: string;
  description: string;
  sku: string;
  lowStockRemaining: number | null;
  backordersAllowed: boolean;
  showBackorderBadge: boolean;
  quantityLimits: {
    minimum: number;
    maximum: number;
    multiple_of: number;
  };
  prices: CartItemPrices;
  totals: CartItemTotals;
  catalogVisibility: string;
  permalink: string;
  images: CartItemImage[];
  variation: CartItemVariation[];
  itemData: CartItemData[];
}

export interface CartItemPrices {
  price: string;
  regularPrice: string;
  salePrice: string;
  priceRange: {
    minAmount: string;
    maxAmount: string;
  } | null;
  currencyCode: string;
  currencySymbol: string;
  currencyMinorUnit: number;
  currencyDecimalSeparator: string;
  currencyThousandSeparator: string;
  currencyPrefix: string;
  currencySuffix: string;
  rawPrices: {
    price: string;
    regularPrice: string;
    salePrice: string;
  };
}

export interface CartItemTotals {
  lineSubtotal: string;
  lineSubtotalTax: string;
  lineTotal: string;
  lineTotalTax: string;
  currencyCode: string;
  currencySymbol: string;
  currencyMinorUnit: number;
  currencyDecimalSeparator: string;
  currencyThousandSeparator: string;
  currencyPrefix: string;
  currencySuffix: string;
}

export interface CartItemImage {
  id: number;
  src: string;
  thumbnail: string;
  srcset: string;
  sizes: string;
  name: string;
  alt: string;
}

export interface CartItemVariation {
  attribute: string;
  value: string;
}

export interface CartItemData {
  key: string;
  value: string;
  display: string;
}

export interface CartAddress {
  firstName: string;
  lastName: string;
  company: string;
  address1: string;
  address2: string;
  city: string;
  state: string;
  postcode: string;
  country: string;
  phone: string;
  email: string;
}

export interface CartCoupon {
  code: string;
  discountType: string;
  totals: {
    totalDiscount: string;
    totalDiscountTax: string;
    currencyCode: string;
    currencySymbol: string;
  };
}

export interface CartTotals {
  totalItems: string;
  totalItemsTax: string;
  totalFees: string;
  totalFeesTax: string;
  totalDiscount: string;
  totalDiscountTax: string;
  totalShipping: string;
  totalShippingTax: string;
  totalPrice: string;
  totalTax: string;
  taxLines: TaxLine[];
  currencyCode: string;
  currencySymbol: string;
  currencyMinorUnit: number;
  currencyDecimalSeparator: string;
  currencyThousandSeparator: string;
  currencyPrefix: string;
  currencySuffix: string;
}

export interface TaxLine {
  name: string;
  price: string;
  rate: string;
}

export interface ShippingRate {
  rateId: string;
  name: string;
  description: string;
  deliveryTime: string;
  price: string;
  taxes: string;
  instanceId: number;
  methodId: string;
  currencyCode: string;
  currencySymbol: string;
  currencyMinorUnit: number;
  currencyDecimalSeparator: string;
  currencyThousandSeparator: string;
  currencyPrefix: string;
  currencySuffix: string;
  selected: boolean;
}

export interface PaymentMethod {
  id: string;
  title: string;
  description: string;
  enabled: boolean;
  needsConsent: boolean;
}
```

## Order Types

```typescript
// types/order.ts

export interface Order {
  id: number;
  parentId: number;
  number: string;
  orderKey: string;
  createdVia: string;
  version: string;
  status: OrderStatus;
;
  currency: string;
  dateCreated: string;
  dateCreatedGmt: string;
  dateModified: string;
  dateModifiedGmt: string;
  discountTotal: string;
  discountTax: string;
  shippingTotal: string;
  shippingTax: string;
  cartTax: string;
  total: string;
  totalTax: string;
  pricesIncludeTax: boolean;
  customerId: number;
  customerIpAddress: string;
  customerUserAgent: string;
  customerNote: string;
  billing: OrderBilling;
  shipping: OrderShipping;
  paymentMethod: string;
  paymentMethodTitle: string;
  transactionId: string;
  datePaid: string;
  datePaidGmt: string;
  dateCompleted: string;
  dateCompletedGmt: string;
  cartHash: string;
  meta_data: OrderMeta[];
  lineItems: OrderLineItem[];
  taxLines: OrderTaxLine[];
  shippingLines: OrderShippingLine[];
  feeLines: OrderFeeLine[];
  couponLines: OrderCouponLine[];
  refunds: OrderRefund[];
  paymentUrl: string;
  isEditable: boolean;
  needsPayment: boolean;
  needsProcessing: boolean;
  dateCreatedGmt: string;
  dateCompletedGmt: string;
  datePaidGmt: string;
  currencySymbol: string;
}

export type OrderStatus =
  | 'pending'
  | 'processing'
  | 'on-hold'
  | 'completed'
  | 'cancelled'
  | 'refunded'
  | 'failed';

export interface OrderBilling {
  firstName: string;
  lastName: string;
  company: string;
  address1: string;
  address2: string;
  city: string;
  state: string;
  postcode: string;
  country: string;
  email: string;
  phone: string;
}

export interface OrderShipping {
  firstName: string;
  lastName: string;
  company: string;
  address1: string;
  address2: string;
  city: string;
  state: string;
  postcode: string;
  country: string;
  phone: string;
}

export interface OrderLineItem {
  id: number;
  name: string;
  productId: number;
  variationId: number;
  quantity: number;
  taxClass: string;
  subtotal: string;
  subtotalTax: string;
  total: string;
  totalTax: string;
  taxes: OrderItemTax[];
  meta_data: OrderMeta[];
  sku: string;
  price: number;
  parentName?: string;
}

export interface OrderItemTax {
  id: number;
  total: string;
  subtotal: string;
}

export interface OrderTaxLine {
  id: number;
  rateCode: string;
  rateId: number;
  label: string;
  compound: boolean;
  taxTotal: string;
  shippingTaxTotal: string;
  meta_data: OrderMeta[];
}

export interface OrderShippingLine {
  id: number;
  methodTitle: string;
  methodId: string;
  instanceId: string;
  total: string;
  totalTax: string;
  taxes: OrderItemTax[];
  meta_data: OrderMeta[];
}

export interface OrderFeeLine {
  id: number;
  name: string;
  taxClass: string;
  taxStatus: string;
  total: string;
  totalTax: string;
  taxes: OrderItemTax[];
  meta_data: OrderMeta[];
}

export interface OrderCouponLine {
  id: number;
  code: string;
  discount: string;
  discountTax: string;
  meta_data: OrderMeta[];
}

export interface OrderRefund {
  id: number;
  reason: string;
  total: string;
}

export interface OrderMeta {
  id: number;
  key: string;
  value: string | number | boolean;
}

// Create order payload
export interface CreateOrderPayload {
  paymentMethod: string;
  paymentMethodTitle: string;
  setPaid?: boolean;
  billing: OrderBilling;
  shipping: OrderShipping;
  lineItems: Array<{
    productId: number;
    variationId?: number;
    quantity: number;
  }>;
  shippingLines?: Array<{
    methodId: string;
    methodTitle: string;
    total: string;
  }>;
  couponLines?: Array<{
    code: string;
  }>;
  customerNote?: string;
}
```

## Customer Types

```typescript
// types/customer.ts

export interface Customer {
  id: number;
  dateCreated: string;
  dateCreatedGmt: string;
  dateModified: string;
  dateModifiedGmt: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
  username: string;
  billing: CustomerBilling;
  shipping: CustomerShipping;
  isPayingCustomer: boolean;
  avatarUrl: string;
  meta_data: CustomerMeta[];
  ordersCount?: number;
  totalSpent?: string;
}

export interface CustomerBilling {
  firstName: string;
  lastName: string;
  company: string;
  address1: string;
  address2: string;
  city: string;
  state: string;
  postcode: string;
  country: string;
  email: string;
  phone: string;
}

export interface CustomerShipping {
  firstName: string;
  lastName: string;
  company: string;
  address1: string;
  address2: string;
  city: string;
  state: string;
  postcode: string;
  country: string;
  phone: string;
}

export interface CustomerMeta {
  id: number;
  key: string;
  value: string | number | boolean;
}

// Create/Update customer payload
export interface CustomerPayload {
  email: string;
  firstName?: string;
  lastName?: string;
  username?: string;
  password?: string;
  billing?: Partial<CustomerBilling>;
  shipping?: Partial<CustomerShipping>;
  meta_data?: CustomerMeta[];
}
```

## API Types

```typescript
// types/api.ts

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  totalPages: number;
  page: number;
  perPage: number;
}

export interface APIResponse<T> {
  success: boolean;
  data?: T;
  error?: APIError;
}

export interface APIError {
  code: string;
  message: string;
  data?: {
    status: number;
    params?: Record<string, string>;
  };
}

export interface ListQueryParams {
  page?: number;
  perPage?: number;
  search?: string;
  orderBy?: string;
  order?: 'asc' | 'desc';
}

export interface ProductQueryParams extends ListQueryParams {
  category?: string;
  tag?: string;
  onSale?: boolean;
  featured?: boolean;
  minPrice?: number;
  maxPrice?: number;
  stockStatus?: StockStatus;
  attribute?: string;
  attributeTerm?: string;
}
```

## Component Props Types

```typescript
// types/components.ts

import { ReactNode, HTMLAttributes } from 'react';
import { Product, ProductListItem } from './product';
import { CartItem, Cart } from './cart';

// Button
export interface ButtonProps extends HTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

// Input
export interface InputProps extends HTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  leftElement?: ReactNode;
  rightElement?: ReactNode;
}

// Product Card
export interface ProductCardProps {
  product: ProductListItem;
  priority?: boolean;
  showQuickAdd?: boolean;
}

// Product Grid
export interface ProductGridProps {
  products: ProductListItem[];
  columns?: 2 | 3 | 4;
  gap?: 'sm' | 'md' | 'lg';
}

// Cart Drawer
export interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

// Cart Item Row
export interface CartItemRowProps {
  item: CartItem;
  onUpdateQuantity: (quantity: number) => void;
  onRemove: () => void;
}

// Filter Sidebar
export interface FilterSidebarProps {
  categories?: ProductCategory[];
  priceRange?: [number, number];
  selectedCategory?: string;
  onCategoryChange: (category: string | null) => void;
  onPriceChange: (range: [number, number]) => void;
  onReset: () => void;
}

// Pagination
export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

// Breadcrumb
export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

// Toast/Notification
export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface Toast {
  id: string;
  type: ToastType;
  message: string;
  duration?: number;
}

// Modal
export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  children: ReactNode;
}
```

## Store Types

```typescript
// types/store.ts

import { CartItem, CartTotals } from './cart';

export interface CartStore {
  items: CartItem[];
  isOpen: boolean;
  isLoading: boolean;
  cartToken: string | null;

  // Actions
  addItem: (productId: number, quantity?: number) => Promise<void>;
  removeItem: (itemKey: string) => Promise<void>;
  updateQuantity: (itemKey: string, quantity: number) => Promise<void>;
  clearCart: () => Promise<void>;
  applyCoupon: (code: string) => Promise<void>;
  removeCoupon: (code: string) => Promise<void>;
  toggleCart: () => void;
  setCartToken: (token: string | null) => void;

  // Computed
  getTotal: () => number;
  getItemCount: () => number;
}

export interface WishlistStore {
  items: number[];
  isLoading: boolean;

  // Actions
  addToWishlist: (productId: number) => void;
  removeFromWishlist: (productId: number) => void;
  isInWishlist: (productId: number) => boolean;
  toggleWishlist: (productId: number) => void;
  clearWishlist: () => void;
}

export interface UIStore {
  isMobileMenuOpen: boolean;
  isSearchOpen: boolean;
  activeModal: string | null;

  // Actions
  toggleMobileMenu: () => void;
  toggleSearch: () => void;
  openModal: (modalId: string) => void;
  closeModal: () => void;
}
```

## Utility Types

```typescript
// types/utils.ts

// Make all properties optional recursively
export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

// Pick specific properties
export type PickProperties<T, K extends keyof T> = Pick<T, K>;

// Omit specific properties
export type OmitProperties<T, K extends keyof T> = Omit<T, K>;

// Make specific properties required
export type RequireProperties<T, K extends keyof T> = T & Required<Pick<T, K>>;

// String to number conversion for API responses
export type StringToNumber<T> = {
  [K in keyof T]: T[K] extends string ? number : T[K];
};

// Price formatting
export interface FormattedPrice {
  amount: number;
  currency: string;
  formatted: string;
}

// Image with blur placeholder
export interface ImageWithBlur {
  src: string;
  alt: string;
  width: number;
  height: number;
  blurDataURL?: string;
}
```
