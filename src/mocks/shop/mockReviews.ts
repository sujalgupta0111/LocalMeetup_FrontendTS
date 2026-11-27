import type { ProductReview } from "@/types/shop";

export const MOCK_REVIEWS: Record<string, ProductReview[]> = {
  "prod-101": [
    {
      id: "rev-1",
      productId: "prod-101",
      userId: "demo-user-1",
      userName: "Aarav Mehta (Sample)",
      rating: 5,
      title: "Unbelievable ANC and comfort",
      description:
        "I wear these for 6+ hours daily during flights and coding sessions. The noise cancellation completely silences cabin hum, and multipoint switching between my laptop and phone is seamless.",
      isVerifiedPurchase: false,
      isDemoData: true,
      helpfulCount: 42,
      createdAt: "2026-11-15T10:20:00Z",
    },
    {
      id: "rev-2",
      productId: "prod-101",
      userId: "demo-user-2",
      userName: "Priya Nair (Sample)",
      rating: 4,
      title: "Great sound, snug carrying case",
      description:
        "Audio clarity is top notch and battery easily lasts a full work week. Wish it folded smaller like the XM4, but the slim case fits well in a backpack.",
      isVerifiedPurchase: false,
      isDemoData: true,
      helpfulCount: 15,
      createdAt: "2026-11-10T14:45:00Z",
    },
  ],
  "prod-102": [
    {
      id: "rev-3",
      productId: "prod-102",
      userId: "demo-user-3",
      userName: "Rohan Kapoor (Sample)",
      rating: 5,
      title: "Super thin and bright display",
      description:
        "Upgraded from Series 7. The wide-angle OLED makes reading notifications at a glance effortless, and fast charging is a game changer.",
      isVerifiedPurchase: false,
      isDemoData: true,
      helpfulCount: 28,
      createdAt: "2026-11-23T09:15:00Z",
    },
  ],
};
