import type {
  ShopProduct,
  ProductCategory,
  ProductFilterState,
  PaginatedProductsResponse,
  ProductReviewsResponse,
  ProductReview,
  RatingDistribution,
  CheckoutRequest,
  ShopOrder,
} from "@/types/shop";
import { MOCK_PRODUCTS } from "./mockProducts";
import { MOCK_CATEGORIES } from "./mockCategories";
import { MOCK_REVIEWS } from "./mockReviews";
import { calculateCartSummary } from "@/utils/shop/pricing";
import { shopStorage } from "@/utils/shop/storage";

const reviewsStore: Record<string, ProductReview[]> = JSON.parse(
  JSON.stringify(MOCK_REVIEWS)
);

const delay = (ms = 180): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

export const mockShopService = {
  getCategories: async (): Promise<ProductCategory[]> => {
    await delay(100);
    return [...MOCK_CATEGORIES];
  },

  getAllBrands: (): string[] => {
    return Array.from(new Set(MOCK_PRODUCTS.map((p) => p.brand))).sort();
  },

  getPriceBounds: (): { min: number; max: number } => {
    const prices = MOCK_PRODUCTS.map((p) => p.price);
    return {
      min: Math.min(...prices),
      max: Math.max(...prices),
    };
  },

  getProducts: async (
    filters: Partial<ProductFilterState> = {}
  ): Promise<PaginatedProductsResponse> => {
    await delay(160);

    const {
      searchQuery = "",
      categories = [],
      brands = [],
      minPrice = 0,
      maxPrice = Number.MAX_SAFE_INTEGER,
      minRating = 0,
      minDiscount = 0,
      inStockOnly = false,
      sortBy = "relevance",
      page = 1,
      limit = 12,
    } = filters;

    const query = searchQuery.trim().toLowerCase();

    let result = MOCK_PRODUCTS.filter((p) => {
      if (query) {
        const matchesName = p.name.toLowerCase().includes(query);
        const matchesBrand = p.brand.toLowerCase().includes(query);
        const matchesCategory = p.category.toLowerCase().includes(query);
        const matchesTags = p.tags.some((t) => t.toLowerCase().includes(query));
        if (!matchesName && !matchesBrand && !matchesCategory && !matchesTags) {
          return false;
        }
      }

      if (
        categories.length > 0 &&
        !categories.includes(p.categorySlug) &&
        !categories.includes(p.category)
      ) {
        return false;
      }

      if (brands.length > 0 && !brands.includes(p.brand)) {
        return false;
      }

      if (p.price < minPrice || p.price > maxPrice) {
        return false;
      }

      if (p.rating < minRating) {
        return false;
      }

      if (p.discountPercentage < minDiscount) {
        return false;
      }

      if (inStockOnly && p.availability === "out_of_stock") {
        return false;
      }

      return true;
    });

    // Sorting
    result = [...result].sort((a, b) => {
      switch (sortBy) {
        case "price_asc":
          return a.price - b.price;
        case "price_desc":
          return b.price - a.price;
        case "newest":
          return (
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          );
        case "rating_desc":
          return b.rating - a.rating;
        case "popular":
          return b.reviewCount - a.reviewCount;
        case "discount_desc":
          return b.discountPercentage - a.discountPercentage;
        case "relevance":
        default:
          return 0;
      }
    });

    const total = result.length;
    const totalPages = Math.max(1, Math.ceil(total / limit));
    const safePage = Math.max(1, Math.min(page, totalPages));
    const startIdx = (safePage - 1) * limit;
    const items = result.slice(startIdx, startIdx + limit);

    return {
      items,
      total,
      page: safePage,
      limit,
      totalPages,
      hasMore: safePage < totalPages,
    };
  },

  getSearchSuggestions: async (query: string): Promise<string[]> => {
    await delay(80);
    const q = query.trim().toLowerCase();
    if (!q) return [];

    const suggestions = new Set<string>();
    MOCK_PRODUCTS.forEach((p) => {
      if (p.name.toLowerCase().includes(q)) suggestions.add(p.name);
      if (p.brand.toLowerCase().includes(q)) suggestions.add(p.brand);
      if (p.category.toLowerCase().includes(q)) suggestions.add(p.category);
    });

    return Array.from(suggestions).slice(0, 6);
  },

  getProductById: async (id: string): Promise<ShopProduct | null> => {
    await delay(140);
    const product = MOCK_PRODUCTS.find((p) => p.id === id);
    return product ? { ...product } : null;
  },

  getRelatedProducts: async (productId: string): Promise<ShopProduct[]> => {
    await delay(120);
    const current = MOCK_PRODUCTS.find((p) => p.id === productId);
    if (!current) return MOCK_PRODUCTS.slice(0, 4);

    const sameCategory = MOCK_PRODUCTS.filter(
      (p) => p.id !== productId && p.categorySlug === current.categorySlug
    );
    const others = MOCK_PRODUCTS.filter(
      (p) => p.id !== productId && p.categorySlug !== current.categorySlug
    );

    return [...sameCategory, ...others].slice(0, 4);
  },

  getProductReviews: async (
    productId: string,
    sortBy: "newest" | "highest" | "lowest" = "newest"
  ): Promise<ProductReviewsResponse> => {
    await delay(150);
    const list = [...(reviewsStore[productId] || [])];

    list.sort((a, b) => {
      if (sortBy === "highest") return b.rating - a.rating;
      if (sortBy === "lowest") return a.rating - b.rating;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

    const distribution: RatingDistribution = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    list.forEach((r) => {
      const key = Math.min(5, Math.max(1, Math.round(r.rating))) as keyof RatingDistribution;
      distribution[key] += 1;
    });

    const product = MOCK_PRODUCTS.find((p) => p.id === productId);
    const avg =
      list.length > 0
        ? Number(
            (list.reduce((sum, r) => sum + r.rating, 0) / list.length).toFixed(1)
          )
        : product?.rating || 0;

    return {
      reviews: list,
      averageRating: avg,
      totalCount: list.length,
      distribution,
      hasMore: false,
    };
  },

  addDemoReview: async (
    productId: string,
    review: Omit<ProductReview, "id" | "productId" | "createdAt" | "helpfulCount">
  ): Promise<ProductReview> => {
    await delay(200);
    const newReview: ProductReview = {
      ...review,
      id: `rev-${Date.now()}`,
      productId,
      helpfulCount: 0,
      isDemoData: true,
      createdAt: new Date().toISOString(),
    };

    if (!reviewsStore[productId]) {
      reviewsStore[productId] = [];
    }
    reviewsStore[productId].unshift(newReview);
    return newReview;
  },

  placeDemoOrder: async (payload: CheckoutRequest): Promise<ShopOrder> => {
    await delay(300);
    const summary = calculateCartSummary(payload.items);
    const deliveryDate = new Date();
    deliveryDate.setDate(deliveryDate.getDate() + 3);

    const order: ShopOrder = {
      orderId: `DEMO-ORD-${Math.floor(100000 + Math.random() * 900000)}`,
      items: payload.items,
      address: payload.address,
      summary,
      paymentMethod: payload.paymentMethod,
      paymentStatus: "demo_pending",
      orderStatus: "demo_placed",
      estimatedDelivery: deliveryDate.toLocaleDateString("en-IN", {
        weekday: "short",
        month: "short",
        day: "numeric",
      }),
      createdAt: new Date().toISOString(),
      isDemoOrder: true,
    };

    const existing = shopStorage.getDemoOrders();
    shopStorage.saveDemoOrders([order, ...existing]);
    return order;
  },

  getDemoOrders: async (): Promise<ShopOrder[]> => {
    await delay(120);
    return shopStorage.getDemoOrders();
  },
};
