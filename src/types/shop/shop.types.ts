export type ProductAvailability = "in_stock" | "low_stock" | "out_of_stock";

export type ProductSortOption =
  | "relevance"
  | "price_asc"
  | "price_desc"
  | "newest"
  | "rating_desc"
  | "popular"
  | "discount_desc";

export interface ProductVariant {
  id: string;
  label: string;
  type: "color" | "size" | "storage" | "edition";
  value: string;
  priceDelta?: number;
  inStock: boolean;
}

export interface ProductSpecification {
  label: string;
  value: string;
}

export interface ProductCategory {
  id: string;
  name: string;
  slug: string;
  description?: string;
  imageUrl: string;
  productCount: number;
}

export interface ShopProduct {
  id: string;
  name: string;
  brand: string;
  category: string;
  categorySlug: string;
  description: string;
  highlights: string[];
  specifications: ProductSpecification[];
  price: number;
  originalPrice: number;
  discountPercentage: number;
  rating: number;
  reviewCount: number;
  stockCount: number;
  availability: ProductAvailability;
  images: string[];
  thumbnail: string;
  variants?: ProductVariant[];
  tags: string[];
  deliveryInfo?: string;
  isFeatured?: boolean;
  isTrending?: boolean;
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  isRecommended?: boolean;
  createdAt: string;
}

export interface ShopCartItem {
  id: string;
  name: string;
  brand?: string;
  price: number;
  originalPrice?: number;
  discountPercentage?: number;
  image?: string;
  quantity: number;
  variantId?: string;
  variantLabel?: string;
  maxStock?: number;
  [key: string]: unknown;
}

export interface CartSummary {
  totalQuantity: number;
  subtotal: number;
  totalOriginalPrice: number;
  totalDiscount: number;
  deliveryCharge: number;
  taxAmount: number;
  finalPayable: number;
  freeDeliveryThreshold: number;
}

export interface ProductFilterState {
  searchQuery: string;
  categories: string[];
  brands: string[];
  minPrice: number;
  maxPrice: number;
  minRating: number;
  minDiscount: number;
  inStockOnly: boolean;
  sortBy: ProductSortOption;
  page: number;
  limit: number;
}

export interface PaginatedProductsResponse {
  items: ShopProduct[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasMore: boolean;
}

export interface ProductReview {
  id: string;
  productId: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  title: string;
  description: string;
  images?: string[];
  isVerifiedPurchase: boolean;
  isDemoData?: boolean;
  helpfulCount: number;
  createdAt: string;
}

export interface RatingDistribution {
  5: number;
  4: number;
  3: number;
  2: number;
  1: number;
}

export interface ProductReviewsResponse {
  reviews: ProductReview[];
  averageRating: number;
  totalCount: number;
  distribution: RatingDistribution;
  hasMore: boolean;
}

export interface ShippingAddress {
  id: string;
  fullName: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  label: "Home" | "Work" | "Other";
  isDefault?: boolean;
}

export type PaymentMethodType = "card" | "upi" | "netbanking" | "cod";

export interface PaymentMethodOption {
  id: PaymentMethodType;
  label: string;
  description: string;
  requiresBackendGateway: boolean;
  enabled: boolean;
}

export interface CheckoutRequest {
  items: ShopCartItem[];
  address: ShippingAddress;
  paymentMethod: PaymentMethodType;
  isBuyNow?: boolean;
  demoModeConfirmed?: boolean;
}

export interface ShopOrder {
  orderId: string;
  items: ShopCartItem[];
  address: ShippingAddress;
  summary: CartSummary;
  paymentMethod: PaymentMethodType;
  paymentStatus: "demo_pending" | "pending" | "paid" | "failed";
  orderStatus: "demo_placed" | "confirmed" | "processing" | "shipped" | "delivered";
  estimatedDelivery: string;
  createdAt: string;
  isDemoOrder: boolean;
}

export type ShopViewMode =
  | "home"
  | "catalog"
  | "product-details"
  | "cart"
  | "checkout"
  | "orders"
  | "wishlist";
